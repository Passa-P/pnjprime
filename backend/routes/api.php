<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\Api\ProdukUnggulanController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes - PNJ PRIME
|--------------------------------------------------------------------------
*/

// UC-01 & UC-02: Autentikasi Publik
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/register-pengelola', [AuthController::class, 'registerPengelola']);

    // Autentikasi Protected (Membutuhkan Bearer Token)
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// TAHAP 4: MODUL PRODUK UNGGULAN & RISET (Admin P3M & Admin Pengelola 7 Jurusan)
Route::middleware('auth:sanctum')->group(function () {
    // Ruang lingkup Admin P3M & Admin Pengelola (dan Super Admin)
    Route::middleware('role:Admin P3M,Admin Pengelola,Super Admin')->prefix('p3m')->group(function () {
        Route::get('/produk-unggulan', [ProdukUnggulanController::class, 'index']);
        Route::post('/produk-unggulan', [ProdukUnggulanController::class, 'store']);
        Route::get('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'show']);
        Route::put('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'update']);
        Route::post('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'update']); // untuk multipart/form-data
        Route::delete('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'destroy']);
    });

    // Ruang lingkup Pimpinan RTPU (dan Direktur, Super Admin) untuk Evaluasi & Verifikasi
    Route::middleware('role:Pimpinan RTPU,Direktur,Super Admin')->prefix('pimpinan')->group(function () {
        Route::get('/produk-unggulan', [ProdukUnggulanController::class, 'indexPimpinan']);
        Route::get('/produk-unggulan/{id}', [ProdukUnggulanController::class, 'show']);
        Route::patch('/produk-unggulan/{id}/verifikasi', [ProdukUnggulanController::class, 'verifikasi']);
    });
});

// TAHAP 5: MODUL MANAJEMEN PENGGUNA (UC-18)
Route::middleware(['auth:sanctum', 'role:Super Admin'])->prefix('admin')->group(function () {
    Route::get('/roles', [UserController::class, 'getRoles']);
    Route::get('/users', [UserController::class, 'index']);
    Route::post('/users', [UserController::class, 'store']);
    Route::get('/users/{id}', [UserController::class, 'show']);
    Route::put('/users/{id}', [UserController::class, 'update']);
    Route::patch('/users/{id}/toggle-status', [UserController::class, 'toggleStatus']);
    Route::delete('/users/{id}', [UserController::class, 'destroy']);
});

// TAHAP 6: MODUL DASHBOARD, STATISTIK & LAPORAN (UC-20)
Route::middleware(['auth:sanctum', 'role:Direktur,Pimpinan RTPU,Admin RTPU,Admin P3M,Admin Pengelola,Super Admin'])->prefix('dashboard')->group(function () {
    Route::get('/summary', [DashboardController::class, 'summary']);
    Route::get('/laporan-layanan', [DashboardController::class, 'laporanLayanan']);
    Route::get('/recent-activities', [DashboardController::class, 'recentActivities']);
});

// TAHAP 7: SISTEM UPLOAD MEDIA (STORAGE & ASSETS)
Route::middleware('auth:sanctum')->prefix('media')->group(function () {
    Route::get('/', [MediaController::class, 'index']);
    Route::post('/upload', [MediaController::class, 'upload']);
    Route::delete('/{id}', [MediaController::class, 'destroy'])->middleware('role:Admin RTPU,Super Admin');
});
