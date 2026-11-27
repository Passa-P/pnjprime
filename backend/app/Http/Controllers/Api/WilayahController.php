<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class WilayahController extends Controller
{
    public function index(Request $request)
    {
        $query = DB::table('wilayah')
            ->select('kode as id', 'nama as name')
            ->orderBy('nama');

        if ($request->filled('parent')) {
            $query->where('parent_kode', $request->query('parent'));
        } else {
            $query->whereNull('parent_kode');
        }

        return response()->json([
            'success' => true,
            'data' => $query->get(),
        ]);
    }
}