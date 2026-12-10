<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog; 
use App\Models\DetailJasa;
use App\Models\DetailProduk;
use App\Models\DetailRuangan;
use App\Models\Jasa;
use App\Models\Pajak;
use App\Models\Pembayaran;
use App\Models\PengajuanLayanan;
use App\Models\Produk;
use App\Models\Ruangan;
use App\Models\MetodePembayaran;
use App\Models\MetodePengiriman;
use App\Services\MailNotificationService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class PengajuanLayananController extends Controller
{
    private const JAM_BUKA  = '07:00:00';
    private const JAM_TUTUP = '17:00:00';

    /**
     * Jumlah jam dari paket durasi. null = Full Day (termasuk data lama yang kosong).
     * Contoh: "3_jam" => 3, "full_day" => null
     */
    private function jamDurasi(?string $durasi): ?int
    {
        if (!$durasi || $durasi === 'full_day') {
            return null;
        }

        return (int) explode('_', $durasi)[0];
    }
    

    /**
     * Tentukan jam mulai & selesai sesuai paket ruangan.
     * Full Day : otomatis 07:00 - 17:00.
     * N Jam    : jam_mulai wajib diisi, jam_selesai = jam_mulai + N, tidak boleh lewat 17:00.
     */
    private function tentukanJam(Ruangan $ruangan, array $item, int $index): array
    {
        $jam = $this->jamDurasi($ruangan->durasi_sewa);

        if ($jam === null) {
            return [self::JAM_BUKA, self::JAM_TUTUP];
        }

        if (empty($item['jam_mulai'])) {
            throw ValidationException::withMessages([
                "ruangan_items.$index.jam_mulai" => "Jam mulai wajib diisi untuk paket {$jam} jam.",
            ]);
        }

        $mulai   = Carbon::createFromFormat('H:i', $item['jam_mulai']);
        $selesai = $mulai->copy()->addHours($jam);

        $mulaiStr   = $mulai->format('H:i:s');
        $selesaiStr = $selesai->format('H:i:s');

        // addHours melewati tengah malam => tanggal berubah, dianggap melewati jam tutup
        $lewatHari = $selesai->toDateString() !== $mulai->toDateString();

        if ($mulaiStr < self::JAM_BUKA || $lewatHari || $selesaiStr > self::JAM_TUTUP) {
            throw ValidationException::withMessages([
                "ruangan_items.$index.jam_mulai" => 'Jam sewa harus berada dalam jam operasional 07:00 - 17:00.',
            ]);
        }

        return [$mulaiStr, $selesaiStr];
    }

    /**
     * Cek bentrok jadwal: tanggal beririsan DAN jam beririsan.
     * Data lama tanpa jam dianggap Full Day. Pengajuan Ditolak/Dibatalkan diabaikan.
     */
    private function adaBentrok(int $idRuangan, string $tglMulai, string $tglSelesai, string $jamMulai, string $jamSelesai): bool
    {
        return DetailRuangan::where('id_ruangan', $idRuangan)
            ->whereDate('tanggal_mulai', '<=', $tglSelesai)
            ->whereDate('tanggal_selesai', '>=', $tglMulai)
            ->where(function ($q) use ($jamMulai, $jamSelesai) {
                $q->whereNull('jam_mulai')
                  ->orWhere(function ($q2) use ($jamMulai, $jamSelesai) {
                      $q2->where('jam_mulai', '<', $jamSelesai)
                         ->where('jam_selesai', '>', $jamMulai);
                  });
            })
            ->whereHas('pengajuanLayanan', function ($q) {
                $q->whereNotIn('status_pengajuan', ['Ditolak', 'Dibatalkan']);
            })
            ->exists();
    }

    /**
     * Hitung add-on yang dipilih customer.
     * Harga & stok SELALU diambil dari ruangan.fasilitas, bukan dari frontend.
     * Add-on dihitung sekali per booking (tidak dikali hari).
     *
     * @return array{0: array, 1: float} [snapshot add-on, total harga add-on]
     */
    private function hitungAddons(Ruangan $ruangan, array $addonsInput, int $index): array
    {
        $records = [];
        $total   = 0.0;
        $master  = collect($ruangan->fasilitas ?? []);

        foreach ($addonsInput as $a) {
            $found = $master->first(fn ($f) => strcasecmp($f['nama'] ?? '', $a['nama']) === 0);

            if (!$found) {
                throw ValidationException::withMessages([
                    "ruangan_items.$index.addons" => "Add-on '{$a['nama']}' tidak tersedia untuk ruangan ini.",
                ]);
            }

            if ($a['jumlah'] > ($found['jumlah'] ?? 1)) {
                throw ValidationException::withMessages([
                    "ruangan_items.$index.addons" => "Jumlah '{$a['nama']}' melebihi stok yang tersedia.",
                ]);
            }

            $harga  = (float)($found['harga'] ?? 0);
            $total += $harga * $a['jumlah'];

            $records[] = [
                'nama'         => $found['nama'],
                'jumlah'       => $a['jumlah'],
                'harga_satuan' => $harga, // snapshot: tidak berubah walau admin mengubah harga nanti
            ];
        }

        return [$records, $total];
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'keterangan'      => 'nullable|string',
            'tipe_pemesan'    => 'nullable|in:company,individual',
            'no_ktp'          => 'nullable|string|max:32',
            'no_npwp'         => 'nullable|string|max:32',
            'kode_marketing'  => 'nullable|string|max:50',

            'produk_items'    => 'nullable|array',
            'produk_items.*.id_produk' => 'required_with:produk_items|exists:produk,id_produk',
            'produk_items.*.jumlah'    => 'required_with:produk_items|integer|min:1',
            'produk_items.*.id_metode_pengiriman' => 'nullable|exists:metode_pengiriman,id_metode_pengiriman',
            'produk_items.*.tanggal_mulai'        => 'nullable|date',
            'produk_items.*.waktu_mulai'          => 'nullable|string|max:8',
            'produk_items.*.waktu_selesai'        => 'nullable|string|max:8',
            'produk_items.*.keperluan'            => 'nullable|string',
            'produk_items.*.permintaan_tambahan'  => 'nullable|string',

            'ruangan_items'   => 'nullable|array',
            'ruangan_items.*.id_ruangan'          => 'required_with:ruangan_items|exists:ruangan,id_ruangan',
            'ruangan_items.*.tanggal_mulai'       => 'required_with:ruangan_items|date',
            'ruangan_items.*.tanggal_selesai'     => 'required_with:ruangan_items|date|after_or_equal:ruangan_items.*.tanggal_mulai',
            'ruangan_items.*.jam_mulai'           => 'nullable|date_format:H:i',
            'ruangan_items.*.estimasi_datang'     => 'nullable|date_format:H:i',
            'ruangan_items.*.estimasi_selesai'    => 'nullable|date_format:H:i',
            'ruangan_items.*.jumlah'              => 'nullable|integer|min:1',
            'ruangan_items.*.jumlah_peserta'      => 'nullable|integer|min:1',
            'ruangan_items.*.keperluan'           => 'nullable|string',
            'ruangan_items.*.permintaan_tambahan' => 'nullable|string',
            'ruangan_items.*.addons'              => 'nullable|array',
            'ruangan_items.*.addons.*.nama'       => 'required|string|distinct:ignore_case',
            'ruangan_items.*.addons.*.jumlah'     => 'required|integer|min:1',

            'jasa_items'      => 'nullable|array',
            'jasa_items.*.id_jasa'  => 'required_with:jasa_items|exists:jasa,id_jasa',
            'jasa_items.*.jumlah'   => 'nullable|integer|min:1',
            'jasa_items.*.catatan'  => 'nullable|string',

            'id_metode_pembayaran' => 'nullable|exists:metode_pembayaran,id_metode_pembayaran',

            'alamat_pengiriman' => 'nullable|string|max:500',
            'kode_pos'          => 'nullable|string|max:10',
            'id_provinsi'       => 'nullable|string|max:13',
            'nama_provinsi'     => 'nullable|string|max:100',
            'id_kota'           => 'nullable|string|max:13',
            'nama_kota'         => 'nullable|string|max:100',
            'id_kecamatan'      => 'nullable|string|max:13',
            'nama_kecamatan'    => 'nullable|string|max:100',
        ]);

        $hasProduk  = !empty($validated['produk_items']);
        $hasRuangan = !empty($validated['ruangan_items']);
        $hasJasa    = !empty($validated['jasa_items']);

        if (!$hasProduk && !$hasRuangan && !$hasJasa) {
            return response()->json([
                'success' => false,
                'message' => 'Permohonan harus menyertakan minimal salah satu item produk, ruangan, atau jasa.',
            ], 422);
        }

        $result = DB::transaction(function () use ($request, $validated, $hasProduk, $hasRuangan, $hasJasa) {
            $user = $request->user();
            $subtotal = 0;
            $nominalPajak = 0.0;
            $pajakIds = [];
            $hasPreOrder = false;
            $hasCustom = false;
            $hasSewa = false;

            // 1. Produk
            $produkRecords = [];
            if ($hasProduk) {
                foreach ($validated['produk_items'] as $index => $item) {
                    $produk = Produk::lockForUpdate()->find($item['id_produk']);

                    // Produk yang belum diverifikasi tidak boleh dipesan
                    if ($produk->status_verifikasi !== 'disetujui') {
                        throw ValidationException::withMessages([
                            "produk_items.$index.id_produk" => 'Produk ini belum tersedia untuk dipesan.',
                        ]);
                    }

                    if (stripos($produk->status_ketersediaan ?? '', 'pre') !== false) {
                        $hasPreOrder = true;
                    } elseif ($produk->kuantitas < $item['jumlah']) {
                        throw new \Exception("Stok produk '{$produk->nama_produk}' tidak mencukupi.");
                    }

                    if (stripos($produk->status_ketersediaan ?? '', 'custom') !== false) {
                        $hasCustom = true;
                    }

                    // Produk sewa dibayar via transfer manual (upload bukti), bukan gateway
                    if (strtolower($produk->tipe_transaksi ?? '') === 'sewa') {
                        $hasSewa = true;
                    }

                    $hargaItem = (float)$produk->harga_produk;
                    $subtotal += $hargaItem * $item['jumlah'];

                    $persenItem = (float) ($produk->pajak->persentase_pajak ?? 0);
                    $nominalPajak += round($hargaItem * $item['jumlah'] * $persenItem / 100, 2);
                    $pajakIds[] = $produk->id_pajak;

                    if (($produk->status_ketersediaan ?? 'ready') === 'ready') {
                        $produk->decrement('kuantitas', $item['jumlah']);
                    }

                    $produkRecords[] = [
                        'id_produk'        => $produk->id_produk,
                        'jumlah'           => $item['jumlah'],
                        'harga_saat_pesan' => $hargaItem,
                        'id_metode_pengiriman' => $item['id_metode_pengiriman'] ?? null,
                        'tanggal_mulai'       => $item['tanggal_mulai'] ?? null,
                        'waktu_mulai'         => $item['waktu_mulai'] ?? null,
                        'waktu_selesai'       => $item['waktu_selesai'] ?? null,
                        'keperluan'           => $item['keperluan'] ?? null,
                        'permintaan_tambahan' => $item['permintaan_tambahan'] ?? null,
                        'kode_marketing'      => $validated['kode_marketing'] ?? null,
                        'tipe_pemesan'        => $validated['tipe_pemesan'] ?? null,
                        'no_ktp'              => $validated['no_ktp'] ?? null,
                        'no_npwp'             => $validated['no_npwp'] ?? null,
                    ];
                }
            }

            // 2. Ruangan
            $ruanganRecords = [];
            if ($hasRuangan) {
                foreach ($validated['ruangan_items'] as $index => $item) {
                    $ruangan = Ruangan::lockForUpdate()->find($item['id_ruangan']);

                    if ($ruangan->status_verifikasi !== 'disetujui') {
                        throw ValidationException::withMessages([
                            "ruangan_items.$index.id_ruangan" => 'Ruangan ini belum tersedia untuk disewa.',
                        ]);
                    }

                    $peserta = $item['jumlah_peserta'] ?? null;
                    if ($peserta && $ruangan->kapasitas && $peserta > $ruangan->kapasitas) {
                        throw ValidationException::withMessages([
                            "ruangan_items.$index.jumlah_peserta" =>
                                "Jumlah peserta melebihi kapasitas ruangan ({$ruangan->kapasitas} orang).",
                        ]);
                    }

                    [$jamMulai, $jamSelesai] = $this->tentukanJam($ruangan, $item, $index);

                    if ($this->adaBentrok(
                        $ruangan->id_ruangan,
                        $item['tanggal_mulai'],
                        $item['tanggal_selesai'],
                        $jamMulai,
                        $jamSelesai
                    )) {
                        throw ValidationException::withMessages([
                            "ruangan_items.$index.tanggal_mulai" =>
                                "Ruangan '{$ruangan->nama_ruangan}' sudah dipesan pada tanggal/jam tersebut.",
                        ]);
                    }

                    $start = Carbon::parse($item['tanggal_mulai']);
                    $end   = Carbon::parse($item['tanggal_selesai']);
                    $days  = max(1, $start->diffInDays($end) + 1);
                    $qty   = $item['jumlah'] ?? 1;

                    [$addonRecords, $totalAddon] = $this->hitungAddons($ruangan, $item['addons'] ?? [], $index);

                    // Ruangan: harga flat per paket per hari. Add-on: sekali per booking.
                    $dasarRuangan = (float)$ruangan->harga_sewa * $days * $qty + $totalAddon;
                    $subtotal += $dasarRuangan;

                    $persenItem = (float) ($ruangan->pajak->persentase_pajak ?? 0);
                    $nominalPajak += round($dasarRuangan * $persenItem / 100, 2);
                    $pajakIds[] = $ruangan->id_pajak;

                    $ruanganRecords[] = [
                        'id_ruangan'          => $ruangan->id_ruangan,
                        'tanggal_mulai'       => $item['tanggal_mulai'],
                        'tanggal_selesai'     => $item['tanggal_selesai'],
                        'jam_mulai'           => $jamMulai,
                        'jam_selesai'         => $jamSelesai,
                        'estimasi_datang'     => $item['estimasi_datang'] ?? null,
                        'estimasi_selesai'    => $item['estimasi_selesai'] ?? null,
                        'jumlah'              => $qty,
                        'jumlah_peserta'      => $peserta,
                        'keperluan'           => $item['keperluan'] ?? 'Sewa Fasilitas / Kegiatan',
                        'permintaan_tambahan' => $item['permintaan_tambahan'] ?? null,
                        'kode_marketing'      => $validated['kode_marketing'] ?? null,
                        'tipe_pemesan'        => $validated['tipe_pemesan'] ?? null,
                        'no_ktp'              => $validated['no_ktp'] ?? null,
                        'no_npwp'             => $validated['no_npwp'] ?? null,
                        'addons'              => $addonRecords ?: null,
                    ];
                }
            }

            // 3. Jasa
            $jasaRecords = [];
            if ($hasJasa) {
                foreach ($validated['jasa_items'] as $index => $item) {
                    $jasa = Jasa::find($item['id_jasa']);

                    // Jasa yang belum diverifikasi atau nonaktif tidak boleh diajukan
                    if ($jasa->status_verifikasi !== 'disetujui' || $jasa->status !== 'aktif') {
                        throw ValidationException::withMessages([
                            "jasa_items.$index.id_jasa" => 'Jasa ini belum tersedia untuk diajukan.',
                        ]);
                    }

                    $jasaRecords[] = [
                        'id_jasa' => $jasa->id_jasa,
                        'jumlah'  => $item['jumlah'] ?? 1,
                        'catatan' => $item['catatan'] ?? null,
                    ];
                }
            }

            // 4. Pajak: dihitung per item dari id_pajak item itu (kosong = 0%).
            // Kolom pengajuan hanya satu, jadi: semua item satu tarif -> simpan tarif itu;
            // campuran -> id_pajak null dan persentase = tarif efektif.
            $idUnik = collect($pajakIds)->unique()->values();
            $pajak = ($idUnik->count() === 1 && $idUnik->first())
                ? Pajak::find($idUnik->first())
                : null;
            $persentasePajak = $pajak
                ? (float) $pajak->persentase_pajak
                : ($subtotal > 0 ? round($nominalPajak / $subtotal * 100, 2) : 0);

            $totalBayar = $subtotal + $nominalPajak;

            // 5. Jenis Pengajuan
            $types = [];
            if ($hasProduk)  $types[] = 'Produk';
            if ($hasRuangan) $types[] = 'Ruangan';
            if ($hasJasa)    $types[] = 'Jasa';
            $jenisPengajuan = count($types) > 1 ? 'Campuran' : $types[0];
            $tipePemesanan  = $hasPreOrder ? 'pre_order' : 'ready';

            // 6. Buat Pengajuan
            $pengajuan = PengajuanLayanan::create([
                'id_user'            => $user->id_user,
                'id_pajak'           => $pajak ? $pajak->id_pajak : null,
                'tanggal_pengajuan'  => now()->toDateString(),
                'jenis_pengajuan'    => $jenisPengajuan,
                'tipe_pemesanan'     => $tipePemesanan,
                'status_pengajuan'   => 'Menunggu Verifikasi',
                'keterangan'         => $validated['keterangan'] ?? null,
                'nominal_pajak'      => $nominalPajak,
                'persentase_pajak'   => $persentasePajak,
                'alamat_pengiriman'  => $validated['alamat_pengiriman'] ?? null,
                'kode_pos'           => $validated['kode_pos'] ?? null,
                'id_provinsi'        => $validated['id_provinsi'] ?? null,
                'nama_provinsi'      => $validated['nama_provinsi'] ?? null,
                'id_kota'            => $validated['id_kota'] ?? null,
                'nama_kota'          => $validated['nama_kota'] ?? null,
                'id_kecamatan'       => $validated['id_kecamatan'] ?? null,
                'nama_kecamatan'     => $validated['nama_kecamatan'] ?? null,
            ]);

            // Nomor booking dari id (unik). Assign langsung, jadi tidak perlu masuk $fillable.
            $pengajuan->nomor_booking = sprintf('BKG-%s-%04d', now()->format('Y'), $pengajuan->id_pengajuan);
            $pengajuan->save();

            // 7. Simpan Detail
            foreach ($produkRecords as $p) {
                $p['id_pengajuan'] = $pengajuan->id_pengajuan;
                DetailProduk::create($p);
            }

            foreach ($ruanganRecords as $r) {
                $r['id_pengajuan'] = $pengajuan->id_pengajuan;
                DetailRuangan::create($r);
            }

            foreach ($jasaRecords as $j) {
                $j['id_pengajuan'] = $pengajuan->id_pengajuan;
                DetailJasa::create($j);
            }

            // 8. Pembayaran
            // Pengajuan yang hanya berisi jasa (konsultasi) tidak punya harga,
            // jadi tidak dibuatkan tagihan.
            if ($hasProduk || $hasRuangan) {
                // Booking ruangan dibayar via transfer manual (upload bukti), bukan gateway
                // $hasRuangan = !empty($ruanganItems ?? []);
                $manual     = $hasPreOrder || $hasRuangan || $hasSewa;
                $tipeAlur   = $manual ? 'rekening_kampus' : 'payment_gateway';
                $gatewayToken = null;
                $gatewayUrl   = null;

                if (!$manual) {
                    $gatewayToken = 'SNAP-' . strtoupper(Str::random(12));
                    $gatewayUrl   = "https://app.sandbox.midtrans.com/snap/v2/vtweb/{$gatewayToken}";
                }

                Pembayaran::create([
                    'id_pengajuan'          => $pengajuan->id_pengajuan,
                    'id_metode_pembayaran'  => $validated['id_metode_pembayaran'] ?? null,
                    'tipe_alur'             => $tipeAlur,
                    'jumlah_bayar'          => $totalBayar,
                    'waktu_kadaluarsa'      => $hasCustom ? null : now()->addHours(24),
                    'payment_gateway_token' => $gatewayToken,
                    'payment_gateway_url'   => $gatewayUrl,
                    'status_verifikasi'     => 'Menunggu Pembayaran',
                    'va_number'             => null,
                ]);
            }

            return $pengajuan;
        });

        // Kirim email pemberitahuan pengajuan baru ke Gmail (Admin & Pemohon)
        try {
            MailNotificationService::kirimNotifikasiPengajuanBaru($result);
        } catch (\Throwable $e) {
            \Log::warning('Gagal kirim email pengajuan: ' . $e->getMessage());
        }

        return response()->json([
            'success' => true,
            'message' => ($hasJasa && !$hasProduk && !$hasRuangan)
                ? 'Permintaan konsultasi berhasil dikirim. Tim kami akan menghubungi Anda.'
                : 'Pengajuan layanan berhasil dibuat.',
            'data'    => $result->load([
                'pajak',
                'detailProduks.produk',
                'detailRuangans.ruangan',
                'detailJasas.jasa',
                'pembayaran.metodePembayaran',
            ]),
        ], 201);
    }

    // Upload bukti transfer manual -> status pembayaran jadi Menunggu Verifikasi Pembayaran
    public function uploadBukti(Request $request, $id)
    {
        $request->validate([
            'bukti_pembayaran' => 'required|image|mimes:jpeg,png,jpg|max:5120', // maks 5 MB
        ]);

        $user = $request->user();
        $pengajuan = PengajuanLayanan::with('pembayaran')
            ->where('id_user', $user->id_user)
            ->find($id);

        if (!$pengajuan || !$pengajuan->pembayaran) {
            return response()->json([
                'success' => false,
                'message' => 'Data pembayaran tidak ditemukan.',
            ], 404);
        }

        $pembayaran = $pengajuan->pembayaran;

        if ($pembayaran->tipe_alur !== 'rekening_kampus') {
            return response()->json([
                'success' => false,
                'message' => 'Pesanan ini tidak menggunakan transfer bank manual.',
            ], 422);
        }

        if ($pembayaran->status_verifikasi === 'Dibatalkan') {
            return response()->json([
                'success' => false,
                'message' => 'Pesanan sudah dibatalkan.',
            ], 422);
        }

        if (!in_array($pengajuan->status_pengajuan, ['Menunggu Verifikasi', 'Disetujui', 'Pembayaran Ditolak'], true)) {
            return response()->json([
                'success' => false,
                'message' => 'Pesanan ini tidak dapat menerima pembayaran pada statusnya saat ini.',
            ], 422);
        }
        
        // Pesanan custom: bayar baru boleh setelah admin mengirim invoice
        $adaCustom = $pengajuan->detailProduks()
            ->whereHas('produk', fn ($q) => $q->where('status_ketersediaan', 'ilike', '%custom%'))
            ->exists();
        if ($adaCustom && !$pengajuan->invoice_dikirim_at) {
            return response()->json([
                'success' => false,
                'message' => 'Invoice belum dikirim oleh admin.',
            ], 422);
        }
        if ($adaCustom && !$pengajuan->kontrak_disetujui_at) {
            return response()->json([
                'success' => false,
                'message' => 'Kontrak belum disetujui.',
            ], 422);
        }

        // Booking ruangan: acc dulu, baru bayar
        if ($pengajuan->detailRuangans()->exists()
            && !in_array($pengajuan->status_pengajuan, ['Disetujui', 'Pembayaran Ditolak'], true)) {
            return response()->json([
                'success' => false,
                'message' => 'Pembayaran hanya dapat dilakukan setelah pesanan disetujui admin.',
            ], 422);
        }

        $file      = $request->file('bukti_pembayaran');
        $cleanName = Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME));
        $finalName = time() . '_' . $cleanName . '.' . $file->getClientOriginalExtension();
        $path      = $file->storeAs('media/bukti_bayar', $finalName, 'public');

        DB::transaction(function () use ($pembayaran, $pengajuan, $path) {
            $pembayaran->update([
                // Samakan dengan rekening yang ditampilkan Step 2 (rekening aktif pertama)
                'id_metode_pembayaran' => $pembayaran->id_metode_pembayaran
                    ?? MetodePembayaran::where('kategori', 'rekening_kampus')
                        ->whereIn('status', ['aktif', 'Aktif'])
                        ->orderBy('id_metode_pembayaran')
                        ->value('id_metode_pembayaran'),
                'bukti_pembayaran'  => Storage::url($path),
                'tanggal_bayar'     => now()->toDateString(),
                'status_verifikasi' => 'Menunggu Verifikasi',
            ]);
            $pengajuan->update(['status_pengajuan' => 'Menunggu Verifikasi Pembayaran']);
        });

        // Kirim notifikasi pembayaran masuk ke Gmail (Admin & Pemohon)
        MailNotificationService::kirimNotifikasiPembayaran($pembayaran);

        return response()->json([
            'success' => true,
            'message' => 'Bukti pembayaran berhasil dikirim.',
            'data'    => $pembayaran->fresh(),
        ]);
    }

    public function myPengajuan(Request $request)
    {
        $user = $request->user();

        $query = PengajuanLayanan::with([
            'pajak:id_pajak,nama_pajak,persentase_pajak',
            'detailProduks.produk:id_produk,nama_produk,harga_produk,tipe_transaksi,status_ketersediaan',
            'detailProduks.produk.medias',
            'detailRuangans.ruangan:id_ruangan,nama_ruangan,jenis_ruangan,lokasi,kapasitas,harga_sewa,durasi_sewa',
            'detailRuangans.ruangan.medias',
            'detailJasas.jasa:id_jasa,nama_jasa',
            'detailJasas.jasa.medias', // BARU: foto jasa untuk Pesanan Saya
            'pembayaran.metodePembayaran',
        ])->where('id_user', $user->id_user);

        if ($request->filled('status')) {
            $query->where('status_pengajuan', $request->query('status'));
        }

        if ($request->filled('jenis_pengajuan')) {
            $query->where('jenis_pengajuan', $request->query('jenis_pengajuan'));
        }

        // $perPage = (int)$request->query('per_page', 10);
        $data = $query->orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'message' => 'Riwayat pengajuan layanan berhasil diambil.',
            'data'    => $data,
        ]);
    }

    public function show(Request $request, $id)
    {
        $user = $request->user();
        $userRole = strtolower($user->role->nama_role ?? '');

        $pengajuan = PengajuanLayanan::with([
            'user:id_user,nama_user,email,no_telp,alamat',
            'pajak',
            'detailProduks.produk.medias',
            'detailProduks.produk.pajak',
            'detailRuangans.ruangan.medias',
            'detailJasas.jasa.medias',
            'pembayaran.metodePembayaran',
        ])->find($id);

        if (!$pengajuan) {
            return response()->json([
                'success' => false,
                'message' => 'Data pengajuan layanan tidak ditemukan.',
            ], 404);
        }

        $isAdmin = in_array($userRole, ['super admin', 'admin rtpu', 'pimpinan rtpu', 'direktur']);
        if (!$isAdmin && $pengajuan->id_user !== $user->id_user) {
            return response()->json([
                'success' => false,
                'message' => 'Akses ditolak.',
            ], 403);
        }

        // Ambil nama metode pengiriman dari produk pertama
        $shippingName = null;
        $firstProduct = $pengajuan->detailProduks->first();
        if ($firstProduct && $firstProduct->id_metode_pengiriman) {
            $metodeKirim = MetodePengiriman::find($firstProduct->id_metode_pengiriman);
            $shippingName = $metodeKirim ? $metodeKirim->nama_kurir : null;
        }

        // Masukkan ke dalam 'data' supaya frontend cukup baca res.data.data
        $pengajuan->setAttribute('shipping_method_name', $shippingName);
        // $pajakAktif = Pajak::where('status_aktif', 'aktif')->first();
        // $pengajuan->setAttribute('persentase_pajak_aktif', $pajakAktif ? (float) $pajakAktif->persentase_pajak : 11.00);

        return response()->json([
            'success' => true,
            'data'    => $pengajuan,
        ]);
    }

    public function batal(Request $request, $id)
    {
        $user = $request->user();
        $pengajuan = PengajuanLayanan::with('detailProduks')->where('id_user', $user->id_user)->find($id);

        if (!$pengajuan) {
            return response()->json([
                'success' => false,
                'message' => 'Data pengajuan layanan tidak ditemukan.',
            ], 404);
        }

        if ($pengajuan->status_pengajuan !== 'Menunggu Verifikasi') {
            return response()->json([
                'success' => false,
                'message' => 'Pengajuan tidak dapat dibatalkan karena sudah dalam proses verifikasi / disetujui.',
            ], 422);
        }

        if ($pengajuan->pembayaran?->status_verifikasi === 'Lunas') {
            return response()->json([
                'success' => false,
                'message' => 'Pesanan yang sudah dibayar tidak dapat dibatalkan. Hubungi admin.',
            ], 422);
        }

        DB::transaction(function () use ($pengajuan) {
            foreach ($pengajuan->detailProduks as $item) {
                Produk::where('id_produk', $item->id_produk)->increment('kuantitas', $item->jumlah);
            }

            $pengajuan->update(['status_pengajuan' => 'Dibatalkan']);

            if ($pengajuan->pembayaran) {
                $pengajuan->pembayaran->update(['status_verifikasi' => 'Dibatalkan']);
            }
        });

        return response()->json([
            'success' => true,
            'message' => 'Pengajuan layanan berhasil dibatalkan.',
        ]);
    }

    public function selesai(Request $request, $id)
    {
        $user = $request->user();
        $pengajuan = PengajuanLayanan::where('id_user', $user->id_user)->find($id);

        if (!$pengajuan) {
            return response()->json([
                'success' => false,
                'message' => 'Data pengajuan layanan tidak ditemukan.',
            ], 404);
        }

        $lunas = $pengajuan->pembayaran?->status_verifikasi === 'Lunas';

        if (!$lunas || !in_array($pengajuan->status_pengajuan, ['Disetujui', 'Diproses'], true)) {
            return response()->json([
                'success' => false,
                'message' => 'Pesanan hanya dapat diselesaikan setelah pembayaran diverifikasi.',
            ], 422);
        }

        $pengajuan->update(['status_pengajuan' => 'Selesai']);

        return response()->json([
            'success' => true,
            'message' => 'Pesanan berhasil diselesaikan.',
        ]);
    }

    public function indexAdmin(Request $request)
    {
        $query = PengajuanLayanan::with([
            'user:id_user,nama_user,email,no_telp',
            'pajak:id_pajak,nama_pajak,persentase_pajak',
            'pembayaran.metodePembayaran',
            'detailProduks.produk.medias',
            'detailRuangans.ruangan.medias',
            'detailJasas.jasa.medias',
        ]);

        // Purchase non-custom (bayar dulu) yang belum dibayar belum masuk antrean admin
        $query->whereNot(function ($q) {
            $q->where('status_pengajuan', 'Menunggu Verifikasi')
              ->whereHas('pembayaran', fn ($p) => $p->where('status_verifikasi', 'Menunggu Pembayaran'))
              ->whereDoesntHave('detailRuangans')
              ->whereDoesntHave('detailJasas')
              ->whereDoesntHave('detailProduks.produk', fn ($p) => $p->where(
                  fn ($x) => $x->where('tipe_transaksi', 'sewa')
                               ->orWhere('status_ketersediaan', 'ilike', '%custom%')
              ));
        });

        // status boleh dipisah koma: ?status=Disetujui,Ditolak
        if ($request->filled('status')) {
            $query->whereIn('status_pengajuan', array_map('trim', explode(',', $request->query('status'))));
        }
        if ($request->filled('jenis_pengajuan')) {
            $query->where('jenis_pengajuan', $request->query('jenis_pengajuan'));
        }
        if ($request->filled('search')) {
            $search = $request->query('search');
            $query->whereHas('user', function ($q) use ($search) {
                $q->where('nama_user', 'like', "%{$search}%")->orWhere('email', 'like', "%{$search}%");
            });
        }
        if ($request->filled('start_date') && $request->filled('end_date')) {
            $query->whereBetween('tanggal_pengajuan', [$request->query('start_date'), $request->query('end_date')]);
        }

        // get(): paginasi dilakukan frontend (sama seperti myPengajuan)
        $data = $query->orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar seluruh pengajuan layanan berhasil diambil.',
            'data'    => $data,
        ]);
    }

    public function ringkasanMonitoring(Request $request)
    {
        $hariIni = now()->toDateString();
        $bulan   = $request->query('durasi') === '1year' ? 12 : 6;
        $rp      = fn ($n) => 'Rp ' . number_format($n, 0, ',', '.');

        $lunasHariIni = fn ($q) => $q->where('status_verifikasi', 'Lunas')
            ->where(fn ($w) => $w->whereDate('tanggal_bayar', $hariIni)
                ->orWhere(fn ($x) => $x->whereNull('tanggal_bayar')->whereDate('updated_at', $hariIni)));

        $bukanAdminGlobal = fn ($q) => $q->whereDoesntHave('user.role', fn ($r) =>
            $r->whereRaw('LOWER(nama_role) IN (?, ?)', ['admin rtpu', 'super admin'])
        );

        // Kartu statistik
        $totalRuangan = PengajuanLayanan::whereHas('detailRuangans')->count();
        $totalProduk  = PengajuanLayanan::whereHas('detailProduks')->count();

        $masukHariIni = PengajuanLayanan::whereIn('jenis_pengajuan', ['Produk', 'Ruangan'])
            ->whereHas('pembayaran', $lunasHariIni)
            ->with('pembayaran:id_pengajuan,jumlah_bayar')
            ->get();

        $jumlahBayar = fn ($p) => (float) ($p->pembayaran->jumlah_bayar ?? 0);
        $ruanganHariIni = $masukHariIni->where('jenis_pengajuan', 'Ruangan')->sum($jumlahBayar);
        $produkHariIni  = $masukHariIni->where('jenis_pengajuan', 'Produk')->sum($jumlahBayar);

        // Chip
        $pesananHariIni = PengajuanLayanan::whereDate('tanggal_pengajuan', $hariIni)
            ->whereNotIn('status_pengajuan', ['Ditolak', 'Dibatalkan'])->count();

        $katalogBaru = Produk::whereDate('created_at', $hariIni)->count()
            + Ruangan::whereDate('created_at', $hariIni)->count()
            + Jasa::whereDate('created_at', $hariIni)->count();

        $verifHariIni = fn ($model) => $model::where('status_verifikasi', 'disetujui')
            ->whereDate('tanggal_verifikasi', $hariIni)
            ->where($bukanAdminGlobal)
            ->count();
        $katalogTerverifikasi = $verifHariIni(Produk::class) + $verifHariIni(Ruangan::class) + $verifHariIni(Jasa::class);

        // Grafik bulanan (pemasukan dari pembayaran Lunas)
        $awal      = now()->startOfMonth()->subMonths($bulan - 1);
        $bulanList = collect(range(0, $bulan - 1))->map(fn ($i) => $awal->copy()->addMonths($i));
        $kunci     = $bulanList->map(fn ($m) => $m->format('Y-m'))->all();

        $jumlah = [
            'produk-sales' => array_fill_keys($kunci, 0),
            'produk-rent'  => array_fill_keys($kunci, 0),
            'ruangan-rent' => array_fill_keys($kunci, 0),
        ];

        $lunasSemua = PengajuanLayanan::whereIn('jenis_pengajuan', ['Produk', 'Ruangan'])
            ->whereHas('pembayaran', fn ($q) => $q->where('status_verifikasi', 'Lunas'))
            ->with([
                'pembayaran:id_pengajuan,jumlah_bayar,tanggal_bayar,updated_at',
                'detailProduks.produk:id_produk,tipe_transaksi',
            ])
            ->get();

        foreach ($lunasSemua as $p) {
            $k = Carbon::parse($p->pembayaran->tanggal_bayar ?? $p->pembayaran->updated_at)->format('Y-m');
            if (!in_array($k, $kunci, true)) continue;

            if ($p->jenis_pengajuan === 'Ruangan') {
                $id = 'ruangan-rent';
            } else {
                $id = $p->detailProduks->first()?->produk?->tipe_transaksi === 'sewa'
                    ? 'produk-rent' : 'produk-sales';
            }

            $jumlah[$id][$k] += (float) $p->pembayaran->jumlah_bayar;
        }

        $judul  = [
            'produk-sales' => 'PENJUALAN PRODUK',
            'produk-rent'  => 'PENYEWAAN PRODUK',
            'ruangan-rent' => 'PENYEWAAN RUANGAN',
        ];
        $labels = $bulanList->map(fn ($m) => $m->locale('id')->translatedFormat('M'))->all();

        $charts = collect($judul)->map(function ($title, $id) use ($jumlah, $labels, $rp) {
            $nilai = array_values($jumlah[$id]);
            $maks  = max($nilai) ?: 1;

            return [
                'id'     => $id,
                'title'  => $title,
                'value'  => $rp(array_sum($nilai)),
                'data'   => array_map(fn ($v) => (int) round($v / $maks * 100), $nilai),
                'labels' => $labels,
            ];
        })->values();

        return response()->json([
            'success' => true,
            'data'    => [
                'stats' => [
                    ['id' => 1, 'count' => (string) $totalRuangan, 'subtext' => 'Semua pesanan'],
                    ['id' => 2, 'count' => (string) $totalProduk,  'subtext' => 'Semua pesanan'],
                    ['id' => 3, 'count' => $rp($ruanganHariIni),   'subtext' => 'Penghasilan hari ini'],
                    ['id' => 4, 'count' => $rp($produkHariIni),    'subtext' => 'Penghasilan hari ini'],
                ],
                'chips' => [
                    ['id' => 1, 'label' => "+{$pesananHariIni} Katalog Terjual / Terbooking Hari ini"],
                    ['id' => 2, 'label' => "+{$katalogBaru} Katalog Baru Diajukan Hari ini"],
                    ['id' => 3, 'label' => "+{$katalogTerverifikasi} Katalog Terverifikasi Hari ini"],
                ],
                'charts'  => $charts,
                'periode' => $awal->locale('id')->translatedFormat('F Y') . ' - ' . now()->locale('id')->translatedFormat('F Y'),
            ],
        ]);
    }

    public function verifikasi(Request $request, $id)
    {
        $pengajuan = PengajuanLayanan::with(['detailProduks', 'pembayaran'])->find($id);

        if (!$pengajuan) {
            return response()->json(['success' => false, 'message' => 'Data tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'status_pengajuan'   => 'required|in:Disetujui,Ditolak,Revisi,Diproses,Selesai',
            'catatan_verifikasi' => 'required_if:status_pengajuan,Ditolak|nullable|string|max:500',
        ], [
            'catatan_verifikasi.required_if' => 'Alasan wajib diisi untuk penolakan / revisi.',
        ]);

        // Transisi status yang diizinkan
        $allowed = [
            'Menunggu Verifikasi' => ['Disetujui', 'Ditolak', 'Revisi'],
            'Revisi'              => ['Disetujui', 'Ditolak'],
            'Disetujui'           => ['Diproses', 'Selesai'],
            'Diproses'            => ['Selesai'],
            'Menunggu Verifikasi Pembayaran' => ['Ditolak'],
        ];

        $dari = $pengajuan->status_pengajuan;
        $ke   = $validated['status_pengajuan'];

        if (!in_array($ke, $allowed[$dari] ?? [], true)) {
            return response()->json([
                'success' => false,
                'message' => "Status '{$dari}' tidak dapat diubah menjadi '{$ke}'.",
            ], 422);
        }

        DB::transaction(function () use ($pengajuan, $validated, $ke) {
            if ($ke === 'Ditolak') {
                foreach ($pengajuan->detailProduks as $item) {
                    Produk::where('id_produk', $item->id_produk)->increment('kuantitas', $item->jumlah);
                }

                // Belum dibayar -> pembayaran ikut dibatalkan. Yang sudah Lunas dibiarkan (perlu proses refund manual)
                if ($pengajuan->pembayaran && $pengajuan->pembayaran->status_verifikasi !== 'Lunas') {
                    $pengajuan->pembayaran->update(['status_verifikasi' => 'Dibatalkan']);
                }
            }

            $pengajuan->update([
                'status_pengajuan'   => $ke,
                'catatan_verifikasi' => $validated['catatan_verifikasi'] ?? null,
                'tanggal_verifikasi' => now()->toDateString(),
            ]);
        });

                // Catat aktivitas verifikasi ke log
        $judulAktivitas = match ($ke) {
            'Disetujui' => 'Menyetujui Pengajuan Layanan',
            'Ditolak'   => 'Menolak Pengajuan Layanan',
            'Revisi'    => 'Meminta Revisi Pengajuan Layanan',
            'Diproses'  => 'Memproses Pengajuan Layanan',
            'Selesai'   => 'Menyelesaikan Pengajuan Layanan',
            default     => 'Memperbarui Pengajuan Layanan',
        };

        ActivityLog::record(
            $request->user()->id_user,
            $judulAktivitas,
            $pengajuan->nomor_booking ?? ('Pesanan #' . $pengajuan->id_pengajuan),
            null,
            match ($ke) {
                'Ditolak' => 'red',
                'Revisi'  => 'yellow',
                default   => 'green',
            }
        );


        return response()->json([
            'success' => true,
            'message' => 'Pengajuan layanan berhasil diverifikasi.',
            'data'    => $pengajuan->fresh()->load(['user:id_user,nama_user,email', 'pajak', 'pembayaran']),
        ]);
    }

    public function kirimInvoice(Request $request, $id)
    {
        $pengajuan = PengajuanLayanan::with(['detailProduks.produk', 'pembayaran'])->findOrFail($id);

        $v = $request->validate([
            'items'                    => 'required|array|min:1',
            'items.*.id_detail_produk' => 'required|integer',
            'items.*.harga'            => 'required|numeric|min:0',
            'items.*.jumlah'           => 'required|integer|min:1',
            'biaya_pengiriman'         => 'nullable|numeric|min:0',
            'biaya_tambahan'           => 'nullable|array|max:10',
            'biaya_tambahan.*.label'   => 'required|string|max:100',
            'biaya_tambahan.*.nominal' => 'required|numeric|min:0',
            'biaya_tambahan.*.tipe'    => 'nullable|in:tambah,potong',
            'file_kontrak'             => [$pengajuan->file_kontrak ? 'nullable' : 'required', 'file', 'mimes:pdf,doc,docx', 'max:5120'],
        ]);

        $isCustom = $pengajuan->detailProduks->contains(
            fn ($d) => stripos($d->produk->status_ketersediaan ?? '', 'custom') !== false
        );
        if (!$isCustom) {
            return response()->json(['success' => false, 'message' => 'Hanya untuk pesanan custom.'], 422);
        }
        if ($pengajuan->status_pengajuan !== 'Disetujui') {
            return response()->json(['success' => false, 'message' => 'Pesanan harus disetujui dulu.'], 422);
        }
        if (!$pengajuan->pembayaran) {
            return response()->json(['success' => false, 'message' => 'Data pembayaran tidak ditemukan.'], 422);
        }
        if (in_array($pengajuan->pembayaran->status_verifikasi, ['Lunas', 'Terverifikasi', 'Disetujui'])) {
            return response()->json(['success' => false, 'message' => 'Pesanan sudah dibayar.'], 422);
        }

        DB::transaction(function () use ($request, $v, $pengajuan) {
            $harga  = collect($v['items'])->pluck('harga', 'id_detail_produk');
            $jumlah = collect($v['items'])->pluck('jumlah', 'id_detail_produk');

            $subtotal = 0;
            $pajakBarang = 0.0;
            foreach ($pengajuan->detailProduks as $detail) {
                if (!$harga->has($detail->id_detail_produk)) {
                    throw ValidationException::withMessages(['items' => 'Harga semua item wajib diisi.']);
                }
                $detail->harga_saat_pesan = (float) $harga[$detail->id_detail_produk];

                // Jumlah hanya boleh diubah untuk item custom (stok item ready sudah dipotong saat checkout)
                $itemCustom = stripos($detail->produk->status_ketersediaan ?? '', 'custom') !== false;
                if ($itemCustom && $jumlah->has($detail->id_detail_produk)) {
                    $detail->jumlah = (int) $jumlah[$detail->id_detail_produk];
                }

                $detail->save();
                $subtotal += $detail->harga_saat_pesan * $detail->jumlah;
                $persenItem = (float) ($detail->produk->pajak->persentase_pajak ?? 0);
                $pajakBarang += round($detail->harga_saat_pesan * $detail->jumlah * $persenItem / 100, 2);
            }

            $biayaTambahan = collect($v['biaya_tambahan'] ?? [])
                ->map(fn ($b) => [
                    'label'   => $b['label'],
                    'nominal' => (float) $b['nominal'],
                    'tipe'    => ($b['tipe'] ?? 'tambah') === 'potong' ? 'potong' : 'tambah',
                ])
                ->values()->all();
            $totalTambahan = 0;
            foreach ($biayaTambahan as $b) {
                $totalTambahan += $b['tipe'] === 'potong' ? -$b['nominal'] : $b['nominal'];
            }
            if ($subtotal + $totalTambahan < 0) {
                throw ValidationException::withMessages(['biaya_tambahan' => 'Total potongan melebihi subtotal barang.']);
            }
            $ongkir        = (float) ($v['biaya_pengiriman'] ?? 0);

            // Pajak per item dari id_pajak produknya. Biaya tambahan memakai tarif efektif barang.
            // Ongkir tidak kena pajak.
            $dasarPajak    = $subtotal + $totalTambahan;
            $persenEfektif = $subtotal > 0 ? ($pajakBarang / $subtotal) * 100 : 0;
            $nominalPajak  = max(0, round($pajakBarang + ($totalTambahan * $persenEfektif / 100), 2));

            $idUnik = $pengajuan->detailProduks->pluck('produk.id_pajak')->unique()->values();
            $pajak  = ($idUnik->count() === 1 && $idUnik->first())
                ? Pajak::find($idUnik->first())
                : null;
            $persen = $pajak ? (float) $pajak->persentase_pajak : round($persenEfektif, 2);

            $total = $dasarPajak + $nominalPajak + $ongkir;

            $pengajuan->id_pajak           = $pajak ? $pajak->id_pajak : null;
            $pengajuan->persentase_pajak   = $persen;
            $pengajuan->nominal_pajak      = $nominalPajak;
            $pengajuan->biaya_pengiriman   = $ongkir;
            $pengajuan->biaya_tambahan     = $biayaTambahan;
            $pengajuan->invoice_dikirim_at = now();
            $pengajuan->kontrak_disetujui_at = null;

            if ($request->hasFile('file_kontrak')) {
                $file = $request->file('file_kontrak');
                if ($pengajuan->file_kontrak) {
                    Storage::disk('local')->delete($pengajuan->file_kontrak);
                }
                $pengajuan->file_kontrak      = $file->store('kontrak', 'local');
                $pengajuan->nama_file_kontrak = $file->getClientOriginalName();
            }
            $pengajuan->save();

            $pengajuan->pembayaran->update([
                'jumlah_bayar'      => $total,
                'waktu_kadaluarsa'  => now()->addHours(24),
                'status_verifikasi' => 'Menunggu Pembayaran',
            ]);
        });

        return response()->json(['success' => true, 'message' => 'Invoice dan kontrak berhasil dikirim.']);
    }

    public function unduhKontrak(Request $request, $id)
    {
        $p       = PengajuanLayanan::findOrFail($id);
        $user    = $request->user();
        $role    = strtolower($user->role->nama_role ?? '');
        $isAdmin = in_array($role, ['super admin', 'admin rtpu', 'pimpinan rtpu', 'direktur']);

        if (!$isAdmin && $p->id_user !== $user->id_user) {
            return response()->json(['success' => false, 'message' => 'Akses ditolak.'], 403);
        }
        if (!$p->file_kontrak || !Storage::disk('local')->exists($p->file_kontrak)) {
            return response()->json(['success' => false, 'message' => 'Kontrak belum tersedia.'], 404);
        }

        return Storage::disk('local')->download($p->file_kontrak, $p->nama_file_kontrak ?? 'kontrak.pdf');
    }

    public function setujuiKontrak(Request $request, $id)
    {
        $p = PengajuanLayanan::with('pembayaran')->findOrFail($id);

        if ($p->id_user !== $request->user()->id_user) {
            return response()->json(['success' => false, 'message' => 'Akses ditolak.'], 403);
        }
        if (!$p->invoice_dikirim_at || !$p->file_kontrak) {
            return response()->json(['success' => false, 'message' => 'Invoice atau kontrak belum tersedia.'], 422);
        }
        if (in_array($p->pembayaran?->status_verifikasi, ['Dibatalkan', 'Lunas'], true)) {
            return response()->json(['success' => false, 'message' => 'Pesanan tidak dapat disetujui lagi.'], 422);
        }

        if (!$p->kontrak_disetujui_at) {
            $p->kontrak_disetujui_at = now();
            $p->save();
        }

        return response()->json(['success' => true, 'message' => 'Kontrak disetujui.']);
    }

    private const DOKUMEN_KOLOM = [
        'ktp'             => 'file_ktp',
        'npwp'            => 'file_npwp',
        'npwp_perusahaan' => 'file_npwp_perusahaan',
    ];

    private function pemilikDokumen(Request $request, $id)
    {
        $p       = PengajuanLayanan::findOrFail($id);
        $user    = $request->user();
        $role    = strtolower($user->role->nama_role ?? '');
        $isAdmin = in_array($role, ['super admin', 'admin rtpu', 'pimpinan rtpu', 'direktur']);

        if (!$isAdmin && $p->id_user !== $user->id_user) {
            abort(response()->json(['success' => false, 'message' => 'Akses ditolak.'], 403));
        }

        return \App\Models\User::findOrFail($p->id_user);
    }

    public function daftarDokumen(Request $request, $id)
    {
        $pemilik = $this->pemilikDokumen($request, $id);
        $hasil   = [];

        foreach (self::DOKUMEN_KOLOM as $jenis => $kolom) {
            $path = $pemilik->getAttribute($kolom);
            $ada  = $path && Storage::exists($path);
            $hasil[$jenis] = [
                'tersedia' => (bool) $ada,
                'nama'     => $ada ? strtoupper($jenis) . '.' . pathinfo($path, PATHINFO_EXTENSION) : null,
            ];
        }

        return response()->json(['success' => true, 'data' => $hasil]);
    }

    public function unduhDokumen(Request $request, $id, $jenis)
    {
        $kolom = self::DOKUMEN_KOLOM[$jenis] ?? null;
        if (!$kolom) {
            return response()->json(['success' => false, 'message' => 'Jenis dokumen tidak dikenal.'], 404);
        }

        $pemilik = $this->pemilikDokumen($request, $id);
        $path    = $pemilik->getAttribute($kolom);

        if (!$path || !Storage::exists($path)) {
            return response()->json(['success' => false, 'message' => 'Dokumen belum tersedia.'], 404);
        }

        return Storage::download($path, strtoupper($jenis) . '.' . pathinfo($path, PATHINFO_EXTENSION));
    }
}