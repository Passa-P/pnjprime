<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     * Urutan penting: tabel yang dirujuk (FK) harus di-seed terlebih dahulu.
     */
    public function run(): void
    {
        $this->call([
            RoleSeeder::class,            // 1. Role (dirujuk oleh User & HakAkses)
            ModulSeeder::class,           // 2. Modul (dirujuk oleh Fitur)
            FiturSeeder::class,           // 3. Fitur (dirujuk oleh HakAkses)
            HakAksesSeeder::class,        // 4. HakAkses (butuh Role & Fitur)
            JenisJasaSeeder::class,       // 5. JenisJasa (dirujuk oleh Jasa)
            PajakSeeder::class,           // 6. Pajak (dirujuk oleh PengajuanLayanan)
            MetodePembayaranSeeder::class,// 7. MetodePembayaran (dirujuk oleh Pembayaran)
            UserSeeder::class,            // 8. User default per role (butuh Role)
            KomoditasSeeder::class,       // 9. Master katalog (Produk, Ruangan, Jasa)
            MediaSeeder::class,           // 10. Media
            MetodePengirimanSeeder::class, //11. MetodePengiriman
        ]);
    }
}