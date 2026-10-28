<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MetodePembayaran;
use App\Models\Pembayaran;
use App\Models\PengajuanLayanan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class PembayaranController extends Controller
{
    /**
     * Mengambil Daftar Metode Pembayaran Aktif
     * Mendukung filter:
     * - ?kategori=rekening_kampus (untuk produk yang ada / ready stock & ruangan/jasa)
     * - ?kategori=payment_gateway (untuk produk pre-order / PO)
     * - ?tipe_pemesanan=ready / pre_order
     */
    public function getMetodePembayaran(Request $request)
    {
        $query = MetodePembayaran::whereIn('status', ['aktif', 'Aktif']);

        // Filter berdasarkan kategori eksplisit
        if ($request->filled('kategori')) {
            $query->where('kategori', $request->query('kategori'));
        } elseif ($request->filled('tipe_pemesanan')) {
            // Pemetaan alur: PO -> Payment Gateway, Ready -> Rekening Kampus
            $kategori = ($request->query('tipe_pemesanan') === 'pre_order') 
                ? 'payment_gateway' 
                : 'rekening_kampus';
            $query->where('kategori', $kategori);
        }

        $metode = $query->orderBy('kategori')->orderBy('id_metode_pembayaran')->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar metode pembayaran berhasil diambil.',
            'data'    => $metode,
        ]);
    }

    /**
     * UC-06: Menampilkan Rincian Tagihan & Invoice Pembayaran
     * Otomatis membedakan alur PO (Payment Gateway) vs Ready Stock (Rekening Kampus)
     */
    public function getInvoice(Request $request, $id_pengajuan)
    {
        $pengajuan = PengajuanLayanan::with([
            'user:id_user,nama_user,email,no_telp,alamat',
            'pajak:id_pajak,nama_pajak,persentase_pajak',
            'detailProduks.produk',
            'detailRuangans.ruangan',
            'detailJasas.jasa',
            'pembayaran.metodePembayaran',
        ])->find($id_pengajuan);

        if (!$pengajuan) {
            return response()->json([
                'success' => false,
                'message' => 'Data pengajuan tidak ditemukan.',
            ], 404);
        }

        $user = $request->user();
        $userRole = strtolower($user->role->nama_role ?? '');
        $isAdmin = in_array($userRole, ['super admin', 'admin rtpu', 'pimpinan rtpu', 'direktur']);

        if (!$isAdmin && $pengajuan->id_user !== $user->id_user) {
            return response()->json([
                'success' => false,
                'message' => 'Akses ditolak. Anda tidak memiliki izin untuk melihat tagihan ini.',
            ], 403);
        }

        // Hitung rincian subtotal item
        $subtotalProduk = 0;
        foreach ($pengajuan->detailProduks as $item) {
            $subtotalProduk += (float)$item->harga_saat_pesan * $item->jumlah;
        }

        $subtotalRuangan = 0;
        foreach ($pengajuan->detailRuangans as $item) {
            $harga = (float)($item->ruangan->harga_sewa ?? 0);
            $subtotalRuangan += $harga * ($item->jumlah ?? 1);
        }

        $subtotal = $subtotalProduk + $subtotalRuangan;
        $nominalPajak = (float)$pengajuan->nominal_pajak;
        $totalBayar = $pengajuan->pembayaran ? (float)$pengajuan->pembayaran->jumlah_bayar : ($subtotal + $nominalPajak);

        // Menentukan alur pembayaran: Pre-Order -> Payment Gateway, Ready Stock -> Rekening Kampus
        $isPreOrder = ($pengajuan->tipe_pemesanan === 'pre_order');
        $kategoriWajib = $isPreOrder ? 'payment_gateway' : 'rekening_kampus';

        // Ambil channel pembayaran yang valid untuk tipe pesanan ini
        $metodeTersedia = MetodePembayaran::where('kategori', $kategoriWajib)
            ->whereIn('status', ['aktif', 'Aktif'])
            ->get();

        $instruksi = $isPreOrder
            ? 'Pesanan ini mengandung produk Pre-Order (PO). Silakan selesaikan transaksi secara otomatis melalui Payment Gateway terintegrasi.'
            : 'Pesanan ini merupakan produk Ready Stock / Fasilitas. Silakan melakukan transfer ke Rekening Resmi Kampus / VA Politeknik Negeri Jakarta.';

        return response()->json([
            'success' => true,
            'message' => 'Invoice tagihan berhasil dimuat.',
            'data'    => [
                'id_pengajuan'        => $pengajuan->id_pengajuan,
                'nomor_invoice'       => 'INV-' . str_pad($pengajuan->id_pengajuan, 6, '0', STR_PAD_LEFT),
                'tanggal_pengajuan'   => $pengajuan->tanggal_pengajuan,
                'jenis_pengajuan'     => $pengajuan->jenis_pengajuan,
                'tipe_pemesanan'      => $pengajuan->tipe_pemesanan, // 'ready' atau 'pre_order'
                'alur_pembayaran'     => [
                    'kategori'          => $kategoriWajib,
                    'instruksi'         => $instruksi,
                    'metode_tersedia'   => $metodeTersedia,
                    'gateway_snap_token'=> $pengajuan->pembayaran->payment_gateway_token ?? null,
                    'gateway_redirect_url'=> $pengajuan->pembayaran->payment_gateway_url ?? null,
                ],
                'status_pengajuan'    => $pengajuan->status_pengajuan,
                'customer'            => $pengajuan->user,
                'rincian_item'        => [
                    'produk'  => $pengajuan->detailProduks,
                    'ruangan' => $pengajuan->detailRuangans,
                    'jasa'    => $pengajuan->detailJasas,
                ],
                'subtotal'            => $subtotal,
                'pajak'               => [
                    'nama_pajak'       => $pengajuan->pajak->nama_pajak ?? 'PPN',
                    'persentase_pajak' => (float)$pengajuan->persentase_pajak,
                    'nominal_pajak'    => $nominalPajak,
                ],
                'total_bayar'         => $totalBayar,
                'pembayaran'          => $pengajuan->pembayaran,
            ],
        ]);
    }

    /**
     * UC-06: Customer Konfirmasi Pembayaran
     * - Jika PO (Payment Gateway): otomatis lunas saat simulasi/callback gateway sukses atau bukti transaksi online
     * - Jika Produk Ada (Rekening Kampus): upload bukti transfer resmi ke rekening kampus
     */
    public function konfirmasiPembayaran(Request $request)
    {
        $validated = $request->validate([
            'id_pengajuan'          => 'required|exists:pengajuan_layanan,id_pengajuan',
            'id_metode_pembayaran'  => 'required|exists:metode_pembayaran,id_metode_pembayaran',
            'tanggal_bayar'         => 'required|date',
            'bukti_pembayaran'      => 'nullable', // Boleh null jika payment gateway callback
            'gateway_reference_id'  => 'nullable|string',
        ]);

        $user = $request->user();
        $pengajuan = PengajuanLayanan::with('pembayaran')->find($validated['id_pengajuan']);

        if (!$pengajuan) {
            return response()->json([
                'success' => false,
                'message' => 'Data pengajuan tidak ditemukan.',
            ], 404);
        }

        if ($pengajuan->id_user !== $user->id_user) {
            return response()->json([
                'success' => false,
                'message' => 'Akses ditolak. Pengajuan ini bukan milik Anda.',
            ], 403);
        }

        $metode = MetodePembayaran::find($validated['id_metode_pembayaran']);
        $isGateway = ($metode && $metode->kategori === 'payment_gateway') || ($pengajuan->tipe_pemesanan === 'pre_order');

        // Jika alur Rekening Kampus, bukti pembayaran wajib disertakan
        if (!$isGateway && empty($validated['bukti_pembayaran']) && !$request->hasFile('bukti_pembayaran')) {
            return response()->json([
                'success' => false,
                'message' => 'Untuk pembayaran via transfer rekening kampus, bukti pembayaran wajib diunggah.',
            ], 422);
        }

        $buktiPath = null;
        if ($request->hasFile('bukti_pembayaran')) {
            $request->validate([
                'bukti_pembayaran' => 'file|mimes:jpeg,png,jpg,webp,pdf|max:5120',
            ]);
            $file = $request->file('bukti_pembayaran');
            $cleanName = Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME));
            $filename = time() . '_' . $cleanName . '.' . $file->getClientOriginalExtension();
            $path = $file->storeAs('media/bukti_bayar', $filename, 'public');
            $buktiPath = Storage::url($path);
        } else {
            $buktiPath = $validated['bukti_pembayaran'] ?? ($isGateway ? 'PAYMENT-GATEWAY-AUTO-SETTLED' : null);
        }

        DB::transaction(function () use ($pengajuan, $validated, $buktiPath, $isGateway) {
            $pembayaran = Pembayaran::firstOrNew(['id_pengajuan' => $pengajuan->id_pengajuan]);
            $pembayaran->id_metode_pembayaran = $validated['id_metode_pembayaran'];
            $pembayaran->tipe_alur            = $isGateway ? 'payment_gateway' : 'rekening_kampus';
            $pembayaran->tanggal_bayar        = $validated['tanggal_bayar'];
            $pembayaran->bukti_pembayaran     = $buktiPath;

            // Jika alur payment gateway, transaksi otomatis tervalidasi lunas
            if ($isGateway) {
                $pembayaran->status_verifikasi = 'Lunas';
                $pembayaran->tanggal_veifikasi = now()->toDateString();
                $pengajuan->update([
                    'status_pengajuan' => 'Diproses',
                ]);
            } else {
                // Jalur rekening kampus: menunggu verifikasi manual admin RTPU
                $pembayaran->status_verifikasi = 'Menunggu Verifikasi';
                $pengajuan->update([
                    'status_pengajuan' => 'Menunggu Verifikasi Pembayaran',
                ]);
            }

            $pembayaran->save();
        });

        $message = $isGateway
            ? 'Pembayaran via Payment Gateway berhasil diselesaikan dan otomatis terkonfirmasi Lunas.'
            : 'Bukti transfer ke rekening kampus berhasil dikirim. Menunggu verifikasi dari Admin RTPU.';

        return response()->json([
            'success' => true,
            'message' => $message,
            'data'    => $pengajuan->fresh(['pembayaran.metodePembayaran']),
        ]);
    }

    /**
     * UC-17: Admin RTPU Melihat Daftar Transaksi Pembayaran
     */
    public function indexAdmin(Request $request)
    {
        $query = Pembayaran::with([
            'pengajuanLayanan.user:id_user,nama_user,email,no_telp',
            'metodePembayaran:id_metode_pembayaran,nama_metode,kategori',
        ]);

        if ($request->filled('status')) {
            $query->where('status_verifikasi', $request->query('status'));
        }

        if ($request->filled('tipe_alur')) {
            $query->where('tipe_alur', $request->query('tipe_alur'));
        }

        if ($request->filled('id_metode_pembayaran')) {
            $query->where('id_metode_pembayaran', $request->query('id_metode_pembayaran'));
        }

        if ($request->filled('search')) {
            $search = $request->query('search');
            $query->where(function ($q) use ($search) {
                $q->where('id_pengajuan', 'like', "%{$search}%")
                  ->orWhereHas('pengajuanLayanan.user', function ($uq) use ($search) {
                      $uq->where('nama_user', 'like', "%{$search}%")
                         ->orWhere('email', 'like', "%{$search}%");
                  });
            });
        }

        $perPage = (int)$request->query('per_page', 10);
        $data = $query->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json([
            'success' => true,
            'message' => 'Daftar transaksi pembayaran berhasil diambil.',
            'data'    => $data,
        ]);
    }

    /**
     * UC-17: Admin RTPU Memverifikasi Bukti Transfer Rekening Kampus (Validasi Lunas / Ditolak)
     */
    public function verifikasi(Request $request, $id)
    {
        $pembayaran = Pembayaran::with('pengajuanLayanan')->find($id);

        if (!$pembayaran) {
            return response()->json([
                'success' => false,
                'message' => 'Data pembayaran tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'status_verifikasi' => 'required|in:Lunas,Ditolak,Revisi',
            'catatan'           => 'nullable|string',
        ]);

        DB::transaction(function () use ($pembayaran, $validated) {
            $pembayaran->update([
                'status_verifikasi'  => $validated['status_verifikasi'],
                'tanggal_veifikasi'  => now()->toDateString(), // typo di schema migration
            ]);

            // Sinkronkan status pengajuan layanan
            if ($pembayaran->pengajuanLayanan) {
                if ($validated['status_verifikasi'] === 'Lunas') {
                    $pembayaran->pengajuanLayanan->update([
                        'status_pengajuan' => 'Diproses',
                    ]);
                } elseif ($validated['status_verifikasi'] === 'Ditolak') {
                    $pembayaran->pengajuanLayanan->update([
                        'status_pengajuan' => 'Pembayaran Ditolak',
                        'catatan_verifikasi' => $validated['catatan'] ?? null,
                    ]);
                }
            }
        });

        return response()->json([
            'success' => true,
            'message' => "Pembayaran berhasil diverifikasi dengan status '{$validated['status_verifikasi']}'.",
            'data'    => $pembayaran->load(['pengajuanLayanan.user', 'metodePembayaran']),
        ]);
    }
}
