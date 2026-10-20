<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JenisJasa extends Model
{
    protected $table = 'jenis_jasa';
    protected $primaryKey = 'id_jenis_jasa';

    protected $fillable = [
        'nama_jenis_jasa',
    ];

    // Relasi: JenisJasa memiliki banyak Jasa
    public function jasas()
    {
        return $this->hasMany(Jasa::class, 'id_jenis_jasa', 'id_jenis_jasa');
    }
}
