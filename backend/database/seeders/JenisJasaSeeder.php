<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class JenisJasaSeeder extends Seeder
{
    public function run(): void
    {
        $jenisJasa = [
            ['nama_jenis_jasa' => 'Pelatihan & Workshop'],
            ['nama_jenis_jasa' => 'Konsultasi & Pendampingan'],
            ['nama_jenis_jasa' => 'Pengujian Laboratorium'],
            ['nama_jenis_jasa' => 'Uji Sertifikasi'],
            ['nama_jenis_jasa' => 'Fabrikasi & Manufaktur'],
            ['nama_jenis_jasa' => 'Jasa Desain & Digital'],
        ];

        foreach ($jenisJasa as $item) {
            DB::table('jenis_jasa')->updateOrInsert(
                ['nama_jenis_jasa' => $item['nama_jenis_jasa']],
                array_merge($item, ['created_at' => now(), 'updated_at' => now()])
            );
        }
    }
}
