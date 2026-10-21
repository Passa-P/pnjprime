<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DetailRuangan extends Model
{
    protected $table = 'detail_ruangan';
    protected $primaryKey = 'id_detail_ruangan';

    protected $fillable = [
        'id_pengajuan',
        'id_ruangan',
        'tanggal_mulai',
        'tanggal_selesai',
        'jumlah',
        'keperluan',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_mulai'   => 'date',
            'tanggal_selesai' => 'date',
            'jumlah'          => 'integer',
        ];
    }

    // Relasi: DetailRuangan milik satu PengajuanLayanan
    public function pengajuanLayanan()
    {
        return $this->belongsTo(PengajuanLayanan::class, 'id_pengajuan', 'id_pengajuan');
    }

    // Relasi: DetailRuangan merujuk ke satu Ruangan
    public function ruangan()
    {
        return $this->belongsTo(Ruangan::class, 'id_ruangan', 'id_ruangan');
    }
}
