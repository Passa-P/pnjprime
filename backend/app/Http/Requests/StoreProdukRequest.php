<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\PesanValidasiId;
use Illuminate\Foundation\Http\FormRequest;

class StoreProdukRequest extends FormRequest
{
    use PesanValidasiId;

    public function authorize(): bool
    {
        // Otorisasi ditangani middleware role pada route.
        return true;
    }

    /**
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return [
            'nama_produk' => ['required', 'string', 'max:150'],
            'jenis_produk' => ['nullable', 'string', 'max:100'],
            'deskripsi' => ['nullable', 'string'],
            'spesifikasi' => ['nullable', 'string'],
            'kuantitas' => ['nullable', 'integer', 'min:0'],
            'harga_produk' => ['required', 'numeric', 'min:0', 'max:9999999999999'],
        ];
    }
}
