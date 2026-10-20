<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PajakSeeder extends Seeder
{
    public function run(): void
    {
        $pajak = [
            [
                'nama_pajak' => 'PPN 11%',
                'persentase_pajak' => 11.00,
                'batas_nominal' => null,
                'dasar_regulasi' => 'UU Harmonisasi Peraturan Perpajakan (HPP) No. 7 Tahun 2021',
                'tanggal_berlaku' => '2022-04-01',
                'tanggal_berakhir' => null,
                'status_aktif' => 'Aktif',
            ],
            [
                'nama_pajak' => 'Bebas PPN (0%)',
                'persentase_pajak' => 0.00,
                'batas_nominal' => null,
                'dasar_regulasi' => 'Ketentuan Layanan Internal PNJ',
                'tanggal_berlaku' => '2022-01-01',
                'tanggal_berakhir' => null,
                'status_aktif' => 'Aktif',
            ],
        ];

        foreach ($pajak as $item) {
            DB::table('pajak')->updateOrInsert(
                ['nama_pajak' => $item['nama_pajak']],
                array_merge($item, ['created_at' => now(), 'updated_at' => now()])
            );
        }
    }
}
