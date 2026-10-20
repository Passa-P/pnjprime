<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DetailJasa extends Model
{
    protected $table = 'detail_jasa';
    protected $primaryKey = 'id_detail_jasa';

    protected $fillable = [
        'id_pengajuan',
        'id_jasa',
        'jumlah',
        'catatan',
    ];

    protected function casts(): array
    {
        return [
            'jumlah' => 'integer',
        ];
    }

    // Relasi: DetailJasa milik satu PengajuanLayanan
    public function pengajuanLayanan()
    {
        return $this->belongsTo(PengajuanLayanan::class, 'id_pengajuan', 'id_pengajuan');
    }

    // Relasi: DetailJasa merujuk ke satu Jasa
    public function jasa()
    {
        return $this->belongsTo(Jasa::class, 'id_jasa', 'id_jasa');
    }
}
