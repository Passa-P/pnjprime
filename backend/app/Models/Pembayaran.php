<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pembayaran extends Model
{
    use HasFactory;

    protected $table = 'pembayaran';
    protected $primaryKey = 'id_pembayaran';

    protected $fillable = [
        'id_pengajuan',
        'id_metode_pembayaran',
        'tipe_alur',
        'jumlah_bayar',
        'waktu_kadaluarsa', // 👈 Pastikan ini ada
        'tanggal_bayar',
        'bukti_pembayaran',
        'payment_gateway_url',
        'payment_gateway_token',
        'status_verifikasi',
        'va_number',        // 👈 DITAMBAH
        'tanggal_veifikasi', // sesuai typo di migration Anda
    ];

    protected function casts(): array
    {
        return [
            'jumlah_bayar'      => 'decimal:2',
            'waktu_kadaluarsa'  => 'datetime', // 👈 Tambahkan ini agar format tanggal valid di Frontend
            'tanggal_bayar'     => 'date',
            'tanggal_veifikasi' => 'date',
        ];
    }

    // Relasi: Pembayaran milik satu PengajuanLayanan
    public function pengajuan()
    {
        return $this->belongsTo(PengajuanLayanan::class, 'id_pengajuan', 'id_pengajuan');
    }

    // Alias: dipakai PembayaranController::verifikasi()
    public function pengajuanLayanan()
    {
        return $this->pengajuan();
    }

    // Relasi: Pembayaran menggunakan satu MetodePembayaran
    public function metodePembayaran()
    {
        return $this->belongsTo(MetodePembayaran::class, 'id_metode_pembayaran', 'id_metode_pembayaran');
    }
}