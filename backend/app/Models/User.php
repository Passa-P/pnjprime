<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $table = 'user';
    protected $primaryKey = 'id_user';

    protected $fillable = [
        'id_role',
        'jurusan',
        'nim_nip',
        'nama_user',
        'email',
        'password',
        'no_telp',
        'alamat',
        'no_ktp',
        'no_npwp',
        'foto_ktp',
        'foto_npwp',
        'status',
    ];

    protected $hidden = [
        'password',
    ];

    protected function casts(): array
    {
        return [
            'password' => 'hashed',
        ];
    }

    // Relasi: User milik satu Role
    public function role()
    {
        return $this->belongsTo(Role::class, 'id_role', 'id_role');
    }

    // Relasi: User memiliki banyak PengajuanLayanan
    public function pengajuanLayanan()
    {
        return $this->hasMany(PengajuanLayanan::class, 'id_user', 'id_user');
    }

    // Relasi: User memiliki banyak PengajuanProdukUnggulan
    public function pengajuanProdukUnggulan()
    {
        return $this->hasMany(PengajuanProdukUnggulan::class, 'id_user', 'id_user');
    }

    // Relasi: User memiliki banyak LogPerubahanPajak
    public function logPerubahanPajak()
    {
        return $this->hasMany(LogPerubahanPajak::class, 'id_user', 'id_user');
    }

    // Relasi: User (Admin Pengelola / P3M) memiliki banyak Produk
    public function produks()
    {
        return $this->hasMany(Produk::class, 'id_user', 'id_user');
    }

    // Relasi: User (Admin Pengelola / P3M) memiliki banyak Ruangan
    public function ruangans()
    {
        return $this->hasMany(Ruangan::class, 'id_user', 'id_user');
    }

    // Relasi: User (Admin Pengelola / P3M) memiliki banyak Jasa
    public function jasas()
    {
        return $this->hasMany(Jasa::class, 'id_user', 'id_user');
    }

    /**
     * Memeriksa apakah user memiliki role tertentu
     */
    public function hasRole(string|array $roles): bool
    {
        if (!$this->role) {
            return false;
        }

        if (is_array($roles)) {
            return in_array($this->role->nama_role, $roles);
        }

        return $this->role->nama_role === $roles;
    }

    /**
     * Mengambil daftar kode fitur dan hak aksesnya untuk user ini
     */
    public function getPermissions(): array
    {
        if (!$this->role) {
            return [];
        }

        $hakAksesList = HakAkses::with('fitur')
            ->where('id_role', $this->id_role)
            ->get();

        $permissions = [];
        foreach ($hakAksesList as $ha) {
            if ($ha->fitur) {
                $permissions[$ha->fitur->kode_fitur] = [
                    'tambah' => (bool)$ha->hak_tambah,
                    'ubah'   => (bool)$ha->hak_ubah,
                    'hapus'  => (bool)$ha->hak_hapus,
                ];
            }
        }

        return $permissions;
    }
}
