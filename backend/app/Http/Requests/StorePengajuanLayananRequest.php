<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\PesanValidasiId;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Carbon;

class StorePengajuanLayananRequest extends FormRequest
{
    use PesanValidasiId {
        messages as pesanDasar;
    }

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
            'keterangan' => ['nullable', 'string'],

            'produk' => ['nullable', 'array', 'required_without_all:ruangan,jasa'],
            'produk.*.id_produk' => ['bail', 'required', 'integer', 'distinct', 'exists:produk,id_produk'],
            'produk.*.jumlah' => ['required', 'integer', 'min:1', 'max:100000'],

            'ruangan' => ['nullable', 'array', 'required_without_all:produk,jasa'],
            'ruangan.*.id_ruangan' => ['bail', 'required', 'integer', 'distinct', 'exists:ruangan,id_ruangan'],
            'ruangan.*.tanggal_mulai' => ['required', 'date', 'after_or_equal:today'],
            'ruangan.*.tanggal_selesai' => ['required', 'date'],
            'ruangan.*.jumlah' => ['required', 'integer', 'min:1', 'max:1000'],
            'ruangan.*.keperluan' => ['nullable', 'string'],

            'jasa' => ['nullable', 'array', 'required_without_all:produk,ruangan'],
            'jasa.*.id_jasa' => ['bail', 'required', 'integer', 'distinct', 'exists:jasa,id_jasa'],
            'jasa.*.jumlah' => ['required', 'integer', 'min:1', 'max:1000'],
            'jasa.*.catatan' => ['nullable', 'string'],
        ];
    }

    /**
     * @return array<string, string|array<string, string>>
     */
    public function messages(): array
    {
        return array_merge($this->pesanDasar(), [
            'required_without_all' => 'Minimal satu item (produk, ruangan, atau jasa) harus diisi.',
        ]);
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            foreach ((array) $this->input('ruangan', []) as $i => $item) {
                if (! is_array($item)) {
                    continue;
                }

                $mulai = $item['tanggal_mulai'] ?? null;
                $selesai = $item['tanggal_selesai'] ?? null;
                $sudahError = $validator->errors()->hasAny([
                    "ruangan.$i.tanggal_mulai",
                    "ruangan.$i.tanggal_selesai",
                ]);

                if ($sudahError || ! $mulai || ! $selesai) {
                    continue;
                }

                if (Carbon::parse($selesai)->lt(Carbon::parse($mulai))) {
                    $validator->errors()->add(
                        "ruangan.$i.tanggal_selesai",
                        'Tanggal selesai tidak boleh lebih awal dari tanggal mulai.'
                    );
                }
            }
        });
    }
}
