<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Media extends Model
{
    protected $table = 'media';
    protected $primaryKey = 'id_media';

    protected $fillable = [
        'id_produk',
        'id_ruangan',
        'id_jasa',
        'nama_file',
        'tipe_file',
        'url_file',
        'ukuran_file',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'ukuran_file' => 'decimal:2',
        ];
    }

    // Relasi: Media milik satu Produk (opsional)
    public function produk()
    {
        return $this->belongsTo(Produk::class, 'id_produk', 'id_produk');
    }

    // Relasi: Media milik satu Ruangan (opsional)
    public function ruangan()
    {
        return $this->belongsTo(Ruangan::class, 'id_ruangan', 'id_ruangan');
    }

    // Relasi: Media milik satu Jasa (opsional)
    public function jasa()
    {
        return $this->belongsTo(Jasa::class, 'id_jasa', 'id_jasa');
    }
}
