<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class KomoditasSeeder extends Seeder
{
    public function run(): void
    {
        $users = DB::table('user')->pluck('id_user', 'email');
        $jenisJasa = DB::table('jenis_jasa')->pluck('id_jenis_jasa', 'nama_jenis_jasa');

        $adminRtpu = $users['adminrtpu@pnjprime.com'] ?? null;
        $adminP3m  = $users['adminp3m@pnjprime.com'] ?? null;
        $adminTik  = $users['admin.tik@pnjprime.com'] ?? null;
        $adminMesin = $users['admin.mesin@pnjprime.com'] ?? null;
        $adminElektro = $users['admin.elektro@pnjprime.com'] ?? null;
        $adminTgp  = $users['admin.tgp@pnjprime.com'] ?? null;

        // ============================================================
        // 1. SEED DATA PRODUK (jual + sewa)
        // ============================================================
        $produks = [
            // ---------- PRODUK UNGGULAN (JUAL) ----------
            [
                'id_user'            => $adminRtpu,
                'nama_produk'        => 'Merchandise Resmi PNJ - Jaket Almamater & Polo Shirt',
                'jenis_produk'       => 'Pakaian & Apparel',
                'tipe_transaksi'     => 'jual',
                'deskripsi'          => 'Paket merchandise eksklusif official Politeknik Negeri Jakarta bahan premium combed 24s.',
                'spesifikasi'        => 'Bahan: Cotton Combed 24s, Bordir Komputer Presisi Tinggi, Ukuran M - XXL',
                'kuantitas'          => 150,
                'status_ketersediaan'=> 'ready',
                'harga_produk'       => 225000.00,
                'status_verifikasi'  => 'disetujui',
                'tanggal_verifikasi' => '2026-10-01',
                'catatan_verifikasi' => 'Disetujui untuk katalog merchandise terpusat RTPU',
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
            [
                'id_user'            => $adminMesin,
                'nama_produk'        => 'Mesin Pencacah Sampah Organik Portable (Riset Mesin PNJ)',
                'jenis_produk'       => 'Peralatan & Mesin',
                'tipe_transaksi'     => 'jual',
                'deskripsi'          => 'Mesin pencacah sampah dedaunan dan limbah organik kapasitas 50kg/jam rancangan Jurusan Teknik Mesin (Sistem Pre-Order Manufaktur 14 hari).',
                'spesifikasi'        => 'Motor: Bensin 5.5 HP, Pisau: Baja Karbon Tinggi, Rangka: Besi Hollow 40x40',
                'kuantitas'          => 5,
                'status_ketersediaan'=> 'pre_order',
                'harga_produk'       => 4500000.00,
                'status_verifikasi'  => 'disetujui',
                'tanggal_verifikasi' => '2026-10-15',
                'catatan_verifikasi' => 'Lolos uji fungsi dan sertifikasi kelayakan laboratorium',
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
            [
                'id_user'            => $adminTik,
                'nama_produk'        => 'Smart IoT Sensor Monitoring Kit (TIK PNJ)',
                'jenis_produk'       => 'Elektronika & IoT',
                'tipe_transaksi'     => 'jual',
                'deskripsi'          => 'Perangkat sensor pintar berbasis ESP32 untuk monitoring suhu, kelembaban, dan kualitas udara ruangan secara realtime.',
                'spesifikasi'        => 'ESP32 Wi-Fi & BLE, Sensor DHT22 + MQ-135, Web Dashboard ready, Casing 3D Printed',
                'kuantitas'          => 35,
                'status_ketersediaan'=> 'ready',
                'harga_produk'       => 375000.00,
                'status_verifikasi'  => 'disetujui',
                'tanggal_verifikasi' => '2026-10-18',
                'catatan_verifikasi' => 'Disetujui untuk komersialisasi produk riset TIK',
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
            [
                'id_user'            => $adminTgp,
                'nama_produk'        => 'Buku Ajar & Komik Edukasi Teknologi Grafika PNJ',
                'jenis_produk'       => 'Penerbitan & Buku',
                'tipe_transaksi'     => 'jual',
                'deskripsi'          => 'Buku seri teknologi cetak modern dan desain grafis yang diterbitkan oleh Graphic & Publishing Engineering (Pre-Order Cetak Khusus).',
                'spesifikasi'        => 'Full Color Art Paper 150gsm, Cover Softcover Doff Emboss, 220 Halaman',
                'kuantitas'          => 80,
                'status_ketersediaan'=> 'pre_order',
                'harga_produk'       => 95000.00,
                'status_verifikasi'  => 'menunggu_verifikasi',
                'tanggal_verifikasi' => null,
                'catatan_verifikasi' => null,
                'created_at'         => now(),
                'updated_at'         => now(),
            ],

            // ---------- PRODUK PENGUJIAN (SEWA) ----------
            [
                'id_user'            => $adminMesin,
                'nama_produk'        => 'Universal Testing Machine (UTM) - Sewa Uji Tarik Material',
                'jenis_produk'       => 'Alat Pengujian',
                'tipe_transaksi'     => 'sewa',
                'deskripsi'          => 'Alat uji tarik dan tekan material logam/non-logam kapasitas 100 kN. Tersedia untuk disewa per hari oleh industri dan mahasiswa.',
                'spesifikasi'        => 'Standar ASTM E8/E8M, Kapasitas 100 kN, Kalibrasi KAN, Operator Lab Tersedia',
                'kuantitas'          => 2,
                'status_ketersediaan'=> 'ready',
                'harga_produk'       => 500000.00,
                'status_verifikasi'  => 'disetujui',
                'tanggal_verifikasi' => '2026-10-20',
                'catatan_verifikasi' => 'Disetujui untuk layanan sewa pengujian',
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
            [
                'id_user'            => $adminElektro,
                'nama_produk'        => 'Power Quality Analyzer - Sewa Audit Kelistrikan',
                'jenis_produk'       => 'Alat Pengujian',
                'tipe_transaksi'     => 'sewa',
                'deskripsi'          => 'Alat analisa kualitas daya listrik 3-phase untuk audit kelistrikan gedung/industri. Sewa per hari, termasuk operator.',
                'spesifikasi'        => 'Fluke 435 Series II, 3-phase, Kalibrasi Berkala, Case & Aksesori Lengkap',
                'kuantitas'          => 1,
                'status_ketersediaan'=> 'ready',
                'harga_produk'       => 750000.00,
                'status_verifikasi'  => 'disetujui',
                'tanggal_verifikasi' => '2026-10-20',
                'catatan_verifikasi' => 'Disetujui',
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
            [
                'id_user'            => $adminTik,
                'nama_produk'        => 'IoT Development Board - Sewa Praktik & Riset',
                'jenis_produk'       => 'Alat Pengujian',
                'tipe_transaksi'     => 'sewa',
                'deskripsi'          => 'Board pengembangan IoT lengkap dengan sensor kit untuk praktik mahasiswa atau prototipe industri. Sewa per minggu.',
                'spesifikasi'        => 'ESP32 DevKit, Sensor Kit Lengkap, Jumper & Breadboard, Dokumentasi Praktikum',
                'kuantitas'          => 10,
                'status_ketersediaan'=> 'ready',
                'harga_produk'       => 150000.00,
                'status_verifikasi'  => 'menunggu_verifikasi',
                'tanggal_verifikasi' => null,
                'catatan_verifikasi' => null,
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
        ];

        DB::table('produk')->insertOrIgnore($produks);

        // ============================================================
        // 2. SEED DATA RUANGAN
        // ============================================================
        $ruangans = [
            [
                'id_user'            => $adminRtpu,
                'nama_ruangan'       => 'Auditorium Perpustakaan Utama PNJ',
                'jenis_ruangan'      => 'Auditorium & Hall',
                'lokasi'             => 'Gedung Perpustakaan Pusat Lantai 3',
                'kapasitas'          => 350,
                'deskripsi'          => 'Auditorium ber-AC dengan perlengkapan sound system profesional, proyektor laser 4K, dan kursi teater bertingkat.',
                'harga_sewa'         => 3500000.00,
                'status_verifikasi'  => 'disetujui',
                'tanggal_verifikasi' => '2026-10-01',
                'catatan_verifikasi' => 'Fasilitas utama RTPU aktif',
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
            [
                'id_user'            => $adminTik,
                'nama_ruangan'       => 'Laboratorium Komputer & Jaringan Cloud TIK',
                'jenis_ruangan'      => 'Laboratorium Komputer',
                'lokasi'             => 'Gedung Serbaguna TIK Lantai 2',
                'kapasitas'          => 40,
                'deskripsi'          => 'Laboratorium komputer spesifikasi tinggi (Core i7, 32GB RAM, SSD 1TB) dilengkapi akses internet dedicated 1 Gbps untuk ujian CBT atau workshop IT.',
                'harga_sewa'         => 1800000.00,
                'status_verifikasi'  => 'disetujui',
                'tanggal_verifikasi' => '2026-10-10',
                'catatan_verifikasi' => 'Fasilitas Lab TIK layak sewa publik',
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
            [
                'id_user'            => $adminRtpu,
                'nama_ruangan'       => 'Ruang Rapat VIP Senat PNJ',
                'jenis_ruangan'      => 'Ruang Rapat VIP',
                'lokasi'             => 'Gedung Direktorat Lantai 2',
                'kapasitas'          => 35,
                'deskripsi'          => 'Ruang rapat eksklusif dengan meja oval, microphone delegation system, video conference Zoom Rooms, dan fasilitas coffee break.',
                'harga_sewa'         => 1200000.00,
                'status_verifikasi'  => 'disetujui',
                'tanggal_verifikasi' => '2026-10-01',
                'catatan_verifikasi' => 'Disetujui',
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
            [
                'id_user'            => $adminElektro,
                'nama_ruangan'       => 'Studio & Lab Otomasi Industri Teknik Elektro',
                'jenis_ruangan'      => 'Laboratorium Praktikum',
                'lokasi'             => 'Gedung Teknik Elektro Lantai 1',
                'kapasitas'          => 25,
                'deskripsi'          => 'Lab simulasi PLC Siemens, SCADA, dan panel trainer otomasi industri untuk pelatihan teknik.',
                'harga_sewa'         => 2200000.00,
                'status_verifikasi'  => 'menunggu_verifikasi',
                'tanggal_verifikasi' => null,
                'catatan_verifikasi' => null,
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
        ];

        DB::table('ruangan')->insertOrIgnore($ruangans);

        // ============================================================
        // 3. SEED DATA JASA
        // ============================================================
        $jenisJasaArray = $jenisJasa->all();
        $firstId = $jenisJasa->first();

        $labKategori = $jenisJasaArray['Pengujian Laboratorium'] ?? $jenisJasaArray['Laboratorium'] ?? $firstId;
        $pelatihanKategori = $jenisJasaArray['Pelatihan'] ?? $firstId;
        $desainKategori = $jenisJasaArray['Desain & Percetakan'] ?? $jenisJasaArray['Desain'] ?? $firstId;

        $jasas = [
            [
                'id_user'            => $adminTik,
                'id_jenis_jasa'      => $pelatihanKategori,
                'nama_jasa'          => 'Pelatihan & Sertifikasi Fundamental Web Development & Fullstack Laravel',
                'deskripsi'          => 'Program workshop intensif 3 hari bersama instruktur dosen TIK PNJ mencakup backend RESTful API, frontend React/Vue, dan best practice clean architecture.',
                'spesifikasi'        => 'Durasi: 24 Jam Pelajaran (3 Hari), Modul Praktik Digital, E-Certificate Resmi PNJ',
                'ketersediaan'       => 'Tersedia Setiap Bulan',
                'status'             => 'aktif',
                'status_verifikasi'  => 'disetujui',
                'tanggal_verifikasi' => '2026-10-12',
                'catatan_verifikasi' => 'Materi silabus memenuhi standar industri',
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
            [
                'id_user'            => $adminMesin,
                'id_jenis_jasa'      => $labKategori,
                'nama_jasa'          => 'Uji Kekerasan Material & Tarik Logam di Lab Bahan Teknik Mesin',
                'deskripsi'          => 'Layanan uji material logam menggunakan Universal Testing Machine (UTM) terkalibrasi KAN untuk industri manufaktur dan konstruksi.',
                'spesifikasi'        => 'Standar ASTM E8/E8M, Kapasitas Mesin UTM hingga 100 kN, Hasil uji sertifikat resmi lab terakreditasi',
                'ketersediaan'       => 'Buka Hari Kerja',
                'status'             => 'aktif',
                'status_verifikasi'  => 'disetujui',
                'tanggal_verifikasi' => '2026-10-15',
                'catatan_verifikasi' => 'Disetujui untuk pelayanan komersil eksternal',
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
            [
                'id_user'            => $adminTgp,
                'id_jenis_jasa'      => $desainKategori,
                'nama_jasa'          => 'Layanan Desain Brand Identity & Cetak Offset / Digital Printing',
                'deskripsi'          => 'Konsultasi desain kemasan produk UMKM, logo perusahaan, buku tahunan, dan pencetakan skala besar dengan mesin offset modern Jurusan TGP.',
                'spesifikasi'        => 'Mesin Heidelberg 4 Warna, Finishing Laminasi Doff/Glossy, Hot Print & UV Spot',
                'ketersediaan'       => 'Tersedia',
                'status'             => 'aktif',
                'status_verifikasi'  => 'disetujui',
                'tanggal_verifikasi' => '2026-10-16',
                'catatan_verifikasi' => 'Disetujui',
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
            [
                'id_user'            => $adminElektro,
                'id_jenis_jasa'      => $labKategori,
                'nama_jasa'          => 'Kalibrasi & Audit Kelayakan Sistem Kelistrikan Gedung',
                'deskripsi'          => 'Jasa inspeksi panel daya, pengukuran tahanan pembumian (grounding), dan analisa kualitas daya listrik fasilitas industri/kantor.',
                'spesifikasi'        => 'Alat ukur Fluke Power Quality Analyzer terkalibrasi berkala',
                'ketersediaan'       => 'Sesuai Jadwal Janji Temu',
                'status'             => 'aktif',
                'status_verifikasi'  => 'menunggu_verifikasi',
                'tanggal_verifikasi' => null,
                'catatan_verifikasi' => null,
                'created_at'         => now(),
                'updated_at'         => now(),
            ],
        ];

        DB::table('jasa')->insertOrIgnore($jasas);
    }
}