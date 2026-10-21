<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Modul extends Model
{
    protected $table = 'modul';
    protected $primaryKey = 'id_modul';

    protected $fillable = [
        'nama_modul',
        'deskripsi',
        'status',
    ];

    // Relasi: Modul memiliki banyak Fitur
    public function fiturs()
    {
        return $this->hasMany(Fitur::class, 'id_modul', 'id_modul');
    }
}
