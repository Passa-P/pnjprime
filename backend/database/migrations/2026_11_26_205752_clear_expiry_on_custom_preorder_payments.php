<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('pembayaran')
            ->where('status_verifikasi', 'Menunggu Pembayaran')
            ->whereNotNull('waktu_kadaluarsa')
            ->whereIn('id_pengajuan', function ($q) {
                $q->select('dp.id_pengajuan')
                  ->from('detail_produk as dp')
                  ->join('produk as p', 'p.id_produk', '=', 'dp.id_produk')
                  ->whereRaw("p.status_ketersediaan ILIKE '%custom%'");
            })
            ->update(['waktu_kadaluarsa' => null]);
    }

    public function down(): void
    {
        // Data fix satu arah, tidak ada yang dikembalikan
    }
};