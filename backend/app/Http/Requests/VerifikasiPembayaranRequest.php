<?php

namespace App\Http\Requests;

use App\Enums\StatusPembayaran;
use App\Http\Requests\Concerns\PesanValidasiId;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class VerifikasiPembayaranRequest extends FormRequest
{
    use PesanValidasiId;

    public function authorize(): bool
    {
        // Otorisasi ditangani middleware role pada route.
        return true;
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'status' => ['required', Rule::in([
                StatusPembayaran::Lunas->value,
                StatusPembayaran::Ditolak->value,
            ])],
        ];
    }
}
