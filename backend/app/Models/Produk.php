<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Produk extends Model
{
    protected $table = 'produk';
    protected $primaryKey = 'id_produk';

    protected $fillable = [
        'nama_produk',
        'jenis_produk',
        'deskripsi',
        'spesifikasi',
        'kuantitas',
        'harga_produk',
    ];

    protected function casts(): array
    {
        return [
            'kuantitas'    => 'integer',
            'harga_produk' => 'decimal:2',
        ];
    }

    // Relasi: Produk memiliki banyak Media
    public function medias()
    {
        return $this->hasMany(Media::class, 'id_produk', 'id_produk');
    }

    // Relasi: Produk ada di banyak DetailProduk
    public function detailProduks()
    {
        return $this->hasMany(DetailProduk::class, 'id_produk', 'id_produk');
    }

    // Relasi: Produk diajukan sebagai produk unggulan
    public function pengajuanProdukUnggulan()
    {
        return $this->hasMany(PengajuanProdukUnggulan::class, 'id_produk', 'id_produk');
    }
}
