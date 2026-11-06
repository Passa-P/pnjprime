<?php

namespace App\Http\Requests;

use App\Enums\StatusPengajuan;
use App\Http\Requests\Concerns\PesanValidasiId;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class VerifikasiPengajuanLayananRequest extends FormRequest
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
        $perluCatatan = [StatusPengajuan::Ditolak->value, StatusPengajuan::Revisi->value];

        return [
            'status' => ['required', Rule::in([
                StatusPengajuan::Disetujui->value,
                StatusPengajuan::Ditolak->value,
                StatusPengajuan::Revisi->value,
            ])],
            'catatan' => [
                Rule::requiredIf(fn () => in_array($this->input('status'), $perluCatatan, true)),
                'nullable',
                'string',
                'max:1000',
            ],
            // Admin dapat mengganti tarif pajak (misalnya Bebas PPN) saat menyetujui.
            'id_pajak' => ['bail', 'nullable', 'integer', 'exists:pajak,id_pajak'],
        ];
    }
}
