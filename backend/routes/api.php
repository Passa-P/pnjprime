<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\JasaController;
use App\Http\Controllers\Api\JenisJasaController;
use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\Api\PembayaranController;
use App\Http\Controllers\Api\PengajuanLayananController;
use App\Http\Controllers\Api\ProdukController;
use App\Http\Controllers\Api\ProdukUnggulanController;
use App\Http\Controllers\Api\RuanganController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes - PNJ PRIME
|--------------------------------------------------------------------------
*/

// =========================================================================
// AUTHENTICATION (UC-01 & UC-02 + Multi-Seller Pengelola)
// =========================================================================
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/register-pengelola', [AuthController::class, 'registerPengelola']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// =========================================================================
// TAHAP 1: MODUL KATALOG LAYANAN & FASILITAS (UC-13, UC-14, UC-15)
// =========================================================================

// Master Jenis Jasa (Publik)
Route::get('/jenis-jasa', [JenisJasaController::class, 'index']);

// Katalog Publik & Detail (Customer / Tamu)
Route::get('/jasa', [JasaController::class, 'index']);
Route::get('/jasa/{id}', [JasaController::class, 'show']);

Route::get('/ruangan', [RuanganController::class, 'index']);
Route::get('/ruangan/{id}', [RuanganController::class, 'show']);

Route::get('/produk', [ProdukController::class, 'index']);
Route::get('/produk/{id}', [ProdukController::class, 'show']);

// Manajemen Komoditas (Admin RTPU, Admin Pengelola 7 Jurusan, Admin P3M, Super Admin)
Route::middleware(['auth:sanctum', 'role:Admin RTPU,Admin Pengelola,Admin P3M,Super Admin'])->group(function () {
    // CRUD Jasa (UC-13)
    Route::post('/jasa', [JasaController::class, 'store']);
    Route::put('/jasa/{id}', [JasaController::class, 'update']);
    Route::post('/jasa/{id}', [JasaController::class, 'update']); // multipart support
    Route::delete('/jasa/{id}', [JasaController::class, 'destroy']);

    // CRUD Ruangan (UC-14)
    Route::post('/ruangan', [RuanganController::class, 'store']);
    Route::put('/ruangan/{id}', [RuanganController::class, 'update']);
    Route::post('/ruangan/{id}', [RuanganController::class, 'update']); // multipart support
    Route::delete('/ruangan/{id}', [RuanganController::class, 'destroy']);

    // CRUD Produk (UC-15)
    Route::post('/produk', [ProdukController::class, 'store']);
    Route::put('/produk/{id}', [ProdukController::class, 'update']);
    Route::post('/produk/{id}', [ProdukController::class, 'update']); // multipart support
    Route::delete('/produk/{id}', [ProdukController::class, 'destroy']);
});

// Verifikasi Komoditas oleh Pimpinan RTPU (dan Direktur, Super Admin)
Route::middleware(['auth:sanctum', 'role:Pimpinan RTPU,Direktur,Super Admin'])->prefix('pimpinan')->group(function () {
    Route::get('/jasa', [JasaController::class, 'indexPimpinan']);
    Route::patch('/jasa/{id}/verifikasi', [JasaController::class, 'verifikasi']);

    Route::get('/ruangan', [RuanganController::class, 'indexPimpinan']);
    Route::patch('/ruangan/{id}/verifikasi', [RuanganController::class, 'verifikasi']);

    Route::get('/produk', [ProdukController::class, 'indexPimpinan']);
    Route::patch('/produk/{id}/verifikasi', [ProdukController::class, 'verifikasi']);
});


// =========================================================================
// TAHAP 2: MODUL PENGAJUAN LAYANAN (UC-03, UC-04, UC-05, UC-07, UC-08, UC-16)
// =========================================================================

// Pengajuan oleh Customer
Route::middleware('auth:sanctum')->prefix('pengajuan-layanan')->group(function () {
    Route::post('/', [PengajuanLayananController::class, 'store']); // UC-04, UC-05: Buat pengajuan baru
    Route::get('/my', [PengajuanLayananController::class, 'myPengajuan']); // UC-03: Riwayat milik sendiri
    Route::get('/{id}', [PengajuanLayananController::class, 'show']); // UC-08: Detail pengajuan
    Route::patch('/{id}/batal', [PengajuanLayananController::class, 'batal']); // Batalkan pengajuan draft
});

// Monitoring & Verifikasi Pengajuan oleh Admin RTPU (UC-16)
Route::middleware(['auth:sanctum', 'role:Admin RTPU,Super Admin,Pimpinan RTPU,Direktur'])->prefix('admin/pengajuan-layanan')->group(function () {
    Route::get('/', [PengajuanLayananController::class, 'indexAdmin']);
    Route::patch('/{id}/verifikasi', [PengajuanLayananController::class, 'verifikasi'])->middleware('role:Admin RTPU,Super Admin');
});


// =========================================================================
// TAHAP 3: MODUL PEMBAYARAN & VERIFIKASI (UC-06, UC-17)
// =========================================================================

// Master Channel Bayar Aktif (Publik)
Route::get('/metode-pembayaran', [PembayaranController::class, 'getMetodePembayaran']);

// Customer Invoice & Konfirmasi Bayar
Route::middleware('auth:sanctum')->prefix('pembayaran')->group(function () {
    Route::get('/{id_pengajuan}', [PembayaranController::class, 'getInvoice']); // UC-06: Rincian invoice & tagihan
    Route::post('/konfirmasi', [PembayaranController::class, 'konfirmasiPembayaran']); // UC-06: Upload bukti bayar
});

// Verifikasi Pembayaran Sah oleh Admin RTPU (UC-17)
Route::middleware(['auth:sanctum', 'role:Admin RTPU,Super Admin,Pimpinan RTPU,Direktur'])->prefix('admin/pembayaran')->group(function () {
    Route::get('/', [PembayaranController::class, 'indexAdmin']);
    Route::patch('/{id}/verifikasi', [PembayaranController::class, 'verifikasi'])->middleware('role:Admin RTPU,Super Admin');
});


// =========================================================================
// TAHAP 4: MODUL PRODUK UNGGULAN & RISET (Admin P3M & Admin Pengelola 7 Jurusan)
// =========================================================================
Route::middleware('auth:sanctum')->group(function () {
    Route::middleware('role:Admin P3M,Admin Pengelola,Super Admin')->prefix('p3m')->group(function () {
        Route::get('/produk-unggulan', [ProdukUnggulanController::class, 'index']);
        Route::post('/produk-unggulan', [ProdukUnggulanController::class, 'store']);
        Route::get('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'show']);
        Route::put('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'update']);
        Route::post('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'update']); // untuk multipart/form-data
        Route::delete('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'destroy']);
    });

    Route::middleware('role:Pimpinan RTPU,Direktur,Super Admin')->prefix('pimpinan')->group(function () {
        Route::get('/produk-unggulan', [ProdukUnggulanController::class, 'indexPimpinan']);
        Route::get('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'show']);
        Route::patch('/produk-unggulan/{id}/verifikasi', [ProdukUnggulanController::class, 'verifikasi']);
    });
});


// =========================================================================
// TAHAP 5: MODUL MANAJEMEN PENGGUNA (UC-18)
// =========================================================================
Route::middleware(['auth:sanctum', 'role:Super Admin'])->prefix('admin')->group(function () {
    Route::get('/roles', [UserController::class, 'getRoles']);
    Route::get('/users', [UserController::class, 'index']);
    Route::post('/users', [UserController::class, 'store']);
    Route::get('/users/{id}', [UserController::class, 'show']);
    Route::put('/users/{id}', [UserController::class, 'update']);
    Route::patch('/users/{id}/toggle-status', [UserController::class, 'toggleStatus']);
    Route::delete('/users/{id}', [UserController::class, 'destroy']);
});


// =========================================================================
// TAHAP 6: MODUL DASHBOARD, STATISTIK & LAPORAN (UC-20)
// =========================================================================
Route::middleware(['auth:sanctum', 'role:Direktur,Pimpinan RTPU,Admin RTPU,Admin P3M,Admin Pengelola,Super Admin'])->prefix('dashboard')->group(function () {
    Route::get('/summary', [DashboardController::class, 'summary']);
    Route::get('/laporan-layanan', [DashboardController::class, 'laporanLayanan']);
    Route::get('/recent-activities', [DashboardController::class, 'recentActivities']);
});


// =========================================================================
// TAHAP 7: SISTEM UPLOAD MEDIA (STORAGE & ASSETS)
// =========================================================================
Route::middleware('auth:sanctum')->prefix('media')->group(function () {
    Route::get('/', [MediaController::class, 'index']);
    Route::post('/upload', [MediaController::class, 'upload']);
    Route::delete('/{id}', [MediaController::class, 'destroy'])->middleware('role:Admin RTPU,Super Admin');
});
