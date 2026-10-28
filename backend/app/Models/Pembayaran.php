<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pembayaran extends Model
{
    protected $table = 'pembayaran';
    protected $primaryKey = 'id_pembayaran';

    protected $fillable = [
        'id_pengajuan',
        'id_metode_pembayaran',
        'tipe_alur',
        'jumlah_bayar',
        'tanggal_bayar',
        'bukti_pembayaran',
        'payment_gateway_url',
        'payment_gateway_token',
        'status_verifikasi',
        'tanggal_veifikasi', // sesuai typo di migration
    ];

    protected function casts(): array
    {
        return [
            'jumlah_bayar'      => 'decimal:2',
            'tanggal_bayar'     => 'date',
            'tanggal_veifikasi' => 'date',
        ];
    }

    // Relasi: Pembayaran milik satu PengajuanLayanan
    public function pengajuanLayanan()
    {
        return $this->belongsTo(PengajuanLayanan::class, 'id_pengajuan', 'id_pengajuan');
    }

    // Relasi: Pembayaran menggunakan satu MetodePembayaran
    public function metodePembayaran()
    {
        return $this->belongsTo(MetodePembayaran::class, 'id_metode_pembayaran', 'id_metode_pembayaran');
    }
}
