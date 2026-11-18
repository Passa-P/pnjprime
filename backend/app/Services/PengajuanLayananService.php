<?php

namespace App\Services;

use App\Enums\StatusPengajuan;
use App\Models\DetailProduk;
use App\Models\DetailRuangan;
use App\Models\Jasa;
use App\Models\Pajak;
use App\Models\PengajuanLayanan;
use App\Models\Produk;
use App\Models\Ruangan;
use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class PengajuanLayananService
{
    /**
     * Buat pengajuan beserta seluruh itemnya dalam satu transaksi.
     * Harga selalu diambil dari katalog di server, bukan dari klien.
     *
     * @param  array<string, mixed>  $data
     */
    public function buat(User $user, array $data): PengajuanLayanan
    {
        $itemProduk = $data['produk'] ?? [];
        $itemRuangan = $data['ruangan'] ?? [];
        $itemJasa = $data['jasa'] ?? [];

        return DB::transaction(function () use ($user, $data, $itemProduk, $itemRuangan, $itemJasa) {
            $produk = Produk::query()
                ->whereIn('id_produk', collect($itemProduk)->pluck('id_produk'))
                ->get()
                ->keyBy('id_produk');
            $ruangan = Ruangan::query()
                ->whereIn('id_ruangan', collect($itemRuangan)->pluck('id_ruangan'))
                ->get()
                ->keyBy('id_ruangan');

            $this->pastikanStokCukup($itemProduk, $produk);
            $pajak = $this->pajakAktif();

            $pengajuan = PengajuanLayanan::create([
                'id_user' => $user->id_user,
                'id_pajak' => $pajak->id_pajak,
                'tanggal_pengajuan' => today(),
                'jenis_pengajuan' => $this->jenis($itemProduk, $itemRuangan, $itemJasa),
                'status_pengajuan' => StatusPengajuan::Menunggu->value,
                'keterangan' => $data['keterangan'] ?? null,
                'persentase_pajak' => $pajak->persentase_pajak,
                'nominal_pajak' => '0.00',
            ]);

            foreach ($itemProduk as $item) {
                $pengajuan->detailProduks()->create([
                    'id_produk' => $item['id_produk'],
                    'jumlah' => $item['jumlah'],
                    'harga_saat_pesan' => $produk[$item['id_produk']]->harga_produk,
                ]);
            }

            foreach ($itemRuangan as $item) {
                // forceCreate: kolom harga_saat_pesan baru, belum ada di $fillable DetailRuangan.
                // Tambahkan ke $fillable lalu ganti menjadi create() bila diinginkan.
                $pengajuan->detailRuangans()->forceCreate([
                    'id_ruangan' => $item['id_ruangan'],
                    'tanggal_mulai' => $item['tanggal_mulai'],
                    'tanggal_selesai' => $item['tanggal_selesai'],
                    'jumlah' => $item['jumlah'],
                    'keperluan' => $item['keperluan'] ?? null,
                    'harga_saat_pesan' => $ruangan[$item['id_ruangan']]->harga_sewa,
                ]);
            }

            foreach ($itemJasa as $item) {
                $pengajuan->detailJasas()->create([
                    'id_jasa' => $item['id_jasa'],
                    'jumlah' => $item['jumlah'],
                    'catatan' => $item['catatan'] ?? null,
                ]);
            }

            $pengajuan->load(['detailProduks', 'detailRuangans']);
            $subtotal = $this->ringkasan($pengajuan)['subtotal'];
            $pengajuan->update([
                'nominal_pajak' => $this->hitungPajak($subtotal, (string) $pajak->persentase_pajak),
            ]);

            $detail = $this->muatDetail($pengajuan);
            MailNotificationService::kirimNotifikasiPengajuanBaru($detail);

            return $detail;
        });
    }

    /**
     * Setujui, tolak, atau minta revisi. Stok produk dikurangi saat disetujui.
     */
    public function verifikasi(
        PengajuanLayanan $pengajuan,
        StatusPengajuan $status,
        ?string $catatan,
        ?int $idPajak
    ): PengajuanLayanan {
        return DB::transaction(function () use ($pengajuan, $status, $catatan, $idPajak) {
            $terkunci = PengajuanLayanan::query()
                ->whereKey($pengajuan->getKey())
                ->lockForUpdate()
                ->firstOrFail();

            abort_unless(
                $terkunci->status_pengajuan === StatusPengajuan::Menunggu->value,
                409,
                'Pengajuan ini sudah diverifikasi.'
            );

            $terkunci->load(['detailProduks', 'detailRuangans']);

            $atribut = [
                'status_pengajuan' => $status->value,
                'tanggal_verifikasi' => today(),
                'catatan_verifikasi' => $catatan,
            ];

            if ($status === StatusPengajuan::Disetujui) {
                $this->kurangiStok($terkunci);

                if ($idPajak !== null && $idPajak !== (int) $terkunci->id_pajak) {
                    $pajak = Pajak::query()->findOrFail($idPajak);
                    abort_unless($pajak->status_aktif === 'Aktif', 422, 'Tarif pajak yang dipilih tidak aktif.');

                    $atribut['id_pajak'] = $pajak->id_pajak;
                    $atribut['persentase_pajak'] = $pajak->persentase_pajak;
                    $atribut['nominal_pajak'] = $this->hitungPajak(
                        $this->ringkasan($terkunci)['subtotal'],
                        (string) $pajak->persentase_pajak
                    );
                }
            }

            $terkunci->update($atribut);

            return $this->muatDetail($terkunci);
        });
    }

    /**
     * Muat relasi yang dibutuhkan tampilan detail, lengkap dengan nama item.
     */
    public function muatDetail(PengajuanLayanan $pengajuan): PengajuanLayanan
    {
        $pengajuan->loadMissing([
            'user',
            'pajak',
            'detailProduks',
            'detailRuangans',
            'detailJasas',
            'pembayaran.metodePembayaran',
        ]);

        $this->isiNama($pengajuan->detailProduks, 'id_produk', Produk::class, 'nama_produk');
        $this->isiNama($pengajuan->detailRuangans, 'id_ruangan', Ruangan::class, 'nama_ruangan');
        $this->isiNama($pengajuan->detailJasas, 'id_jasa', Jasa::class, 'nama_jasa');

        return $pengajuan;
    }

    /**
     * Rincian biaya. Seluruh angka berupa string desimal (bcmath) agar tidak ada selisih pembulatan.
     * Jasa tidak punya harga di skema saat ini, jadi tidak ikut dihitung.
     *
     * @return array<string, string>
     */
    public function ringkasan(PengajuanLayanan $pengajuan): array
    {
        $pengajuan->loadMissing(['detailProduks', 'detailRuangans']);

        $produk = '0.00';
        foreach ($pengajuan->detailProduks as $detail) {
            $produk = bcadd($produk, $this->biayaProduk($detail), 2);
        }

        $ruangan = '0.00';
        foreach ($pengajuan->detailRuangans as $detail) {
            $ruangan = bcadd($ruangan, $this->biayaRuangan($detail), 2);
        }

        $subtotal = bcadd($produk, $ruangan, 2);
        $pajak = bcadd($this->angka($pengajuan->nominal_pajak), '0', 2);

        return [
            'subtotal_produk' => $produk,
            'subtotal_ruangan' => $ruangan,
            'subtotal' => $subtotal,
            'persentase_pajak' => bcadd($this->angka($pengajuan->persentase_pajak), '0', 2),
            'nominal_pajak' => $pajak,
            'total' => bcadd($subtotal, $pajak, 2),
        ];
    }

    public function biayaProduk(DetailProduk $detail): string
    {
        return bcmul($this->angka($detail->jumlah), $this->angka($detail->harga_saat_pesan), 2);
    }

    /**
     * Harga sewa x jumlah hari (tanggal mulai dan selesai dihitung penuh) x jumlah unit.
     */
    public function biayaRuangan(DetailRuangan $detail): string
    {
        $perHari = bcmul($this->angka($detail->harga_saat_pesan), (string) $this->jumlahHari($detail), 2);

        return bcmul($perHari, $this->angka($detail->jumlah), 2);
    }

    public function jumlahHari(DetailRuangan $detail): int
    {
        $mulai = Carbon::parse($detail->tanggal_mulai)->startOfDay();
        $selesai = Carbon::parse($detail->tanggal_selesai)->startOfDay();

        return (int) $mulai->diff($selesai)->days + 1;
    }

    /**
     * Pajak dibulatkan half-up ke 2 desimal.
     */
    private function hitungPajak(string $subtotal, string $persentase): string
    {
        $mentah = bcdiv(bcmul($subtotal, $persentase, 6), '100', 6);

        return bcadd($mentah, '0.005', 2);
    }

    /**
     * Tarif bawaan: pajak aktif dengan persentase tertinggi (PPN).
     * Pembebasan (Bebas PPN) tidak boleh dipilih customer, hanya admin saat verifikasi.
     */
    private function pajakAktif(): Pajak
    {
        $hariIni = today();

        $pajak = Pajak::query()
            ->where('status_aktif', 'Aktif')
            ->where(fn ($q) => $q->whereNull('tanggal_berlaku')->orWhereDate('tanggal_berlaku', '<=', $hariIni))
            ->where(fn ($q) => $q->whereNull('tanggal_berakhir')->orWhereDate('tanggal_berakhir', '>=', $hariIni))
            ->orderByDesc('persentase_pajak')
            ->first();

        abort_if($pajak === null, 409, 'Tarif pajak aktif belum diatur. Hubungi admin.');

        return $pajak;
    }

    /**
     * @param  array<int, array<string, mixed>>  $items
     * @param  Collection<int, Produk>  $produk
     */
    private function pastikanStokCukup(array $items, Collection $produk): void
    {
        $galat = [];

        foreach ($items as $i => $item) {
            $stok = (int) $produk[$item['id_produk']]->kuantitas;

            if ((int) $item['jumlah'] > $stok) {
                $nama = $produk[$item['id_produk']]->nama_produk;
                $galat["produk.$i.jumlah"] = "Stok {$nama} tersisa {$stok}.";
            }
        }

        if ($galat !== []) {
            throw ValidationException::withMessages($galat);
        }
    }

    private function kurangiStok(PengajuanLayanan $pengajuan): void
    {
        foreach ($pengajuan->detailProduks as $detail) {
            $produk = Produk::query()->whereKey($detail->id_produk)->lockForUpdate()->first();

            abort_if($produk === null, 409, 'Salah satu produk sudah tidak ada di katalog.');
            abort_if(
                (int) $produk->kuantitas < (int) $detail->jumlah,
                409,
                "Stok {$produk->nama_produk} tidak mencukupi (sisa {$produk->kuantitas})."
            );

            $produk->decrement('kuantitas', (int) $detail->jumlah);
        }
    }

    /**
     * @param  array<int, mixed>  $produk
     * @param  array<int, mixed>  $ruangan
     * @param  array<int, mixed>  $jasa
     */
    private function jenis(array $produk, array $ruangan, array $jasa): string
    {
        $jenis = array_values(array_filter([
            $produk !== [] ? 'Produk' : null,
            $ruangan !== [] ? 'Ruangan' : null,
            $jasa !== [] ? 'Jasa' : null,
        ]));

        return count($jenis) === 1 ? $jenis[0] : 'Campuran';
    }

    /**
     * @param  Collection<int, \Illuminate\Database\Eloquent\Model>  $baris
     * @param  class-string<\Illuminate\Database\Eloquent\Model>  $model
     */
    private function isiNama(Collection $baris, string $kunci, string $model, string $kolomNama): void
    {
        $ids = $baris->pluck($kunci)->filter()->unique();

        if ($ids->isEmpty()) {
            return;
        }

        $kunciModel = (new $model)->getKeyName();
        $nama = $model::query()->whereIn($kunciModel, $ids)->pluck($kolomNama, $kunciModel);

        foreach ($baris as $item) {
            $item->setAttribute('nama_item', $nama[$item->{$kunci}] ?? null);
        }
    }

    private function angka(mixed $nilai): string
    {
        return $nilai === null || $nilai === '' ? '0' : (string) $nilai;
    }
}
