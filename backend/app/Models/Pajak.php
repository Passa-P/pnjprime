<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pajak extends Model
{
    protected $table = 'pajak';
    protected $primaryKey = 'id_pajak';

    protected $fillable = [
        'nama_pajak',
        'persentase_pajak',
        'batas_nominal',
        'dasar_regulasi',
        'tanggal_berlaku',
        'tanggal_berakhir',
        'status_aktif',
    ];

    protected function casts(): array
    {
        return [
            'persentase_pajak' => 'decimal:2',
            'batas_nominal'    => 'decimal:2',
            'tanggal_berlaku'  => 'date',
            'tanggal_berakhir' => 'date',
        ];
    }

    // Relasi: Pajak memiliki banyak LogPerubahanPajak
    public function logPerubahanPajak()
    {
        return $this->hasMany(LogPerubahanPajak::class, 'id_pajak', 'id_pajak');
    }

    // Relasi: Pajak digunakan di banyak PengajuanLayanan
    public function pengajuanLayanan()
    {
        return $this->hasMany(PengajuanLayanan::class, 'id_pajak', 'id_pajak');
    }
}
