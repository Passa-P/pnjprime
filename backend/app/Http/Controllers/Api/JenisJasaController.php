<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\JenisJasa;
use Illuminate\Http\Request;

class JenisJasaController extends Controller
{
    /**
     * Mengambil daftar master kategori/jenis jasa
     */
    public function index()
    {
        $data = JenisJasa::withCount('jasas')->orderBy('nama_jenis_jasa')->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar jenis jasa berhasil diambil.',
            'data'    => $data,
        ]);
    }
}
