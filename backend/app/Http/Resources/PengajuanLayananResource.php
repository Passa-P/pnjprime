<?php

namespace App\Http\Resources;

use App\Services\PengajuanLayananService;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Carbon;

/** @mixin \App\Models\PengajuanLayanan */
class PengajuanLayananResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $service = app(PengajuanLayananService::class);
        $biayaSiap = $this->relationLoaded('detailProduks') && $this->relationLoaded('detailRuangans');
        $itemSiap = $biayaSiap && $this->relationLoaded('detailJasas');

        return [
            'id_pengajuan' => $this->id_pengajuan,
            'tanggal_pengajuan' => $this->tanggal_pengajuan?->toDateString(),
            'jenis_pengajuan' => $this->jenis_pengajuan,
            'status_pengajuan' => $this->status_pengajuan,
            'keterangan' => $this->keterangan,
            'tanggal_verifikasi' => $this->tanggal_verifikasi?->toDateString(),
            'catatan_verifikasi' => $this->catatan_verifikasi,
            'pelanggan' => $this->whenLoaded('user', fn () => $this->user?->only([
                'id_user',
                'nama_user',
                'email',
            ])),
            'pajak' => $this->whenLoaded('pajak', fn () => $this->pajak?->only([
                'id_pajak',
                'nama_pajak',
            ])),
            'biaya' => $this->when($biayaSiap, fn () => $service->ringkasan($this->resource)),
            'item' => $this->when($itemSiap, fn () => [
                'produk' => $this->detailProduks->map(fn ($d) => [
                    'id_produk' => $d->id_produk,
                    'nama' => $d->nama_item ?? null,
                    'jumlah' => $d->jumlah,
                    'harga_saat_pesan' => $d->harga_saat_pesan,
                    'subtotal' => $service->biayaProduk($d),
                ])->values(),
                'ruangan' => $this->detailRuangans->map(fn ($d) => [
                    'id_ruangan' => $d->id_ruangan,
                    'nama' => $d->nama_item ?? null,
                    'tanggal_mulai' => Carbon::parse($d->tanggal_mulai)->toDateString(),
                    'tanggal_selesai' => Carbon::parse($d->tanggal_selesai)->toDateString(),
                    'jumlah_hari' => $service->jumlahHari($d),
                    'jumlah' => $d->jumlah,
                    'keperluan' => $d->keperluan,
                    'harga_saat_pesan' => $d->harga_saat_pesan,
                    'subtotal' => $service->biayaRuangan($d),
                ])->values(),
                'jasa' => $this->detailJasas->map(fn ($d) => [
                    'id_jasa' => $d->id_jasa,
                    'nama' => $d->nama_item ?? null,
                    'jumlah' => $d->jumlah,
                    'catatan' => $d->catatan,
                ])->values(),
            ]),
            'pembayaran' => $this->whenLoaded(
                'pembayaran',
                fn () => $this->pembayaran ? new PembayaranResource($this->pembayaran) : null
            ),
        ];
    }
}
