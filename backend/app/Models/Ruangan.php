<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ruangan extends Model
{
    protected $table = 'ruangan';
    protected $primaryKey = 'id_ruangan';

    protected $fillable = [
        'id_user',
        'nama_ruangan',
        'jenis_ruangan',
        'lokasi',
        'kapasitas',
        'deskripsi',
        'harga_sewa',
        'durasi_sewa',
        'fasilitas',
        'id_pajak',
        'video_link',
        'status_verifikasi',
        'tanggal_verifikasi',
        'catatan_verifikasi',
    ];

    protected function casts(): array
    {
        return [
            'kapasitas'          => 'integer',
            'harga_sewa'         => 'decimal:2',
            'tanggal_verifikasi' => 'date',
            'fasilitas'          => 'array',
        ];
    }

    // Relasi: item katalog memakai satu Pajak
    public function pajak()
    {
        return $this->belongsTo(Pajak::class, 'id_pajak', 'id_pajak');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'id_user', 'id_user');
    }

    public function medias()
    {
        return $this->hasMany(Media::class, 'id_ruangan', 'id_ruangan');
    }

    public function detailRuangans()
    {
        return $this->hasMany(DetailRuangan::class, 'id_ruangan', 'id_ruangan');
    }
}