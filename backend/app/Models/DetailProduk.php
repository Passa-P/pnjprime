<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DetailProduk extends Model
{
    protected $table = 'detail_produk';
    protected $primaryKey = 'id_detail_produk';

    protected $fillable = [
        'id_pengajuan',
        'id_produk',
        'jumlah',
        'harga_saat_pesan',
        'id_metode_pengiriman',
        'tanggal_mulai',
        'waktu_mulai',
        'waktu_selesai',
        'keperluan',
        'permintaan_tambahan',
        'kode_marketing',
        'tipe_pemesan',
        'no_ktp',
        'no_npwp',
    ];

    protected function casts(): array
    {
        return [
            'jumlah'          => 'integer',
            'harga_saat_pesan' => 'decimal:2',
        ];
    }

    // Relasi: DetailProduk milik satu PengajuanLayanan
    public function pengajuanLayanan()
    {
        return $this->belongsTo(PengajuanLayanan::class, 'id_pengajuan', 'id_pengajuan');
    }

    // Relasi: DetailProduk merujuk ke satu Produk
    public function produk()
    {
        return $this->belongsTo(Produk::class, 'id_produk', 'id_produk');
    }

    public function metodePengiriman()
    {
        return $this->belongsTo(MetodePengiriman::class, 'id_metode_pengiriman', 'id_metode_pengiriman');
    }
}