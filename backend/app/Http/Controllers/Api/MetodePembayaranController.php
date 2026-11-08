<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\MetodePembayaranResource;
use App\Models\MetodePembayaran;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class MetodePembayaranController extends Controller
{
    /**
     * Daftar metode pembayaran aktif. Jumlahnya kecil, jadi tidak dipaginasi.
     */
    public function index(): AnonymousResourceCollection
    {
        $metode = MetodePembayaran::query()
            ->where('status', 'Aktif')
            ->orderBy('nama_metode')
            ->get();

        return MetodePembayaranResource::collection($metode);
    }
}
