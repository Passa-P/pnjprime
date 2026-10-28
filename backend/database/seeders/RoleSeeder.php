<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            ['nama_role' => 'Super Admin'],    // UC-18: Mengelola User
            ['nama_role' => 'Admin RTPU'],     // UC-13,14,15,16,17,20: Kelola jasa/ruangan/produk, verifikasi
            ['nama_role' => 'Admin P3M'],      // UC-09,10,11,12: Ajukan & pantau produk unggulan, kelola komoditas sendiri
            ['nama_role' => 'Admin Pengelola'],// Admin Pengelola 7 Jurusan: Kelola produk, ruangan, jasa sendiri (fungsi identik Admin P3M)
            ['nama_role' => 'Pimpinan RTPU'],  // UC-19: Verifikasi produk unggulan & katalog pengelola
            ['nama_role' => 'Direktur'],       // UC-01: Login & lihat dashboard
            ['nama_role' => 'Customer'],       // UC-02~08: Registrasi, ajukan layanan, bayar
        ];

        foreach ($roles as $role) {
            DB::table('role')->insertOrIgnore($role);
        }
    }
}
