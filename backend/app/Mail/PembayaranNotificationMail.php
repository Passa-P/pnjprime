<?php

namespace App\Mail;

use App\Models\Pembayaran;
use App\Models\PengajuanLayanan;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PembayaranNotificationMail extends Mailable
{
    use Queueable, SerializesModels;

    public Pembayaran $pembayaran;
    public PengajuanLayanan $pengajuan;
    public User $user;
    public bool $isForAdmin;

    public function __construct(Pembayaran $pembayaran, PengajuanLayanan $pengajuan, User $user, bool $isForAdmin = false)
    {
        $this->pembayaran = $pembayaran;
        $this->pengajuan = $pengajuan;
        $this->user = $user;
        $this->isForAdmin = $isForAdmin;
    }

    public function envelope(): Envelope
    {
        $status = $this->pembayaran->status_verifikasi ?? 'Menunggu Verifikasi';
        $subject = $this->isForAdmin
            ? "[PNJ Prime] Notifikasi Pembayaran Masuk #PAY-" . sprintf('%05d', $this->pembayaran->id_pembayaran) . " - " . ($this->user->nama_user ?? 'User')
            : "[PNJ Prime] Status Pembayaran ({$status}) #PAY-" . sprintf('%05d', $this->pembayaran->id_pembayaran);

        return new Envelope(
            subject: $subject,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.pembayaran',
            with: [
                'pembayaran' => $this->pembayaran,
                'pengajuan'  => $this->pengajuan,
                'user'       => $this->user,
                'isForAdmin' => $this->isForAdmin,
            ],
        );
    }
}

