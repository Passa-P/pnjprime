<?php

namespace Database\Seeders;

use App\Models\Jasa;
use App\Models\Media;
use App\Models\Produk;
use App\Models\Ruangan;
use Illuminate\Database\Seeder;

class MediaSeeder extends Seeder
{
    /**
     * Membuat beberapa media per item katalog untuk menguji galeri.
     * Aman dijalankan berulang (updateOrCreate).
     */
    public function run(): void
    {
        $this->buat(Ruangan::all(), 'id_ruangan', 'placeholder-ruangan.png');
        $this->buat(Produk::all(), 'id_produk', 'placeholder-produk.png');
        $this->buat(Jasa::all(), 'id_jasa', 'placeholder-jasa.png');
    }

    private function buat($koleksi, string $kolomFk, string $file): void
    {
        foreach ($koleksi as $item) {
            foreach (range(1, 4) as $i) {
                Media::updateOrCreate(
                    [$kolomFk => $item->getKey(), 'nama_file' => "galeri-{$i}-{$file}"],
                    [
                        'tipe_file'   => 'image/png',
                        'url_file'    => 'images/' . $file,
                        'ukuran_file' => 0,
                        'status'      => 'aktif',
                    ]
                );
            }
        }
    }
}