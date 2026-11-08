<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Produk */
class ProdukResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id_produk' => $this->id_produk,
            'nama_produk' => $this->nama_produk,
            'jenis_produk' => $this->jenis_produk,
            'deskripsi' => $this->deskripsi,
            'spesifikasi' => $this->spesifikasi,
            'kuantitas' => $this->kuantitas,
            'harga_produk' => $this->harga_produk,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
