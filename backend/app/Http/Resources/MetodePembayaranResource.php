<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\MetodePembayaran */
class MetodePembayaranResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id_metode_pembayaran' => $this->id_metode_pembayaran,
            'nama_metode' => $this->nama_metode,
            'keterangan' => $this->keterangan,
        ];
    }
}
