<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HakAkses extends Model
{
    protected $table = 'hak_akses';

    // Composite primary key - tidak ada auto-increment
    public $incrementing = false;
    protected $primaryKey = null;

    protected $fillable = [
        'id_role',
        'id_fitur',
        'hak_tambah',
        'hak_ubah',
        'hak_hapus',
    ];

    protected function casts(): array
    {
        return [
            'hak_tambah' => 'boolean',
            'hak_ubah'   => 'boolean',
            'hak_hapus'  => 'boolean',
        ];
    }

    // Relasi: HakAkses milik satu Role
    public function role()
    {
        return $this->belongsTo(Role::class, 'id_role', 'id_role');
    }

    // Relasi: HakAkses milik satu Fitur
    public function fitur()
    {
        return $this->belongsTo(Fitur::class, 'id_fitur', 'id_fitur');
    }
}
