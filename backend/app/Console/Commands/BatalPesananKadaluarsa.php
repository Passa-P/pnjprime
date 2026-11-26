<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Pembayaran;
use App\Models\Produk;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class BatalPesananKadaluarsa extends Command
{
    protected $signature = 'pesanan:batal-kadaluarsa';
    protected $description = 'Membatalkan pesanan yang belum dibayar selama 24 jam';

    public function handle()
    {
        $batasWaktu = Carbon::now();

        // Cari pembayaran yang statusnya masih menunggu & sudah lewat batas waktu
        $pembayaranKadaluarsa = Pembayaran::with('pengajuan.detailProduks')
            ->where('status_verifikasi', 'Menunggu Pembayaran')
            ->whereNotNull('waktu_kadaluarsa')
            ->where('waktu_kadaluarsa', '<', $batasWaktu)
            ->whereDoesntHave('pengajuan.detailProduks.produk', fn ($q) =>
                $q->where('status_ketersediaan', 'ilike', '%custom%')
            )
            ->get();

        $count = 0;

        foreach ($pembayaranKadaluarsa as $pembayaran) {
            DB::transaction(function () use ($pembayaran) {
                // 1. Ubah status pembayaran jadi Dibatalkan
                $pembayaran->update(['status_verifikasi' => 'Dibatalkan']);

                // 2. Ubah status pengajuan jadi Dibatalkan
                $pengajuan = $pembayaran->pengajuan;
                if ($pengajuan) {
                    $pengajuan->update(['status_pengajuan' => 'Dibatalkan']);

                    // 3. Kembalikan stok produk
                    foreach ($pengajuan->detailProduks as $detail) {
                        Produk::where('id_produk', $detail->id_produk)->increment('kuantitas', $detail->jumlah);
                    }
                }
            });
            $count++;
        }

        $this->info("Berhasil membatalkan {$count} pesanan kadaluarsa.");
    }
}