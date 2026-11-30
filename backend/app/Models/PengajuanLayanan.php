<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PengajuanLayanan extends Model
{
    protected $table = 'pengajuan_layanan';
    protected $primaryKey = 'id_pengajuan';

    protected $fillable = [
        'id_user',
        'id_pajak',
        'tanggal_pengajuan',
        'jenis_pengajuan',
        'tipe_pemesanan',
        'status_pengajuan',
        'keterangan',
        'tanggal_verifikasi',
        'catatan_verifikasi',
        'nominal_pajak',
        'persentase_pajak',
        'alamat_pengiriman',
        'kode_pos',
        'id_provinsi',
        'nama_provinsi',
        'id_kota',
        'nama_kota',
        'id_kecamatan',
        'nama_kecamatan',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_pengajuan'  => 'date',
            'tanggal_verifikasi' => 'date',
            'nominal_pajak'      => 'decimal:2',
            'persentase_pajak'   => 'decimal:2',
            'biaya_tambahan'     => 'array',
            'invoice_dikirim_at' => 'datetime',
            'kontrak_disetujui_at' => 'datetime',
        ];
    }

    // Relasi: PengajuanLayanan milik satu User
    public function user()
    {
        return $this->belongsTo(User::class, 'id_user', 'id_user');
    }

    // Relasi: PengajuanLayanan menggunakan satu Pajak
    public function pajak()
    {
        return $this->belongsTo(Pajak::class, 'id_pajak', 'id_pajak');
    }

    // Relasi: PengajuanLayanan memiliki banyak DetailProduk
    public function detailProduks()
    {
        return $this->hasMany(DetailProduk::class, 'id_pengajuan', 'id_pengajuan');
    }

    // Relasi: PengajuanLayanan memiliki banyak DetailRuangan
    public function detailRuangans()
    {
        return $this->hasMany(DetailRuangan::class, 'id_pengajuan', 'id_pengajuan');
    }

    // Relasi: PengajuanLayanan memiliki banyak DetailJasa
    public function detailJasas()
    {
        return $this->hasMany(DetailJasa::class, 'id_pengajuan', 'id_pengajuan');
    }

    // Relasi: PengajuanLayanan memiliki satu Pembayaran
    public function pembayaran()
    {
        return $this->hasOne(Pembayaran::class, 'id_pengajuan', 'id_pengajuan');
    }
}
