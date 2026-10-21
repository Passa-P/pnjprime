<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class FiturSeeder extends Seeder
{
    public function run(): void
    {
        $moduls = DB::table('modul')->pluck('id_modul', 'nama_modul');

        $fiturs = [
            // Dashboard
            ['id_modul' => $moduls['Dashboard'] ?? null, 'nama_fitur' => 'Lihat Dashboard', 'kode_fitur' => 'DASHBOARD_VIEW', 'status' => 'Aktif'],

            // User Management
            ['id_modul' => $moduls['Manajemen Pengguna'] ?? null, 'nama_fitur' => 'Lihat Pengguna', 'kode_fitur' => 'USER_VIEW', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Manajemen Pengguna'] ?? null, 'nama_fitur' => 'Tambah Pengguna', 'kode_fitur' => 'USER_CREATE', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Manajemen Pengguna'] ?? null, 'nama_fitur' => 'Ubah Pengguna', 'kode_fitur' => 'USER_EDIT', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Manajemen Pengguna'] ?? null, 'nama_fitur' => 'Hapus Pengguna', 'kode_fitur' => 'USER_DELETE', 'status' => 'Aktif'],

            // Jasa
            ['id_modul' => $moduls['Katalog Jasa'] ?? null, 'nama_fitur' => 'Lihat Jasa', 'kode_fitur' => 'JASA_VIEW', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Katalog Jasa'] ?? null, 'nama_fitur' => 'Tambah Jasa', 'kode_fitur' => 'JASA_CREATE', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Katalog Jasa'] ?? null, 'nama_fitur' => 'Ubah Jasa', 'kode_fitur' => 'JASA_EDIT', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Katalog Jasa'] ?? null, 'nama_fitur' => 'Hapus Jasa', 'kode_fitur' => 'JASA_DELETE', 'status' => 'Aktif'],

            // Ruangan
            ['id_modul' => $moduls['Katalog Ruangan'] ?? null, 'nama_fitur' => 'Lihat Ruangan', 'kode_fitur' => 'RUANGAN_VIEW', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Katalog Ruangan'] ?? null, 'nama_fitur' => 'Tambah Ruangan', 'kode_fitur' => 'RUANGAN_CREATE', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Katalog Ruangan'] ?? null, 'nama_fitur' => 'Ubah Ruangan', 'kode_fitur' => 'RUANGAN_EDIT', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Katalog Ruangan'] ?? null, 'nama_fitur' => 'Hapus Ruangan', 'kode_fitur' => 'RUANGAN_DELETE', 'status' => 'Aktif'],

            // Produk
            ['id_modul' => $moduls['Katalog Produk'] ?? null, 'nama_fitur' => 'Lihat Produk', 'kode_fitur' => 'PRODUK_VIEW', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Katalog Produk'] ?? null, 'nama_fitur' => 'Tambah Produk', 'kode_fitur' => 'PRODUK_CREATE', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Katalog Produk'] ?? null, 'nama_fitur' => 'Ubah Produk', 'kode_fitur' => 'PRODUK_EDIT', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Katalog Produk'] ?? null, 'nama_fitur' => 'Hapus Produk', 'kode_fitur' => 'PRODUK_DELETE', 'status' => 'Aktif'],

            // Pengajuan Layanan
            ['id_modul' => $moduls['Pengajuan Layanan'] ?? null, 'nama_fitur' => 'Lihat Pengajuan Layanan', 'kode_fitur' => 'LAYANAN_VIEW', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Pengajuan Layanan'] ?? null, 'nama_fitur' => 'Ajukan Layanan', 'kode_fitur' => 'LAYANAN_CREATE', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Pengajuan Layanan'] ?? null, 'nama_fitur' => 'Verifikasi Pengajuan Layanan', 'kode_fitur' => 'LAYANAN_VERIFY', 'status' => 'Aktif'],

            // Pembayaran
            ['id_modul' => $moduls['Pembayaran'] ?? null, 'nama_fitur' => 'Lihat Pembayaran', 'kode_fitur' => 'BAYAR_VIEW', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Pembayaran'] ?? null, 'nama_fitur' => 'Kirim Bukti Pembayaran', 'kode_fitur' => 'BAYAR_CREATE', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Pembayaran'] ?? null, 'nama_fitur' => 'Verifikasi Pembayaran', 'kode_fitur' => 'BAYAR_VERIFY', 'status' => 'Aktif'],

            // Produk Unggulan P3M
            ['id_modul' => $moduls['Produk Unggulan P3M'] ?? null, 'nama_fitur' => 'Lihat Produk Unggulan', 'kode_fitur' => 'PROD_UNG_VIEW', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Produk Unggulan P3M'] ?? null, 'nama_fitur' => 'Ajukan Produk Unggulan', 'kode_fitur' => 'PROD_UNG_CREATE', 'status' => 'Aktif'],
            ['id_modul' => $moduls['Produk Unggulan P3M'] ?? null, 'nama_fitur' => 'Verifikasi Produk Unggulan', 'kode_fitur' => 'PROD_UNG_VERIFY', 'status' => 'Aktif'],
        ];

        foreach ($fiturs as $fitur) {
            DB::table('fitur')->updateOrInsert(
                ['kode_fitur' => $fitur['kode_fitur']],
                array_merge($fitur, ['created_at' => now(), 'updated_at' => now()])
            );
        }
    }
}
