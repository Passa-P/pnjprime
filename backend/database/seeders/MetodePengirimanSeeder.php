<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MetodePengirimanSeeder extends Seeder
{
    public function run(): void
    {
        $metodes = [
            'Reguler (JNE / JNT / SiCepat)',
            'Express (Go-Send / GrabInstant)',
            'PickUp Di Tempat (Ambil Di Tempat)',
        ];

        foreach ($metodes as $nama) {
            DB::table('metode_pengiriman')->updateOrInsert(
                ['nama_kurir' => $nama],
                ['status_aktif' => true, 'created_at' => now(), 'updated_at' => now()]
            );
        }
    }
}