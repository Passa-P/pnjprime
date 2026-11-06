<?php

namespace App\Enums;

/**
 * Nilai kolom pembayaran.status_verifikasi.
 */
enum StatusPembayaran: string
{
    case Menunggu = 'Menunggu Verifikasi';
    case Lunas = 'Lunas';
    case Ditolak = 'Ditolak';
}
