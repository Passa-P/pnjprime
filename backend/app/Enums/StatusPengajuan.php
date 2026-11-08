<?php

namespace App\Enums;

/**
 * Nilai kolom pengajuan_layanan.status_pengajuan.
 * Ubah di sini saja bila tim sepakat memakai istilah lain.
 */
enum StatusPengajuan: string
{
    case Menunggu = 'Menunggu Verifikasi';
    case Disetujui = 'Disetujui';
    case Ditolak = 'Ditolak';
    case Revisi = 'Perlu Revisi';
}
