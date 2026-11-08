<?php

namespace App\Http\Requests;

class UpdateProdukRequest extends StoreProdukRequest
{
    /**
     * Update parsial: setiap field boleh tidak dikirim, tetapi bila dikirim tetap divalidasi.
     *
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return collect(parent::rules())
            ->map(fn (array $rule) => ['sometimes', ...$rule])
            ->all();
    }
}
