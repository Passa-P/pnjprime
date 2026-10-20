<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Jasa extends Model
{
    protected $table = 'jasa';
    protected $primaryKey = 'id_jasa';

    protected $fillable = [
        'id_jenis_jasa',
        'nama_jasa',
        'deskripsi',
        'spesifikasi',
        'ketersediaan',
        'status',
    ];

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
