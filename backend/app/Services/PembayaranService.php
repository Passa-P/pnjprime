<?php

namespace App\Services;

use App\Enums\StatusPembayaran;
use App\Enums\StatusPengajuan;
use App\Models\Pembayaran;
use App\Models\PengajuanLayanan;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class PembayaranService
{
    public function __construct(private readonly PengajuanLayananService $pengajuanService) {}

    /**
     * Simpan konfirmasi pembayaran. Satu pengajuan hanya punya satu pembayaran:
     * konfirmasi yang ditolak boleh dikirim ulang, yang menunggu atau lunas tidak.
     *
     * @param  array<string, mixed>  $data
     */
    public function konfirmasi(PengajuanLayanan $pengajuan, array $data, ?UploadedFile $bukti): Pembayaran
    {
        $buktiLama = null;

        $pembayaran = DB::transaction(function () use ($pengajuan, $data, $bukti, &$buktiLama) {
            $terkunci = PengajuanLayanan::query()
                ->whereKey($pengajuan->getKey())
                ->lockForUpdate()
                ->firstOrFail();

            abort_unless(
                $terkunci->status_pengajuan === StatusPengajuan::Disetujui->value,
                409,
                'Pengajuan belum disetujui, belum bisa dibayar.'
            );

            $total = $this->pengajuanService->ringkasan($terkunci)['total'];

            if (bccomp((string) $data['jumlah_bayar'], $total, 2) !== 0) {
                throw ValidationException::withMessages([
                    'jumlah_bayar' => "Jumlah bayar harus sama dengan total tagihan Rp{$total}.",
                ]);
            }

            $ada = $terkunci->pembayaran;

            if ($ada !== null && $ada->status_verifikasi !== StatusPembayaran::Ditolak->value) {
                abort(409, $ada->status_verifikasi === StatusPembayaran::Lunas->value
                    ? 'Pembayaran sudah lunas.'
                    : 'Bukti pembayaran sudah dikirim dan sedang menunggu verifikasi.');
            }

            $atribut = [
                'id_metode_pembayaran' => $data['id_metode_pembayaran'],
                'jumlah_bayar' => $total,
                'tanggal_bayar' => $data['tanggal_bayar'] ?? today(),
                'bukti_pembayaran' => $bukti?->store('bukti-pembayaran', 'local'),
                'status_verifikasi' => StatusPembayaran::Menunggu->value,
                'tanggal_veifikasi' => null, // nama kolom di migration memang tanpa huruf "r"
            ];

            if ($ada !== null) {
                $buktiLama = $ada->bukti_pembayaran;
                $ada->update($atribut);

                return $ada;
            }

            return $terkunci->pembayaran()->create($atribut);
        });

        if ($buktiLama !== null) {
            Storage::disk('local')->delete($buktiLama);
        }

        return $pembayaran;
    }

    /**
     * Tandai pembayaran lunas atau tolak. Hanya pembayaran yang menunggu yang bisa diverifikasi.
     */
    public function verifikasi(Pembayaran $pembayaran, StatusPembayaran $status): Pembayaran
    {
        return DB::transaction(function () use ($pembayaran, $status) {
            $terkunci = Pembayaran::query()
                ->whereKey($pembayaran->getKey())
                ->lockForUpdate()
                ->firstOrFail();

            abort_unless(
                $terkunci->status_verifikasi === StatusPembayaran::Menunggu->value,
                409,
                'Pembayaran ini sudah diverifikasi.'
            );

            $terkunci->update([
                'status_verifikasi' => $status->value,
                'tanggal_veifikasi' => today(),
            ]);

            return $terkunci;
        });
    }
}
