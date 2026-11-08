<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Jasa */
class JasaResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id_jasa' => $this->id_jasa,
            'id_jenis_jasa' => $this->id_jenis_jasa,
            'jenis_jasa' => $this->whenLoaded('jenisJasa', fn () => $this->jenisJasa?->only([
                'id_jenis_jasa',
                'nama_jenis_jasa',
            ])),
            'nama_jasa' => $this->nama_jasa,
            'deskripsi' => $this->deskripsi,
            'spesifikasi' => $this->spesifikasi,
            'ketersediaan' => $this->ketersediaan,
            'status' => $this->status,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
