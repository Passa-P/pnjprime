<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MetodePembayaran;
use App\Models\MetodePengiriman;
use App\Models\Pembayaran;
use App\Models\PengajuanLayanan;
use App\Services\MailNotificationService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class PembayaranController extends Controller
{
    public function getMetodePembayaran(Request $request)
    {
        $query = MetodePembayaran::whereIn('status', ['aktif', 'Aktif']);

        if ($request->filled('kategori')) {
            $query->where('kategori', $request->query('kategori'));
        } elseif ($request->filled('tipe_pemesanan')) {
            $kategori = ($request->query('tipe_pemesanan') === 'pre_order') 
                ? 'rekening_kampus' 
                : 'payment_gateway';
            $query->where('kategori', $kategori);
        }

        $metode = $query->orderBy('kategori')->orderBy('id_metode_pembayaran')->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar metode pembayaran berhasil diambil.',
            'data'    => $metode,
        ]);
    }

    public function getInvoice(Request $request, $id_pengajuan)
    {
        $pengajuan = PengajuanLayanan::with([
            'user:id_user,nama_user,email,no_telp,alamat',
            'pajak:id_pajak,nama_pajak,persentase_pajak',
            'detailProduks.produk',
            'detailProduks.metodePengiriman',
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

        $subtotalProduk = 0;
        foreach ($pengajuan->detailProduks as $item) {
            $subtotalProduk += (float)$item->harga_saat_pesan * $item->jumlah;
        }

        $subtotalRuangan = 0;
        foreach ($pengajuan->detailRuangans as $item) {
            $harga = (float)($item->ruangan->harga_sewa ?? 0);
            $days  = max(1, \Carbon\Carbon::parse($item->tanggal_mulai)
                ->diffInDays(\Carbon\Carbon::parse($item->tanggal_selesai)) + 1);
            $sewa  = $harga * $days * ($item->jumlah ?? 1);

            // dipakai frontend untuk menampilkan durasi dan nilai sewa per baris
            $item->setAttribute('jumlah_hari', $days);
            $item->setAttribute('subtotal_sewa', $sewa);

            $subtotalRuangan += $sewa;
        }

        $nominalPajak = (float)$pengajuan->nominal_pajak;

        // Sumber kebenaran: jumlah_bayar yang disimpan saat checkout.
        // Fallback hitung ulang hanya kalau pembayaran belum ada.
        if ($pengajuan->pembayaran) {
            $totalBayar = (float)$pengajuan->pembayaran->jumlah_bayar;
            // Subtotal = total dikurangi komponen yang ditampilkan di baris terpisah
            // (ongkir, biaya tambahan, pajak). Komponen itu tetap ada di invoice.
            $biayaTambahanTotal = collect($pengajuan->biaya_tambahan ?? [])
                ->sum(fn ($b) => (($b['tipe'] ?? 'tambah') === 'potong' ? -1 : 1) * (float) ($b['nominal'] ?? 0));
            $subtotal   = $totalBayar - $nominalPajak - (float)$pengajuan->biaya_pengiriman - $biayaTambahanTotal;
        } else {
            $subtotal   = $subtotalProduk + $subtotalRuangan;
            $totalBayar = $subtotal + $nominalPajak;
        }

        $isPreOrder   = ($pengajuan->tipe_pemesanan === 'pre_order');
        $adaRuangan   = $pengajuan->detailRuangans->isNotEmpty();
        $adaJasa      = $pengajuan->detailJasas->isNotEmpty();

        // Gateway hanya untuk pesanan produk Ready Stock murni.
        // Pre-Order, ruangan, jasa, dan campuran bayar lewat rekening kampus.
        $pakaiRekening = $isPreOrder || $adaRuangan || $adaJasa;
        $kategoriWajib = $pakaiRekening ? 'rekening_kampus' : 'payment_gateway';

        $metodeTersedia = MetodePembayaran::where('kategori', $kategoriWajib)
            ->whereIn('status', ['aktif', 'Aktif'])
            ->get();

        if ($isPreOrder) {
            $instruksi = 'Pesanan ini mengandung produk Pre-Order (PO). Silakan transfer ke Rekening Resmi Kampus dan unggah bukti pembayaran.';
        } elseif ($pakaiRekening) {
            $instruksi = 'Silakan transfer ke Rekening Resmi Kampus dan unggah bukti pembayaran.';
        } else {
            $instruksi = 'Silakan selesaikan pembayaran melalui Payment Gateway (Virtual Account).';
        }

        return response()->json([
            'success' => true,
            'message' => 'Invoice tagihan berhasil dimuat.',
            'data'    => [
                'id_pengajuan'        => $pengajuan->id_pengajuan,
                'nomor_invoice'       => 'INV-' . str_pad($pengajuan->id_pengajuan, 6, '0', STR_PAD_LEFT),
                'tanggal_pengajuan'   => $pengajuan->tanggal_pengajuan,
                'jenis_pengajuan'     => $pengajuan->jenis_pengajuan,
                'tipe_pemesanan'      => $pengajuan->tipe_pemesanan,
                'nomor_booking'       => $pengajuan->nomor_booking,
                'biaya_pengiriman'    => (float) $pengajuan->biaya_pengiriman,
                'biaya_tambahan'      => $pengajuan->biaya_tambahan ?? [],
                'invoice_dikirim'     => (bool) $pengajuan->invoice_dikirim_at,
                'kontrak'             => $pengajuan->file_kontrak ? ['nama' => $pengajuan->nama_file_kontrak] : null,
                'pengiriman'          => [
                    'alamat'    => $pengajuan->alamat_pengiriman,
                    'kode_pos'  => $pengajuan->kode_pos,
                    'kecamatan' => $pengajuan->nama_kecamatan,
                    'kota'      => $pengajuan->nama_kota,
                    'provinsi'  => $pengajuan->nama_provinsi,
                    'metode' => $pengajuan->detailProduks
                        ->pluck('metodePengiriman.nama_kurir')
                        ->filter()
                        ->unique()
                        ->implode(', ') ?: null,
                ],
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
                'va_number'           => $pengajuan->pembayaran->va_number ?? null, // 👈 TAMBAHIN INI
            ],
        ]);
    }

    public function konfirmasiPembayaran(Request $request)
    {
        $validated = $request->validate([
            'id_pengajuan'          => 'required|exists:pengajuan_layanan,id_pengajuan',
            'id_metode_pembayaran'  => 'required|exists:metode_pembayaran,id_metode_pembayaran',
            'tanggal_bayar'         => 'required|date',
            'bukti_pembayaran'      => 'nullable', 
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

        // Booking ruangan, produk sewa, dan custom: bayar hanya setelah admin meng-acc
        $accDulu = $pengajuan->detailRuangans()->exists()
            || $pengajuan->detailProduks()->whereHas('produk', fn ($q) => $q
                ->where('tipe_transaksi', 'sewa')
                ->orWhere('status_ketersediaan', 'ilike', '%custom%'))->exists();

        if ($accDulu && !in_array($pengajuan->status_pengajuan, ['Disetujui', 'Pembayaran Ditolak'], true)) {
            return response()->json([
                'success' => false,
                'message' => 'Pembayaran hanya dapat dilakukan setelah pesanan disetujui admin.',
            ], 422);
        }

        $metode = MetodePembayaran::find($validated['id_metode_pembayaran']);
        $isGateway = $metode && $metode->kategori === 'payment_gateway';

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

            if ($isGateway) {
                $pembayaran->status_verifikasi = 'Lunas';
                $pembayaran->tanggal_veifikasi = now()->toDateString();
                // Purchase bayar-dulu tetap "Menunggu Verifikasi" supaya admin masih meng-acc.
                // Pesanan acc-dulu (sudah Disetujui) lanjut ke Diproses.
                if ($pengajuan->status_pengajuan === 'Disetujui') {
                    $pengajuan->update(['status_pengajuan' => 'Diproses']);
                }
            } else {
                $pembayaran->status_verifikasi = 'Menunggu Verifikasi';
                $pengajuan->update([
                    'status_pengajuan' => 'Menunggu Verifikasi Pembayaran',
                ]);
            }

            $pembayaran->save();
        });

        // Kirim email notifikasi pembayaran ke Gmail (Admin & Pemohon)
        if ($pengajuan->pembayaran) {
            MailNotificationService::kirimNotifikasiPembayaran($pengajuan->pembayaran);
        }

        $message = $isGateway
            ? 'Pembayaran via Payment Gateway berhasil diselesaikan dan otomatis terkonfirmasi Lunas.'
            : 'Bukti transfer ke rekening kampus berhasil dikirim. Menunggu verifikasi dari Admin RTPU.';

        return response()->json([
            'success' => true,
            'message' => $message,
            'data'    => $pengajuan->fresh(['pembayaran.metodePembayaran']),
        ]);
    }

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

    public function verifikasi(Request $request, $id)
    {
        $pembayaran = Pembayaran::with('pengajuanLayanan')->find($id);

        if (!$pembayaran) {
            return response()->json([
                'success' => false,
                'message' => 'Data pembayaran tidak ditemukan.',
            ], 404);
        }

        if ($pembayaran->status_verifikasi !== 'Menunggu Verifikasi') {
            return response()->json([
                'success' => false,
                'message' => 'Hanya pembayaran yang menunggu verifikasi yang dapat diproses.',
            ], 422);
        }

        $validated = $request->validate([
            'status_verifikasi' => 'required|in:Lunas,Ditolak,Revisi',
            'catatan'           => 'nullable|string',
        ]);

        DB::transaction(function () use ($pembayaran, $validated) {
            $pembayaran->update([
                'status_verifikasi'  => $validated['status_verifikasi'],
                'tanggal_veifikasi'  => now()->toDateString(),
            ]);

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

        // Kirim email notifikasi perubahan status pembayaran ke Pemohon
        MailNotificationService::kirimNotifikasiPembayaran($pembayaran, true);

        return response()->json([
            'success' => true,
            'message' => "Pembayaran berhasil diverifikasi dengan status '{$validated['status_verifikasi']}'.",
            'data'    => $pembayaran->load(['pengajuanLayanan.user', 'metodePembayaran']),
        ]);
    }

    public function createMidtransVa(Request $request)
    {
        $request->validate([
            'order_id' => 'required|string',
            'gross_amount' => 'required|numeric',
            'bank' => 'required|string',
        ]);

        // 👈 BARU: order_id berformat "{id_pengajuan}-{suffix}" -> ambil id_pengajuan
        $idPengajuan = (int) explode('-', $request->order_id)[0];

        $pengajuan = PengajuanLayanan::find($idPengajuan);
        if (!$pengajuan || $pengajuan->id_user !== $request->user()->id_user) {
            return response()->json([
                'success' => false,
                'message' => 'Data pengajuan tidak ditemukan.',
            ], 404);
        }

        $pembayaran = Pembayaran::where('id_pengajuan', $idPengajuan)->first();

        // 👈 BARU: VA sudah pernah dibuat untuk pesanan ini -> pakai yang sama, jangan buat baru
        if ($pembayaran && $pembayaran->va_number) {
            return response()->json([
                'success' => true,
                'message' => 'Nomor VA sudah tersedia.',
                'data' => [
                    'status_code' => '201',
                    'order_id'    => $request->order_id,
                    'va_numbers'  => [
                        ['bank' => $request->bank, 'va_number' => $pembayaran->va_number],
                    ],
                ],
            ]);
        }

        $serverKey = env('MIDTRANS_SERVER_KEY');
        $isProduction = env('MIDTRANS_IS_PRODUCTION', false);
        $baseUrl = $isProduction 
            ? 'https://api.midtrans.com/v2/charge' 
            : 'https://api.sandbox.midtrans.com/v2/charge';

        $payload = [
            'payment_type' => 'bank_transfer',
            'transaction_details' => [
                'order_id' => $request->order_id,
                'gross_amount' => $request->gross_amount,
            ],
            'bank_transfer' => [
                'bank' => $request->bank,
            ],
        ];

        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $baseUrl);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Content-Type: application/json',
            'Accept: application/json',
            'Authorization: Basic ' . base64_encode($serverKey . ':'),
        ]);

        curl_setopt($ch, CURLOPT_SSL_OPTIONS, CURLSSLOPT_NATIVE_CA);

        $response = curl_exec($ch);
        $curlError = curl_error($ch); 
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        $result = json_decode($response, true);

        // 👈 DIUBAH: Midtrans kadang membalas HTTP 200 tapi status_code di body-nya error
        //            (mis. 406 duplicate order id), jadi cek juga isi body dan nomor VA-nya
        $statusCode = (string) ($result['status_code'] ?? '');
        $vaNumber = $result['va_numbers'][0]['va_number']
            ?? $result['permata_va_number']
            ?? null;

        if (!in_array($httpCode, [200, 201]) || !in_array($statusCode, ['200', '201']) || !$vaNumber) {
            \Log::error('Midtrans create VA gagal', [
                'order_id'  => $request->order_id,
                'http_code' => $httpCode,
                'response'  => $result,
            ]);

            return response()->json([
                'success' => false,
                'message' => $result['status_message'] ?? 'Gagal membuat transaksi Midtrans',
                'http_code' => $httpCode,       
                'curl_error' => $curlError,     
                'midtrans_response' => $result, 
                'raw_response' => $response     
            ], 500);
        }

        // 👇 SIMPEN NOMOR VA KE DATABASE (sekarang berhasil karena va_number sudah ada di $fillable)
        if ($pembayaran) {
            $pembayaran->update([
                'va_number' => $vaNumber,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Transaksi Midtrans berhasil dibuat',
            'data' => $result
        ]);
    }

    public function midtransCallback(Request $request)
    {
        // 👇 BYPASS SIGNATURE BUAT DEMO
        $orderId = $request->order_id;
        $transactionStatus = $request->transaction_status;

        \Log::info('Midtrans Callback:', ['order_id' => $orderId, 'status' => $transactionStatus]);

        // 👈 PARSING ORDER ID: "32-1234" -> ambil "32" (id_pengajuan)
        $idPengajuan = explode('-', $orderId)[0];

        if ($transactionStatus == 'settlement' || $transactionStatus == 'capture') {
            $pembayaran = Pembayaran::where('id_pengajuan', $idPengajuan)->first();
            
            if ($pembayaran) {
                $pembayaran->update([
                    'status_verifikasi' => 'Lunas',
                    'tanggal_bayar'     => now()->toDateString(),
                    'tanggal_veifikasi' => now()->toDateString(),
                    'bukti_pembayaran'  => 'PAYMENT-GATEWAY-MIDTRANS',
                ]);
                
                // Purchase bayar-dulu tetap "Menunggu Verifikasi" supaya admin masih meng-acc.
                // Pesanan acc-dulu (sudah Disetujui) lanjut ke Diproses.
                if ($pembayaran->pengajuanLayanan
                    && $pembayaran->pengajuanLayanan->status_pengajuan === 'Disetujui') {
                    $pembayaran->pengajuanLayanan->update([
                        'status_pengajuan' => 'Diproses',
                    ]);
                }
                \Log::info('Pembayaran ID ' . $idPengajuan . ' berhasil diupdate jadi Lunas.');
                MailNotificationService::kirimNotifikasiPembayaran($pembayaran, true);
            } else {
                \Log::error('Pembayaran ID ' . $idPengajuan . ' gak ditemukan.');
                return response()->json(['message' => 'Data pembayaran tidak ditemukan'], 404);
            }
        }

        return response()->json(['message' => 'Callback received']);
    }

    public function checkStatus($id_pengajuan)
    {
        $id = (int) $id_pengajuan; 

        $pembayaran = Pembayaran::where('id_pengajuan', $id)->first();
        
        if (!$pembayaran) {
            return response()->json([
                'success' => false, 
                'message' => 'Pembayaran tidak ditemukan'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'status_verifikasi' => $pembayaran->status_verifikasi
        ]);
    }
}