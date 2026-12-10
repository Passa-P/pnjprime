<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Jasa extends Model
{
    protected $table = 'jasa';
    protected $primaryKey = 'id_jasa';

    protected $fillable = [
        'id_user',
        'id_jenis_jasa',
        'nama_jasa',
        'deskripsi',
        'spesifikasi',
        'harga_jasa',        
        'ketersediaan',
        'status',
        'id_pajak',
        'video_link',
        'status_verifikasi',
        'tanggal_verifikasi',
        'catatan_verifikasi',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_verifikasi' => 'date',
            'harga_jasa'         => 'decimal:2',
        ];
    }

    // Relasi: item katalog memakai satu Pajak
    public function pajak()
    {
        return $this->belongsTo(Pajak::class, 'id_pajak', 'id_pajak');
    }

    // Relasi: Jasa dimiliki oleh User (Admin Pengelola / P3M / RTPU)
    public function user()
    {
        return $this->belongsTo(User::class, 'id_user', 'id_user');
    }

    // Relasi: Jasa milik satu JenisJasa
    public function jenisJasa()
    {
        return $this->belongsTo(JenisJasa::class, 'id_jenis_jasa', 'id_jenis_jasa');
    }

    // Relasi: Jasa memiliki banyak Media
    public function medias()
    {
        return $this->hasMany(Media::class, 'id_jasa', 'id_jasa');
    }

    // Relasi: Jasa ada di banyak DetailJasa
    public function detailJasas()
    {
        return $this->hasMany(DetailJasa::class, 'id_jasa', 'id_jasa');
    }
}
