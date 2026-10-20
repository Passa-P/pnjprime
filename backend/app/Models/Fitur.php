<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Fitur extends Model
{
    protected $table = 'fitur';
    protected $primaryKey = 'id_fitur';

    protected $fillable = [
        'id_modul',
        'nama_fitur',
        'kode_fitur',
        'status',
    ];

    // Relasi: Fitur milik satu Modul
    public function modul()
    {
        return $this->belongsTo(Modul::class, 'id_modul', 'id_modul');
    }

    // Relasi: Fitur memiliki banyak HakAkses
    public function hakAkses()
    {
        return $this->hasMany(HakAkses::class, 'id_fitur', 'id_fitur');
    }
}
