<?php

namespace Database\Seeders;

use App\Models\ActivityLog;
use App\Models\User;
use Illuminate\Database\Seeder;

class ActivityLogSeeder extends Seeder
{
    public function run(): void
    {
        if (ActivityLog::count() > 0) {
            return;
        }

        $users = User::with('role')->get()->keyBy('nama_user');

        $superAdmin = $users['Super Admin'] ?? User::first();
        $adminRtpu = $users['Admin RTPU'] ?? $superAdmin;
        $adminP3m = $users['Admin P3M'] ?? $superAdmin;
        $customer = $users['Customer Demo'] ?? $superAdmin;

        $initialLogs = [
            [
                'id_user'     => $superAdmin?->id_user,
                'user_name'   => $superAdmin?->nama_user ?? 'Super Admin',
                'user_email'  => $superAdmin?->email ?? 'superadmin@pnj.ac.id',
                'code'        => 'PNJ-2024-001',
                'action'      => 'Konfigurasi Hak Akses',
                'target'      => 'Matriks perizinan 7 role berhasil diperbarui',
                'status_type' => 'green',
                'created_at'  => now()->subMinutes(12),
            ],
            [
                'id_user'     => $adminRtpu?->id_user,
                'user_name'   => $adminRtpu?->nama_user ?? 'Admin RTPU',
                'user_email'  => $adminRtpu?->email ?? 'admin.rtpu@pnj.ac.id',
                'code'        => 'PNJ-2024-002',
                'action'      => 'Verifikasi Katalog',
                'target'      => 'Ruangan Auditorium Gedung Utama PNJ',
                'status_type' => 'green',
                'created_at'  => now()->subHours(2),
            ],
            [
                'id_user'     => $customer?->id_user,
                'user_name'   => $customer?->nama_user ?? 'Customer Demo',
                'user_email'  => $customer?->email ?? 'customer@pnj.ac.id',
                'code'        => 'PNJ-2024-006',
                'action'      => 'Booking Produk Dibuat',
                'target'      => 'FE-SEM-EDX (Field Emission-Scanning Electron Microscope)',
                'status_type' => 'blue',
                'created_at'  => now()->subHours(4),
            ],
            [
                'id_user'     => $superAdmin?->id_user,
                'user_name'   => $superAdmin?->nama_user ?? 'Super Admin',
                'user_email'  => $superAdmin?->email ?? 'superadmin@pnj.ac.id',
                'code'        => 'PNJ-2024-001',
                'action'      => 'Pembaruan Data Master',
                'target'      => 'Kategori Ruangan: Format Penataan & Durasi Sewa',
                'status_type' => 'blue',
                'created_at'  => now()->subHours(8),
            ],
            [
                'id_user'     => $adminP3m?->id_user,
                'user_name'   => $adminP3m?->nama_user ?? 'Admin P3M',
                'user_email'  => $adminP3m?->email ?? 'admin.p3m@pnj.ac.id',
                'code'        => 'PNJ-2024-003',
                'action'      => 'Pengajuan Riset Unggulan',
                'target'      => 'Smart Green House Berbasis Internet of Things',
                'status_type' => 'blue',
                'created_at'  => now()->subDay(),
            ],
            [
                'id_user'     => $customer?->id_user,
                'user_name'   => $customer?->nama_user ?? 'Customer Demo',
                'user_email'  => $customer?->email ?? 'customer@pnj.ac.id',
                'code'        => 'PNJ-2024-006',
                'action'      => 'Pembayaran Layanan',
                'target'      => 'Pembayaran Virtual Account Bank Mandiri',
                'status_type' => 'green',
                'created_at'  => now()->subDays(2),
            ],
            [
                'id_user'     => $superAdmin?->id_user,
                'user_name'   => $superAdmin?->nama_user ?? 'Super Admin',
                'user_email'  => $superAdmin?->email ?? 'superadmin@pnj.ac.id',
                'code'        => 'PNJ-2024-001',
                'action'      => 'Pendaftaran Pengguna',
                'target'      => 'Menambahkan Admin Pengelola TIK',
                'status_type' => 'blue',
                'created_at'  => now()->subDays(3),
            ],
            [
                'id_user'     => $customer?->id_user,
                'user_name'   => $customer?->nama_user ?? 'Customer Demo',
                'user_email'  => $customer?->email ?? 'customer@pnj.ac.id',
                'code'        => 'PNJ-2024-006',
                'action'      => 'Membatalkan Pesanan',
                'target'      => 'Penyewaan Alat CNC Milling Laboratorium Mesin',
                'status_type' => 'red',
                'created_at'  => now()->subDays(4),
            ],
        ];

        foreach ($initialLogs as $log) {
            ActivityLog::create(array_merge($log, [
                'updated_at' => $log['created_at'],
            ]));
        }
    }
}

