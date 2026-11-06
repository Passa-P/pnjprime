<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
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
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage; // 👈 BARU
use Illuminate\Support\Str;             // 👈 BARU

class PengajuanLayananController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'keterangan'      => 'nullable|string',
            'produk_items'    => 'nullable|array',
            'produk_items.*.id_produk' => 'required_with:produk_items|exists:produk,id_produk',
            'produk_items.*.jumlah'    => 'required_with:produk_items|integer|min:1',
            'produk_items.*.id_metode_pengiriman' => 'nullable|exists:metode_pengiriman,id_metode_pengiriman', 

            'ruangan_items'   => 'nullable|array',
            'ruangan_items.*.id_ruangan'       => 'required_with:ruangan_items|exists:ruangan,id_ruangan',
            'ruangan_items.*.tanggal_mulai'   => 'required_with:ruangan_items|date',
            'ruangan_items.*.tanggal_selesai' => 'required_with:ruangan_items|date|after_or_equal:ruangan_items.*.tanggal_mulai',
            'ruangan_items.*.jumlah'          => 'nullable|integer|min:1',
            'ruangan_items.*.keperluan'       => 'nullable|string',

            'jasa_items'      => 'nullable|array',
            'jasa_items.*.id_jasa'  => 'required_with:jasa_items|exists:jasa,id_jasa',
            'jasa_items.*.jumlah'   => 'nullable|integer|min:1',
            'jasa_items.*.catatan'  => 'nullable|string',
            
            'id_metode_pembayaran' => 'nullable|exists:metode_pembayaran,id_metode_pembayaran',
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

        return DB::transaction(function () use ($request, $validated, $hasProduk, $hasRuangan, $hasJasa) {
            $user = $request->user();
            $subtotal = 0;
            $hasPreOrder = false;

            // 1. Produk
            $produkRecords = [];
            if ($hasProduk) {
                foreach ($validated['produk_items'] as $item) {
                    $produk = Produk::lockForUpdate()->find($item['id_produk']);

                    if (($produk->status_ketersediaan ?? 'ready') === 'pre_order') {
                        $hasPreOrder = true;
                    } elseif ($produk->kuantitas < $item['jumlah']) {
                        throw new \Exception("Stok produk '{$produk->nama_produk}' tidak mencukupi.");
                    }

                    $hargaItem = (float)$produk->harga_produk;
                    $subtotal += $hargaItem * $item['jumlah'];

                    if (($produk->status_ketersediaan ?? 'ready') === 'ready') {
                        $produk->decrement('kuantitas', $item['jumlah']);
                    }

                    $produkRecords[] = [
                        'id_produk'        => $produk->id_produk,
                        'jumlah'           => $item['jumlah'],
                        'harga_saat_pesan' => $hargaItem,
                        'id_metode_pengiriman' => $item['id_metode_pengiriman'] ?? null,
                    ];
                }
            }

            // 2. Ruangan
            $ruanganRecords = [];
            if ($hasRuangan) {
                foreach ($validated['ruangan_items'] as $item) {
                    $ruangan = Ruangan::find($item['id_ruangan']);

                    $start = Carbon::parse($item['tanggal_mulai']);
                    $end   = Carbon::parse($item['tanggal_selesai']);
                    $days  = max(1, $start->diffInDays($end) + 1);

                    $qty = $item['jumlah'] ?? 1;
                    $subtotal += (float)$ruangan->harga_sewa * $days * $qty;

                    $ruanganRecords[] = [
                        'id_ruangan'      => $ruangan->id_ruangan,
                        'tanggal_mulai'   => $item['tanggal_mulai'],
                        'tanggal_selesai' => $item['tanggal_selesai'],
                        'jumlah'          => $qty,
                        'keperluan'       => $item['keperluan'] ?? 'Sewa Fasilitas / Kegiatan',
                    ];
                }
            }

            // 3. Jasa
            $jasaRecords = [];
            if ($hasJasa) {
                foreach ($validated['jasa_items'] as $item) {
                    $jasa = Jasa::find($item['id_jasa']);

                    $jasaRecords[] = [
                        'id_jasa' => $jasa->id_jasa,
                        'jumlah'  => $item['jumlah'] ?? 1,
                        'catatan' => $item['catatan'] ?? null,
                    ];
                }
            }

            // 4. Pajak
            $persentasePajak = 0;
            $nominalPajak = 0;
            $pajak = null;

            if ($subtotal >= 1000000) {
                $pajak = Pajak::where('status_aktif', 'aktif')->first();
                $persentasePajak = $pajak ? (float)$pajak->persentase_pajak : 11.00;
                $nominalPajak    = round($subtotal * ($persentasePajak / 100), 2);
            }
            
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
            ]);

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
            // 👈 DIUBAH: pre-order = transfer manual (rekening kampus), ready stock = payment gateway
            $tipeAlur = $hasPreOrder ? 'rekening_kampus' : 'payment_gateway';
            $gatewayToken = null;
            $gatewayUrl   = null;

            if (!$hasPreOrder) {
                $gatewayToken = 'SNAP-' . strtoupper(Str::random(12));
                $gatewayUrl   = "https://app.sandbox.midtrans.com/snap/v2/vtweb/{$gatewayToken}";
            }

            $pembayaran = Pembayaran::create([
                'id_pengajuan'          => $pengajuan->id_pengajuan,
                'id_metode_pembayaran'  => $validated['id_metode_pembayaran'] ?? null,
                'tipe_alur'             => $tipeAlur,
                'jumlah_bayar'          => $totalBayar,
                'waktu_kadaluarsa'      => now()->addHours(24),
                'payment_gateway_token' => $gatewayToken,
                'payment_gateway_url'   => $gatewayUrl,
                'status_verifikasi'     => 'Menunggu Pembayaran',
                'va_number'             => null,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Pengajuan layanan berhasil dibuat.',
                'data'    => $pengajuan->load([
                    'pajak',
                    'detailProduks.produk',
                    'detailRuangans.ruangan',
                    'detailJasas.jasa',
                    'pembayaran.metodePembayaran',
                ]),
            ], 201);
        });
    }

    // 👈 BARU: upload bukti transfer manual -> status pembayaran jadi Lunas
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

        $file      = $request->file('bukti_pembayaran');
        $cleanName = Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME));
        $finalName = time() . '_' . $cleanName . '.' . $file->getClientOriginalExtension();
        $path      = $file->storeAs('media/bukti_bayar', $finalName, 'public');

        $pembayaran->update([
            'bukti_pembayaran'  => Storage::url($path),
            'tanggal_bayar'     => now()->toDateString(),
            'status_verifikasi' => 'Lunas',
        ]);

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
            'detailProduks.produk:id_produk,nama_produk,harga_produk',
            'detailProduks.produk.medias',
            'detailRuangans.ruangan:id_ruangan,nama_ruangan,harga_sewa',
            'detailRuangans.ruangan.medias',
            'detailJasas.jasa:id_jasa,nama_jasa',
            'pembayaran.metodePembayaran',
        ])->where('id_user', $user->id_user);

        if ($request->filled('status')) {
            $query->where('status_pengajuan', $request->query('status'));
        }

        if ($request->filled('jenis_pengajuan')) {
            $query->where('jenis_pengajuan', $request->query('jenis_pengajuan'));
        }

        $perPage = (int)$request->query('per_page', 10);
        $data = $query->orderBy('created_at', 'desc')->paginate($perPage);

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

    public function indexAdmin(Request $request)
    {
        $query = PengajuanLayanan::with([
            'user:id_user,nama_user,email,no_telp',
            'pajak:id_pajak,nama_pajak,persentase_pajak',
            'pembayaran.metodePembayaran',
            'detailProduks.produk',
            'detailRuangans.ruangan',
            'detailJasas.jasa',
        ]);

        if ($request->filled('status')) {
            $query->where('status_pengajuan', $request->query('status'));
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

        $perPage = (int)$request->query('per_page', 10);
        $data = $query->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json([
            'success' => true,
            'message' => 'Daftar seluruh pengajuan layanan berhasil diambil.',
            'data'    => $data,
        ]);
    }

    public function verifikasi(Request $request, $id)
    {
        $pengajuan = PengajuanLayanan::with('detailProduks')->find($id);

        if (!$pengajuan) {
            return response()->json(['success' => false, 'message' => 'Data tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'status_pengajuan'   => 'required|in:Disetujui,Ditolak,Revisi,Diproses,Selesai',
            'catatan_verifikasi' => 'nullable|string',
        ]);

        DB::transaction(function () use ($pengajuan, $validated) {
            if ($validated['status_pengajuan'] === 'Ditolak' && $pengajuan->status_pengajuan !== 'Ditolak') {
                foreach ($pengajuan->detailProduks as $item) {
                    Produk::where('id_produk', $item->id_produk)->increment('kuantitas', $item->jumlah);
                }
            }

            $pengajuan->update([
                'status_pengajuan'   => $validated['status_pengajuan'],
                'catatan_verifikasi' => $validated['catatan_verifikasi'] ?? null,
                'tanggal_verifikasi' => now()->toDateString(),
            ]);

            if ($validated['status_pengajuan'] === 'Disetujui' && $pengajuan->pembayaran) {
                if ($pengajuan->pembayaran->status_verifikasi === 'Menunggu Pembayaran' || empty($pengajuan->pembayaran->status_verifikasi)) {
                    $pengajuan->pembayaran->update(['status_verifikasi' => 'Menunggu Pembayaran']);
                }
            }
        });

        return response()->json([
            'success' => true,
            'message' => "Pengajuan layanan berhasil diverifikasi.",
            'data'    => $pengajuan->load(['user:id_user,nama_user,email', 'pajak', 'pembayaran']),
        ]);
    }
}