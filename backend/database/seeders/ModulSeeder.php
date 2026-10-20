<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ModulSeeder extends Seeder
{
    public function run(): void
    {
        $moduls = [
            ['nama_modul' => 'Dashboard', 'deskripsi' => 'Modul Ringkasan dan Statistik Sistem', 'status' => 'Aktif'],
            ['nama_modul' => 'Manajemen Pengguna', 'deskripsi' => 'Modul Pengelolaan Akun dan Hak Akses', 'status' => 'Aktif'],
            ['nama_modul' => 'Katalog Jasa', 'deskripsi' => 'Modul Pengelolaan Layanan Jasa', 'status' => 'Aktif'],
            ['nama_modul' => 'Katalog Ruangan', 'deskripsi' => 'Modul Pengelolaan Fasilitas Ruangan', 'status' => 'Aktif'],
            ['nama_modul' => 'Katalog Produk', 'deskripsi' => 'Modul Pengelolaan Produk Bisnis', 'status' => 'Aktif'],
            ['nama_modul' => 'Pengajuan Layanan', 'deskripsi' => 'Modul Permohonan Sewa Ruangan, Jasa, dan Pembelian Produk', 'status' => 'Aktif'],
            ['nama_modul' => 'Pembayaran', 'deskripsi' => 'Modul Transaksi dan Verifikasi Pembayaran', 'status' => 'Aktif'],
            ['nama_modul' => 'Produk Unggulan P3M', 'deskripsi' => 'Modul Pengajuan dan Verifikasi Produk Unggulan Riset P3M', 'status' => 'Aktif'],
        ];

        foreach ($moduls as $modul) {
            DB::table('modul')->updateOrInsert(
                ['nama_modul' => $modul['nama_modul']],
                array_merge($modul, ['created_at' => now(), 'updated_at' => now()])
            );
        }
    }
}
