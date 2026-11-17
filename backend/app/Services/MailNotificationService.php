<?php

namespace App\Services;

use App\Mail\PembayaranNotificationMail;
use App\Mail\PengajuanNotificationMail;
use App\Models\Pembayaran;
use App\Models\PengajuanLayanan;
use App\Models\User;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class MailNotificationService
{
    /**
     * Kirim email pemberitahuan setiap ada pengajuan peminjaman/layanan baru
     */
    public static function kirimNotifikasiPengajuanBaru(PengajuanLayanan $pengajuan): void
    {
        try {
            $pengajuan->loadMissing([
                'user',
                'detailRuangans.ruangan',
                'detailProduks.produk',
                'detailJasas.jasa',
                'pembayaran',
            ]);

            $user = $pengajuan->user;
            if (!$user) {
                return;
            }

            // 1. Kirim notifikasi ke Gmail Admin
            $adminEmail = config('mail.admin_address') ?: env('MAIL_ADMIN_ADDRESS');
            if (!$adminEmail) {
                // Fallback cari email Super Admin / Admin RTPU dari database
                $adminUser = User::whereHas('role', function ($q) {
                    $q->whereIn('nama_role', ['Super Admin', 'Admin RTPU']);
                })->whereNotNull('email')->first();

                $adminEmail = $adminUser?->email;
            }

            if ($adminEmail && filter_var($adminEmail, FILTER_VALIDATE_EMAIL)) {
                Mail::to($adminEmail)->send(new PengajuanNotificationMail($pengajuan, $user, true));
                Log::info("[MailNotification] Notifikasi pengajuan #REQ-{$pengajuan->id_pengajuan} berhasil dikirim ke Admin ({$adminEmail}).");
            }

            // 2. Kirim notifikasi konfirmasi ke Gmail Pemohon
            if ($user->email && filter_var($user->email, FILTER_VALIDATE_EMAIL)) {
                Mail::to($user->email)->send(new PengajuanNotificationMail($pengajuan, $user, false));
                Log::info("[MailNotification] Konfirmasi pengajuan #REQ-{$pengajuan->id_pengajuan} berhasil dikirim ke Pemohon ({$user->email}).");
            }
        } catch (\Throwable $e) {
            // Catat log error tanpa menggagalkan flow transaksi pemesanan
            Log::error("[MailNotification] Gagal mengirim email pengajuan #REQ-{$pengajuan->id_pengajuan}: " . $e->getMessage());
        }
    }

    /**
     * Kirim email pemberitahuan saat ada pembayaran masuk atau status pembayaran diverifikasi
     */
    public static function kirimNotifikasiPembayaran(Pembayaran $pembayaran, bool $isStatusUpdate = false): void
    {
        try {
            $pembayaran->loadMissing([
                'pengajuanLayanan.user',
                'metodePembayaran',
            ]);

            $pengajuan = $pembayaran->pengajuanLayanan;
            $user = $pengajuan?->user;

            if (!$pengajuan || !$user) {
                return;
            }

            // 1. Kirim notifikasi ke Admin
            $adminEmail = config('mail.admin_address') ?: env('MAIL_ADMIN_ADDRESS');
            if (!$adminEmail) {
                $adminUser = User::whereHas('role', function ($q) {
                    $q->whereIn('nama_role', ['Super Admin', 'Admin RTPU']);
                })->whereNotNull('email')->first();

                $adminEmail = $adminUser?->email;
            }

            if ($adminEmail && filter_var($adminEmail, FILTER_VALIDATE_EMAIL)) {
                Mail::to($adminEmail)->send(new PembayaranNotificationMail($pembayaran, $pengajuan, $user, true));
                Log::info("[MailNotification] Notifikasi pembayaran #PAY-{$pembayaran->id_pembayaran} berhasil dikirim ke Admin ({$adminEmail}).");
            }

            // 2. Kirim notifikasi bukti/status pembayaran ke Pemohon
            if ($user->email && filter_var($user->email, FILTER_VALIDATE_EMAIL)) {
                Mail::to($user->email)->send(new PembayaranNotificationMail($pembayaran, $pengajuan, $user, false));
                Log::info("[MailNotification] Status pembayaran #PAY-{$pembayaran->id_pembayaran} berhasil dikirim ke Pemohon ({$user->email}).");
            }
        } catch (\Throwable $e) {
            Log::error("[MailNotification] Gagal mengirim email pembayaran #PAY-{$pembayaran->id_pembayaran}: " . $e->getMessage());
        }
    }
}

