<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MetodePengirimanSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('metode_pengiriman')->insert([
            [
                'nama_kurir' => 'Reguler (JNE / JNT / SiCepat)', 
                'status_aktif' => true, 
                'created_at' => now(), 
                'updated_at' => now()
            ],
            [
                'nama_kurir' => 'Express (Go-Send / GrabInstant)', 
                'status_aktif' => true, 
                'created_at' => now(), 
                'updated_at' => now()
            ],
            [
                'nama_kurir' => 'PickUp Di Tempat (Ambil Di Tempat)', 
                'status_aktif' => true, 
                'created_at' => now(), 
                'updated_at' => now()
            ],
        ]);
    }
}