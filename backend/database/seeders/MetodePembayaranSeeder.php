<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MetodePembayaranSeeder extends Seeder
{
    public function run(): void
    {
        $metodes = [
            [
                'nama_metode' => 'Transfer Virtual Account Mandiri',
                'keterangan' => 'Pembayaran otomatis via Bank Mandiri VA Politeknik Negeri Jakarta',
                'status' => 'Aktif',
            ],
            [
                'nama_metode' => 'Transfer Virtual Account BNI',
                'keterangan' => 'Pembayaran otomatis via Bank BNI VA Politeknik Negeri Jakarta',
                'status' => 'Aktif',
            ],
            [
                'nama_metode' => 'Transfer Manual Rekening Penampung RTPU',
                'keterangan' => 'Transfer manual ke rekening resmi RTPU PNJ dan unggah bukti transfer',
                'status' => 'Aktif',
            ],
            [
                'nama_metode' => 'Tunai di Kasir RTPU',
                'keterangan' => 'Pembayaran langsung di loket / kasir unit RTPU PNJ',
                'status' => 'Aktif',
            ],
        ];

        foreach ($metodes as $metode) {
            DB::table('metode_pembayaran')->updateOrInsert(
                ['nama_metode' => $metode['nama_metode']],
                array_merge($metode, ['created_at' => now(), 'updated_at' => now()])
            );
        }
    }
}
