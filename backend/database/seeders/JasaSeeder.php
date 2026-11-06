<?php

namespace Database\Seeders;

use App\Models\Jasa;
use App\Models\JenisJasa;
use Illuminate\Database\Seeder;

class JasaSeeder extends Seeder
{
    public function run(): void
    {
        $jenisIds = JenisJasa::pluck('id_jenis_jasa');

        if ($jenisIds->isEmpty()) {
            $this->command?->warn('JenisJasa masih kosong, JasaSeeder dilewati.');
            return;
        }

        $daftarJasa = [
            [
                'nama_jasa' => 'Pelatihan Pengembangan Web Laravel',
                'deskripsi' => 'Pelatihan intensif pembuatan aplikasi web dengan Laravel.',
                'spesifikasi' => 'Durasi 3 hari, maksimal 20 peserta.',
            ],
            [
                'nama_jasa' => 'Konsultasi Transformasi Digital',
                'deskripsi' => 'Pendampingan perencanaan sistem informasi untuk UMKM.',
                'spesifikasi' => 'Sesi 2 jam per pertemuan.',
            ],
            [
                'nama_jasa' => 'Pengujian Laboratorium Material',
                'deskripsi' => 'Layanan uji material menggunakan peralatan laboratorium.',
                'spesifikasi' => 'Sesuai standar pengujian laboratorium.',
            ],
        ];

        foreach ($daftarJasa as $index => $data) {
            Jasa::updateOrCreate(
                ['nama_jasa' => $data['nama_jasa']],
                $data + [
                    'id_jenis_jasa' => $jenisIds->get($index % $jenisIds->count()),
                    'ketersediaan' => 'Tersedia',
                    'status' => 'aktif',
                ]
            );
        }
    }
}