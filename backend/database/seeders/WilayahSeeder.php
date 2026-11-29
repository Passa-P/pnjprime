<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class WilayahSeeder extends Seeder
{
    public function run(): void
    {
        $path = database_path('seeders/data/wilayah.csv');

        if (!file_exists($path)) {
            $this->command->error("File tidak ditemukan: $path");
            return;
        }

        $handle = fopen($path, 'r');
        fgetcsv($handle); // lewati header

        $rows = [];
        while (($line = fgetcsv($handle)) !== false) {
            if (count($line) < 2 || $line[0] === '') continue;

            $kode = trim($line[0]);
            $nama = trim($line[1]);

            // parent = kode tanpa segmen terakhir (31.74.01 -> 31.74, 31 -> null)
            $pos = strrpos($kode, '.');
            $parent = $pos === false ? null : substr($kode, 0, $pos);

            $rows[] = ['kode' => $kode, 'nama' => $nama, 'parent_kode' => $parent];
        }
        fclose($handle);

        foreach (array_chunk($rows, 1000) as $chunk) {
            DB::table('wilayah')->upsert($chunk, ['kode'], ['nama', 'parent_kode']);
        }

        $this->command->info('Wilayah ter-seed: ' . count($rows) . ' baris');
    }
}