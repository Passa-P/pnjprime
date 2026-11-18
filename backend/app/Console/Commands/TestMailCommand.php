<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class TestMailCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'mail:test {email? : Alamat Gmail penerima untuk uji coba}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Uji coba koneksi Gmail SMTP dan pengiriman email PNJ Prime';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $targetEmail = $this->argument('email') ?: config('mail.admin_address') ?: config('mail.from.address');

        if (!$targetEmail || !filter_var($targetEmail, FILTER_VALIDATE_EMAIL)) {
            $targetEmail = $this->ask('Masukkan alamat Gmail tujuan pengujian');
        }

        $this->info("=== Pengujian Koneksi Gmail SMTP PNJ Prime ===");
        $this->line("Mailer   : " . config('mail.default'));
        $this->line("Host     : " . config('mail.mailers.smtp.host'));
        $this->line("Port     : " . config('mail.mailers.smtp.port'));
        $this->line("Username : " . config('mail.mailers.smtp.username'));
        $this->line("From     : " . config('mail.from.address') . " (" . config('mail.from.name') . ")");
        $this->line("Tujuan   : " . $targetEmail);
        $this->line("Mengirim email percobaan...");

        try {
            Mail::raw("Halo!\n\nIni adalah email uji coba dari sistem PNJ Prime.\nKoneksi Gmail SMTP berhasil dikonfigurasi dengan benar.\n\nWaktu pengiriman: " . now()->toDateTimeString(), function ($message) use ($targetEmail) {
                $message->to($targetEmail)
                        ->subject("[PNJ Prime] Uji Coba Koneksi Gmail SMTP Berhasil!");
            });

            $this->info("✔ Berhasil! Email percobaan telah berhasil dikirimkan ke {$targetEmail}.");
            return Command::SUCCESS;
        } catch (\Throwable $e) {
            $this->error("✘ Gagal mengirim email: " . $e->getMessage());
            $this->warn("\nTips untuk Gmail SMTP:");
            $this->line("1. Pastikan Anda menggunakan 'App Password' (Sandi Aplikasi) 16 karakter, BUKAN sandi akun Gmail biasa.");
            $this->line("2. Buat App Password di: Google Account > Keamanan > Verifikasi 2 Langkah > Sandi Aplikasi.");
            $this->line("3. Pastikan MAIL_MAILER=smtp, MAIL_HOST=smtp.gmail.com, MAIL_PORT=587, MAIL_ENCRYPTION=tls di file .env.");
            return Command::FAILURE;
        }
    }
}

