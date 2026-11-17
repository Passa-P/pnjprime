<?php

namespace App\Mail;

use App\Models\PengajuanLayanan;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PengajuanNotificationMail extends Mailable
{
    use Queueable, SerializesModels;

    public PengajuanLayanan $pengajuan;
    public User $user;
    public bool $isForAdmin;

    public function __construct(PengajuanLayanan $pengajuan, User $user, bool $isForAdmin = false)
    {
        $this->pengajuan = $pengajuan;
        $this->user = $user;
        $this->isForAdmin = $isForAdmin;
    }

    public function envelope(): Envelope
    {
        $subject = $this->isForAdmin
            ? "[PNJ Prime] Pengajuan Baru Masuk #REQ-" . sprintf('%05d', $this->pengajuan->id_pengajuan) . " - " . ($this->user->nama_user ?? 'User')
            : "[PNJ Prime] Konfirmasi Pengajuan Layanan #REQ-" . sprintf('%05d', $this->pengajuan->id_pengajuan);

        return new Envelope(
            subject: $subject,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.pengajuan_baru',
            with: [
                'pengajuan'  => $this->pengajuan,
                'user'       => $this->user,
                'isForAdmin' => $this->isForAdmin,
            ],
        );
    }
}

