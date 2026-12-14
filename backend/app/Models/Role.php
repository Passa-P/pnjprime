<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    protected $table = 'role';
    protected $primaryKey = 'id_role';

    protected $fillable = [
        'nama_role',
        'deskripsi',
    ];

    // Relasi: Role memiliki banyak User
    public function users()
    {
        return $this->hasMany(User::class, 'id_role', 'id_role');
    }

    // Relasi: Role memiliki banyak HakAkses
    public function hakAkses()
    {
        return $this->hasMany(HakAkses::class, 'id_role', 'id_role');
    }
}
