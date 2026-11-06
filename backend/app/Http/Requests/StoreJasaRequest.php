<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\PesanValidasiId;
use Illuminate\Foundation\Http\FormRequest;

class StoreJasaRequest extends FormRequest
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
            // bail: cegah query exists dijalankan dengan nilai non-angka (error di PostgreSQL).
            'id_jenis_jasa' => ['bail', 'nullable', 'integer', 'exists:jenis_jasa,id_jenis_jasa'],
            'nama_jasa' => ['required', 'string', 'max:150'],
            'deskripsi' => ['required', 'string'],
            'spesifikasi' => ['nullable', 'string'],
            'ketersediaan' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', 'string', 'max:50'],
        ];
    }
}
