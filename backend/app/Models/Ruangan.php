<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ruangan extends Model
{
    protected $table = 'ruangan';
    protected $primaryKey = 'id_ruangan';

    protected $fillable = [
        'nama_ruangan',
        'jenis_ruangan',
        'lokasi',
        'kapasitas',
        'deskripsi',
        'harga_sewa',
    ];

    protected function casts(): array
    {
        return [
            'kapasitas'  => 'integer',
            'harga_sewa' => 'decimal:2',
        ];
    }

    // Relasi: Ruangan memiliki banyak Media
    public function medias()
    {
        return $this->hasMany(Media::class, 'id_ruangan', 'id_ruangan');
    }

    // Relasi: Ruangan ada di banyak DetailRuangan
    public function detailRuangans()
    {
        return $this->hasMany(DetailRuangan::class, 'id_ruangan', 'id_ruangan');
    }
}
