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
            ActivityLogSeeder::class,      // 9. Log aktivitas
            KomoditasSeeder::class,        // 10. Master katalog (Produk, Ruangan, Jasa)
            JasaSeeder::class,             // 11. Data tambahan Jasa
            MasterDataSeeder::class,       // 12. Data master (Jurusan, Status, Jenis Produk, dll.)
            JurusanUnitSeeder::class,      // 13. Master jurusan/unit
            UserDocumentSeeder::class,     // 14. Dokumen identitas Customer Demo
            MediaSeeder::class,            // 15. Media
            MetodePengirimanSeeder::class, // 16. MetodePengiriman
            WilayahSeeder::class,          // 17. Wilayah (provinsi, kota/kab, kecamatan)
        ]);
    }
}