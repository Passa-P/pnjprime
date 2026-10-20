<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LogPerubahanPajak extends Model
{
    protected $table = 'log_perubahan_pajak';
    protected $primaryKey = 'id_log_pajak';

    protected $fillable = [
        'id_pajak',
        'id_user',
        'aksi',
        'nilai_lama',
        'nilai_baru',
        'tanggal_perubahan',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_perubahan' => 'datetime',
        ];
    }

    // Relasi: Log milik satu Pajak
    public function pajak()
    {
        return $this->belongsTo(Pajak::class, 'id_pajak', 'id_pajak');
    }

    // Relasi: Log dicatat oleh satu User
    public function user()
    {
        return $this->belongsTo(User::class, 'id_user', 'id_user');
    }
}
