<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\PesanValidasiId;
use Illuminate\Foundation\Http\FormRequest;

class StoreRuanganRequest extends FormRequest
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
            'nama_ruangan' => ['required', 'string', 'max:150'],
            'jenis_ruangan' => ['nullable', 'string', 'max:100'],
            'lokasi' => ['nullable', 'string', 'max:255'],
            'kapasitas' => ['nullable', 'integer', 'min:1'],
            'deskripsi' => ['nullable', 'string'],
            'harga_sewa' => ['required', 'numeric', 'min:0', 'max:9999999999999'],
        ];
    }
}
