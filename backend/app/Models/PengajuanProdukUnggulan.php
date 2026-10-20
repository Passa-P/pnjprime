<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PengajuanProdukUnggulan extends Model
{
    protected $table = 'pengajuan_produk_unggulan';
    protected $primaryKey = 'id_pengajuan_produk_unggulan';

    protected $fillable = [
        'id_user',
        'nama_produk',
        'deskripsi',
        'dokumen_pendukung',
        'tanggal_pengajuan',
        'status_verifikasi',
        'tanggal_verifikasi',
        'catatan_verifikasi',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_pengajuan'  => 'date',
            'tanggal_verifikasi' => 'date',
        ];
    }

    // Relasi: Pengajuan milik satu User
    public function user()
    {
        return $this->belongsTo(User::class, 'id_user', 'id_user');
    }
}
