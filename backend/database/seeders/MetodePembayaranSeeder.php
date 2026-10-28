<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MetodePembayaranSeeder extends Seeder
{
    public function run(): void
    {
        $metodes = [
            // Jalur 1: Rekening Kampus (Khusus Produk Ready Stock, Sewa Ruangan, & Layanan Jasa)
            [
                'nama_metode' => 'Transfer Virtual Account Mandiri Kampus',
                'kategori'    => 'rekening_kampus',
                'keterangan'  => 'VA Bank Mandiri resmi Politeknik Negeri Jakarta (Verifikasi otomatis/manual)',
                'status'      => 'aktif',
            ],
            [
                'nama_metode' => 'Transfer Virtual Account BNI Kampus',
                'kategori'    => 'rekening_kampus',
                'keterangan'  => 'VA Bank BNI resmi Politeknik Negeri Jakarta',
                'status'      => 'aktif',
            ],
            [
                'nama_metode' => 'Transfer Rekening Penampung RTPU PNJ',
                'kategori'    => 'rekening_kampus',
                'keterangan'  => 'Transfer langsung ke rekening Bank BTN / Mandiri giro RTPU PNJ & upload bukti bayar',
                'status'      => 'aktif',
            ],
            [
                'nama_metode' => 'Kasir Tunai / Loket RTPU PNJ',
                'kategori'    => 'rekening_kampus',
                'keterangan'  => 'Pembayaran langsung di loket kasir gedung RTPU Kampus PNJ',
                'status'      => 'aktif',
            ],

            // Jalur 2: Payment Gateway (Khusus Produk Pre-Order / PO)
            [
                'nama_metode' => 'Payment Gateway - QRIS (GoPay, OVO, Dana, ShopeePay)',
                'kategori'    => 'payment_gateway',
                'keterangan'  => 'Pembayaran instan online via QRIS terintegrasi payment gateway untuk produk Pre-Order (PO)',
                'status'      => 'aktif',
            ],
            [
                'nama_metode' => 'Payment Gateway - Kartu Kredit / Debit Online',
                'kategori'    => 'payment_gateway',
                'keterangan'  => 'Pembayaran via Visa / Mastercard / JCB online gateway untuk pesanan PO',
                'status'      => 'aktif',
            ],
            [
                'nama_metode' => 'Payment Gateway - Virtual Account Multi-Bank (Midtrans/Xendit)',
                'kategori'    => 'payment_gateway',
                'keterangan'  => 'VA BCA, BRI, Mandiri, Permata real-time notification untuk pesanan PO',
                'status'      => 'aktif',
            ],
        ];

        foreach ($metodes as $metode) {
            DB::table('metode_pembayaran')->updateOrInsert(
                ['nama_metode' => $metode['nama_metode']],
                array_merge($metode, ['created_at' => now(), 'updated_at' => now()])
            );
        }
    }
}
