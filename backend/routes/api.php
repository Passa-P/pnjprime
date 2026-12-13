<?php

use App\Http\Controllers\Api\ActivityLogController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\JasaController;
use App\Http\Controllers\Api\JenisJasaController;
use App\Http\Controllers\Api\MasterDataController;
use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\Api\PembayaranController;
use App\Http\Controllers\Api\PemesananController;
use App\Http\Controllers\Api\PengajuanLayananController;
use App\Http\Controllers\Api\ProdukController;
use App\Http\Controllers\Api\ProdukUnggulanController;
use App\Http\Controllers\Api\RolePermissionController;
use App\Http\Controllers\Api\RuanganController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\KatalogController;
use App\Http\Controllers\Api\WilayahController;
use App\Http\Controllers\Api\UlasanController;
use Illuminate\Support\Facades\Route;
use App\Models\MetodePengiriman;
use App\Models\MetodePembayaran;
use App\Models\User;
use App\Models\Produk;


// =========================================================================
// MASTER DATA
// =========================================================================
Route::get('/master/addons', function () {
    $addons = [
        ['id' => 'proyektor', 'name' => 'Proyektor & Layar', 'category' => 'Proyektor & Layar', 'stockAvailable' => 16, 'stockTotal' => 16, 'price' => 100000, 'formattedPrice' => 'Rp 100.000'],
        ['id' => 'audio', 'name' => 'Sistem Audio (Mic & Speaker)', 'category' => 'Sistem Audio (Mic & Speaker)', 'stockAvailable' => 26, 'stockTotal' => 26, 'price' => 150000, 'formattedPrice' => 'Rp 150.000'],
        ['id' => 'whiteboard', 'name' => 'Whiteboard dan Flipchart', 'category' => 'Whiteboard dan Flipchart', 'stockAvailable' => 4, 'stockTotal' => 4, 'price' => 50000, 'formattedPrice' => 'Rp 50.000'],
        ['id' => 'catering', 'name' => 'Makan Siang & Malam', 'category' => 'Makan Siang & Malam', 'stockAvailable' => 268, 'stockTotal' => 268, 'price' => 35000, 'formattedPrice' => 'Rp 35.000'],
        ['id' => 'snack', 'name' => 'Snack & Coffee Break', 'category' => 'Snack & Coffee Break', 'stockAvailable' => 386, 'stockTotal' => 386, 'price' => 25000, 'formattedPrice' => 'Rp 25.000'],
        ['id' => 'technician', 'name' => 'Tim Teknis', 'category' => 'Teknisi, Kebersihan, Keamanan', 'stockAvailable' => 36, 'stockTotal' => 36, 'price' => 200000, 'formattedPrice' => 'Rp 200.000'],
    ];

    return response()->json(['success' => true, 'data' => $addons]);
});

Route::middleware(['auth:sanctum', 'role:Admin RTPU,Super Admin,Pimpinan RTPU'])
    ->get('/pajak-aktif', function () {
        return response()->json([
            'success' => true,
            'data'    => \App\Models\Pajak::where('status_aktif', 'Aktif')
                ->orderBy('nama_pajak')
                ->get(['id_pajak', 'nama_pajak', 'persentase_pajak']),
        ]);
    });

Route::get('/metode-pengiriman', function () {
    return response()->json([
        'success' => true,
        'data' => MetodePengiriman::where('status_aktif', true)->get()
    ]);
});

Route::get('/wilayah', [WilayahController::class, 'index']);

Route::get('/master/jurusan', function () {
    $jurusan = \App\Models\MasterData::where('group_id', 'jurusan-unit')
        ->where('status', 'active')
        ->orderBy('sort_order')
        ->pluck('name');
    if ($jurusan->isEmpty()) {
        $jurusan = User::whereNotNull('jurusan')
            ->distinct()
            ->pluck('jurusan')
            ->filter()
            ->values();
    }
    return response()->json(['success' => true, 'data' => $jurusan]);
});

Route::get('/master/jenis-produk', function () {
    $jenis = \App\Models\MasterData::where('group_id', 'jenis-produk')
        ->where('status', 'active')
        ->orderBy('sort_order')
        ->pluck('name');
    if ($jenis->isEmpty()) {
        $jenis = Produk::whereNotNull('jenis_produk')
            ->distinct()
            ->pluck('jenis_produk')
            ->filter()
            ->values();
    }
    return response()->json(['success' => true, 'data' => $jenis]);
});

Route::get('/master/status-produk', function () {
    $status = \App\Models\MasterData::where('group_id', 'status-produk')
        ->where('status', 'active')
        ->orderBy('sort_order')
        ->pluck('name');

    return response()->json(['success' => true, 'data' => $status]);
});

Route::get('/master/gedung-lokasi', function () {
    $data = \App\Models\MasterData::where('group_id', 'gedung-lokasi')
        ->where('status', 'active')
        ->orderBy('sort_order')
        ->pluck('name');

    return response()->json(['success' => true, 'data' => $data]);
});

Route::get('/master/jenis-tipe-ruangan', function () {
    $data = \App\Models\MasterData::where('group_id', 'jenis-tipe-ruangan')
        ->where('status', 'active')
        ->orderBy('sort_order')
        ->pluck('name');

    return response()->json(['success' => true, 'data' => $data]);
});

// =========================================================================
// AUTHENTICATION (UC-01 & UC-02 + Multi-Seller Pengelola)
// =========================================================================
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/register-pengelola', [AuthController::class, 'registerPengelola']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::put('/profil', [AuthController::class, 'updateProfil']);
        Route::post('/avatar', [AuthController::class, 'updateAvatar']);
        Route::put('/password', [AuthController::class, 'updatePassword']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// =========================================================================
// TAHAP 1: MODUL KATALOG LAYANAN & FASILITAS (UC-13, UC-14, UC-15)
// =========================================================================
Route::get('/jenis-jasa', [JenisJasaController::class, 'index']);
Route::apiResource('jasa', JasaController::class)->only(['index', 'show']);
Route::apiResource('ruangan', RuanganController::class)->only(['index', 'show']);
Route::apiResource('produk', ProdukController::class)->only(['index', 'show']);

Route::prefix('katalog')->group(function () {
    Route::get('/ringkasan', [KatalogController::class, 'ringkasan']);
    Route::get('/produk/{id}', [KatalogController::class, 'produkDetail'])->whereNumber('id');
    Route::get('/ruangan/{id}', [KatalogController::class, 'ruanganDetail'])->whereNumber('id');
    Route::get('/jasa/{id}', [KatalogController::class, 'jasaDetail'])->whereNumber('id');
    Route::get('/produk', [KatalogController::class, 'produk']);
    Route::get('/ruangan', [KatalogController::class, 'ruangan']);
    Route::get('/jasa', [KatalogController::class, 'jasa']);
    Route::get('/jenis/{tipe}', [KatalogController::class, 'jenis'])
        ->whereIn('tipe', ['produk', 'ruangan', 'jasa']);
});

Route::middleware(['auth:sanctum', 'role:Admin RTPU,Admin Pengelola,Admin P3M,Super Admin'])->group(function () {
    Route::apiResource('jasa', JasaController::class)->only(['store', 'update', 'destroy']);
    Route::post('/jasa/{id}', [JasaController::class, 'update']);

    Route::apiResource('ruangan', RuanganController::class)->only(['store', 'update', 'destroy']);
    Route::post('/ruangan/{id}', [RuanganController::class, 'update']);

    Route::apiResource('produk', ProdukController::class)->only(['store', 'update', 'destroy']);
    Route::post('/produk/{id}', [ProdukController::class, 'update']);
});

Route::middleware(['auth:sanctum', 'role:Pimpinan RTPU,Direktur,Super Admin'])->prefix('pimpinan')->group(function () {
    Route::get('/jasa', [JasaController::class, 'indexPimpinan']);
    Route::patch('/jasa/{id}/verifikasi', [JasaController::class, 'verifikasi']);

    Route::get('/ruangan', [RuanganController::class, 'indexPimpinan']);
    Route::patch('/ruangan/{id}/verifikasi', [RuanganController::class, 'verifikasi']);

    Route::get('/produk', [ProdukController::class, 'indexPimpinan']);
    Route::patch('/produk/{id}/verifikasi', [ProdukController::class, 'verifikasi']);
});

Route::middleware('auth:sanctum')->get('/katalog/terjual', [KatalogController::class, 'terjual']);

// =========================================================================
// TAHAP 2: MODUL PENGAJUAN LAYANAN
// =========================================================================
Route::middleware('auth:sanctum')->prefix('pengajuan-layanan')->group(function () {
    Route::post('/', [PengajuanLayananController::class, 'store']);
    Route::get('/my', [PengajuanLayananController::class, 'myPengajuan']);
    Route::get('/{id}', [PengajuanLayananController::class, 'show']);
    Route::post('/{id}/bukti-pembayaran', [PengajuanLayananController::class, 'uploadBukti']);
    Route::get('/{id}/kontrak', [PengajuanLayananController::class, 'unduhKontrak']);
    Route::post('/{id}/setujui-kontrak', [PengajuanLayananController::class, 'setujuiKontrak']);
    Route::get('/{id}/dokumen', [PengajuanLayananController::class, 'daftarDokumen']);
    Route::get('/{id}/dokumen/{jenis}', [PengajuanLayananController::class, 'unduhDokumen']);
    Route::patch('/{id}/batal', [PengajuanLayananController::class, 'batal']);
    Route::patch('/{id}/selesai', [PengajuanLayananController::class, 'selesai']);
    Route::post('/{id}/ulasan', [UlasanController::class, 'store'])->whereNumber('id');
    Route::get('/{id}/ulasan', [UlasanController::class, 'show'])->whereNumber('id');
});

Route::middleware('auth:sanctum')->prefix('pemesan')->group(function () {
    Route::get('/profil', [PemesananController::class, 'profil']);
    Route::post('/dokumen', [PemesananController::class, 'simpanDokumen']);
    Route::get('/dokumen/{jenis}', [PemesananController::class, 'lihatDokumen'])
        ->whereIn('jenis', ['ktp', 'npwp', 'npwp_perusahaan', 'ktm']);
});

Route::middleware(['auth:sanctum', 'role:Admin RTPU,Super Admin,Pimpinan RTPU,Direktur'])->prefix('admin/pengajuan-layanan')->group(function () {
    Route::get('/', [PengajuanLayananController::class, 'indexAdmin']);
    Route::patch('/{id}/verifikasi', [PengajuanLayananController::class, 'verifikasi'])->middleware('role:Admin RTPU,Super Admin');
    Route::post('/{id}/kirim-invoice', [PengajuanLayananController::class, 'kirimInvoice'])->middleware('role:Admin RTPU,Super Admin');
    Route::get('/ringkasan', [PengajuanLayananController::class, 'ringkasanMonitoring']);
});

// =========================================================================
// TAHAP 3: MODUL PEMBAYARAN (Manual & Midtrans)
// =========================================================================

// Route public untuk melihat metode (bisa difilter ?kategori=rekening_kampus / payment_gateway)
Route::get('/metode-pembayaran', [PembayaranController::class, 'getMetodePembayaran']);

// WEBHOOK MIDTRANS (Harus di luar auth:sanctum karena dipanggil server Midtrans)
Route::post('/midtrans/callback', [PembayaranController::class, 'midtransCallback']);

Route::middleware('auth:sanctum')->prefix('pembayaran')->group(function () {
    Route::get('/{id_pengajuan}', [PembayaranController::class, 'getInvoice']);
    Route::post('/konfirmasi', [PembayaranController::class, 'konfirmasiPembayaran']);

    // Route untuk minta nomor VA ke Midtrans (Wajib Login)
    Route::post('/midtrans/create-va', [PembayaranController::class, 'createMidtransVa']);
    Route::get('/status/{id_pengajuan}', [PembayaranController::class, 'checkStatus']);
});

Route::middleware(['auth:sanctum', 'role:Admin RTPU,Super Admin,Pimpinan RTPU,Direktur'])->prefix('admin/pembayaran')->group(function () {
    Route::get('/', [PembayaranController::class, 'indexAdmin']);
    Route::patch('/{id}/verifikasi', [PembayaranController::class, 'verifikasi'])->middleware('role:Admin RTPU,Super Admin');
});

// =========================================================================
// TAHAP 4: MODUL PRODUK UNGGULAN & RISET
// =========================================================================
Route::middleware('auth:sanctum')->group(function () {
    Route::middleware('role:Admin P3M,Admin Pengelola,Super Admin')->prefix('p3m')->group(function () {
        Route::get('/produk-unggulan', [ProdukUnggulanController::class, 'index']);
        Route::post('/produk-unggulan', [ProdukUnggulanController::class, 'store']);
        Route::get('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'show']);
        Route::put('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'update']);
        Route::post('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'update']);
        Route::delete('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'destroy']);
    });

    Route::middleware('role:Pimpinan RTPU,Direktur,Super Admin')->prefix('pimpinan')->group(function () {
        Route::get('/produk-unggulan', [ProdukUnggulanController::class, 'indexPimpinan']);
        Route::get('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'show']);
        Route::patch('/produk-unggulan/{id}/verifikasi', [ProdukUnggulanController::class, 'verifikasi']);
    });
});

// =========================================================================
// TAHAP 5-7: MANAJEMEN USER, DASHBOARD, MEDIA
// =========================================================================
Route::middleware(['auth:sanctum', 'role:Super Admin'])->prefix('admin')->group(function () {
    // Dashboard Super Admin
    Route::get('/dashboard', [DashboardController::class, 'superAdminDashboard']);

    Route::get('/roles', [UserController::class, 'getRoles']);
    Route::get('/users', [UserController::class, 'index'])->middleware('permission:USER_VIEW');
    Route::post('/users', [UserController::class, 'store'])->middleware('permission:USER_CREATE,tambah');
    Route::get('/users/{id}', [UserController::class, 'show'])->middleware('permission:USER_VIEW');
    Route::get('/users/{id}/dokumen/{jenis}', [UserController::class, 'lihatDokumen'])->middleware('permission:USER_VIEW');
    Route::put('/users/{id}', [UserController::class, 'update'])->middleware('permission:USER_EDIT,ubah');
    Route::patch('/users/{id}/toggle-status', [UserController::class, 'toggleStatus'])->middleware('permission:USER_EDIT,ubah');
    Route::delete('/users/{id}', [UserController::class, 'destroy'])->middleware('permission:USER_DELETE,hapus');

    // Manajemen Role & Konfigurasi Hak Akses
    Route::get('/roles-permissions', [RolePermissionController::class, 'index']);
    Route::post('/roles/permissions-matrix', [RolePermissionController::class, 'updatePermissionsMatrix']);
    Route::post('/roles', [RolePermissionController::class, 'storeRole']);
    Route::put('/roles/{id}', [RolePermissionController::class, 'updateRole']);
    Route::delete('/roles/{id}', [RolePermissionController::class, 'destroyRole']);

    // Manajemen Master Data (Super Admin)
    Route::get('/master-data', [MasterDataController::class, 'index']);
    Route::post('/master-data', [MasterDataController::class, 'store']);
    Route::put('/master-data/{id}', [MasterDataController::class, 'update']);
    Route::patch('/master-data/{id}/toggle-status', [MasterDataController::class, 'toggleStatus']);
    Route::delete('/master-data/{id}', [MasterDataController::class, 'destroy']);

    // Log Aktivitas Sistem (Super Admin)
    Route::get('/activity-logs', [ActivityLogController::class, 'index']);

    // Uji Coba Pengiriman Gmail SMTP
    Route::post('/test-email', function (\Illuminate\Http\Request $request) {
        $email = $request->input('email', config('mail.admin_address') ?: env('MAIL_FROM_ADDRESS'));
        if (!$email || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return response()->json(['success' => false, 'message' => 'Alamat email tujuan tidak valid.'], 422);
        }
        try {
            \Illuminate\Support\Facades\Mail::raw("Halo!\n\nIni adalah email uji coba dari sistem PNJ Prime.\nKoneksi Gmail SMTP berhasil terhubung dan siap digunakan.\n\nWaktu: " . now()->toDateTimeString(), function ($message) use ($email) {
                $message->to($email)->subject("[PNJ Prime] Uji Coba Koneksi Gmail SMTP Berhasil!");
            });
            return response()->json(['success' => true, 'message' => "Email percobaan berhasil dikirim ke {$email}"]);
        } catch (\Throwable $e) {
            return response()->json(['success' => false, 'message' => "Gagal mengirim email: " . $e->getMessage()], 500);
        }
    });
});

// Aktivitas terbaru untuk halaman profil (semua staff yang login)
Route::middleware(['auth:sanctum', 'role:Direktur,Pimpinan RTPU,Admin RTPU,Admin P3M,Admin Pengelola,Super Admin'])
    ->get('/profil/aktivitas', [ActivityLogController::class, 'profil']);
    
Route::middleware(['auth:sanctum', 'role:Direktur,Pimpinan RTPU,Admin RTPU,Admin P3M,Admin Pengelola,Super Admin'])->prefix('dashboard')->group(function () {
    Route::get('/summary', [DashboardController::class, 'summary']);
    Route::get('/laporan-layanan', [DashboardController::class, 'laporanLayanan']);
    Route::get('/recent-activities', [DashboardController::class, 'recentActivities']);
});

Route::middleware('auth:sanctum')->prefix('media')->group(function () {
    Route::get('/', [MediaController::class, 'index']);
    Route::post('/upload', [MediaController::class, 'upload']);
    Route::delete('/{id}', [MediaController::class, 'destroy'])->middleware('role:Admin RTPU,Super Admin');
});