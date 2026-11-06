<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Pembayaran */
class PembayaranResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id_pembayaran' => $this->id_pembayaran,
            'id_pengajuan' => $this->id_pengajuan,
            'metode' => $this->whenLoaded('metodePembayaran', fn () => $this->metodePembayaran?->only([
                'id_metode_pembayaran',
                'nama_metode',
            ])),
            'jumlah_bayar' => $this->jumlah_bayar,
            'tanggal_bayar' => $this->tanggal_bayar?->toDateString(),
            'status_verifikasi' => $this->status_verifikasi,
            // Kolom di database bernama tanggal_veifikasi (typo di migration), API memakai nama yang benar.
            'tanggal_verifikasi' => $this->tanggal_veifikasi?->toDateString(),
            'bukti_url' => $this->bukti_pembayaran
                ? url("/api/pembayaran/{$this->id_pengajuan}/bukti")
                : null,
            'pengajuan' => $this->whenLoaded('pengajuanLayanan', fn () => [
                'id_pengajuan' => $this->pengajuanLayanan?->id_pengajuan,
                'jenis_pengajuan' => $this->pengajuanLayanan?->jenis_pengajuan,
                'pelanggan' => $this->pengajuanLayanan?->user?->only(['id_user', 'nama_user', 'email']),
            ]),
        ];
    }
}
