<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Ruangan */
class RuanganResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id_ruangan' => $this->id_ruangan,
            'nama_ruangan' => $this->nama_ruangan,
            'jenis_ruangan' => $this->jenis_ruangan,
            'lokasi' => $this->lokasi,
            'kapasitas' => $this->kapasitas,
            'deskripsi' => $this->deskripsi,
            'harga_sewa' => $this->harga_sewa,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
