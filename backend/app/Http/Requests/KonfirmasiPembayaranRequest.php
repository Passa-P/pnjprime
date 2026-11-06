<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\PesanValidasiId;
use App\Models\MetodePembayaran;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class KonfirmasiPembayaranRequest extends FormRequest
{
    use PesanValidasiId;

    public function authorize(): bool
    {
        // Kepemilikan pengajuan dicek lewat PengajuanLayananPolicy di controller.
        return true;
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'id_pengajuan' => ['bail', 'required', 'integer', 'exists:pengajuan_layanan,id_pengajuan'],
            'id_metode_pembayaran' => [
                'bail',
                'required',
                'integer',
                Rule::exists('metode_pembayaran', 'id_metode_pembayaran')->where('status', 'Aktif'),
            ],
            'jumlah_bayar' => ['required', 'numeric', 'min:0'],
            'tanggal_bayar' => ['nullable', 'date', 'before_or_equal:today'],
            'bukti' => [
                Rule::requiredIf(fn () => ! $this->metodeTunai()),
                'nullable',
                'file',
                'mimes:jpg,jpeg,png,pdf',
                'max:2048',
            ],
        ];
    }

    /**
     * Pembayaran tunai di kasir tidak memerlukan bukti unggahan.
     */
    private function metodeTunai(): bool
    {
        $id = filter_var($this->input('id_metode_pembayaran'), FILTER_VALIDATE_INT);

        if ($id === false) {
            return false;
        }

        $nama = MetodePembayaran::query()->whereKey($id)->value('nama_metode');

        return $nama !== null && str_contains(mb_strtolower($nama), 'tunai');
    }
}
