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
        'jam_mulai',
        'jam_selesai',
        'estimasi_datang',
        'estimasi_selesai',
        'jumlah',
        'jumlah_peserta',
        'keperluan',
        'permintaan_tambahan',
        'kode_marketing',
        'tipe_pemesan',
        'no_ktp',
        'no_npwp',
        'addons',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_mulai'   => 'date:Y-m-d',
            'tanggal_selesai' => 'date:Y-m-d',
            'jumlah'          => 'integer',
            'jumlah_peserta'  => 'integer',
            'addons'          => 'array',
        ];
    }

    public function pengajuanLayanan()
    {
        return $this->belongsTo(PengajuanLayanan::class, 'id_pengajuan', 'id_pengajuan');
    }

    public function ruangan()
    {
        return $this->belongsTo(Ruangan::class, 'id_ruangan', 'id_ruangan');
    }
}