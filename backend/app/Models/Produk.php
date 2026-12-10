<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;



class Produk extends Model
{
    protected $table = 'produk';
    protected $primaryKey = 'id_produk';

    protected $fillable = [
        'id_user',
        'nama_produk',
        'jenis_produk',
        'asal_unit',
        'deskripsi',
        'spesifikasi',
        'kuantitas',
        'status_ketersediaan',
        'harga_produk',
        'tipe_transaksi', // 👈 DITAMBAH
        'id_pajak',
        'video_link',
        'status_verifikasi',
        'tanggal_verifikasi',
        'catatan_verifikasi',
    ];

    protected function casts(): array
    {
        return [
            'kuantitas'          => 'integer',
            'harga_produk'       => 'decimal:2',
            'tanggal_verifikasi' => 'date',
        ];
    }

    // Relasi: item katalog memakai satu Pajak
    public function pajak()
    {
        return $this->belongsTo(Pajak::class, 'id_pajak', 'id_pajak');
    }

    // Relasi: Produk dimiliki oleh User (Admin Pengelola / P3M / RTPU)
    public function user()
    {
        return $this->belongsTo(User::class, 'id_user', 'id_user');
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
