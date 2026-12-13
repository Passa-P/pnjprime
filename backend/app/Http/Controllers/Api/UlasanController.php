<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PengajuanLayanan;
use App\Models\Ulasan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UlasanController extends Controller
{
    public function store(Request $request, $id)
    {
        $user = $request->user();
        $pengajuan = PengajuanLayanan::findOrFail($id);

        if ((int) $pengajuan->id_user !== (int) $user->id_user) {
            return response()->json(['message' => 'Bukan pesanan Anda.'], 403);
        }
        if ($pengajuan->status_pengajuan !== 'Selesai') {
            return response()->json(['message' => 'Ulasan hanya bisa dikirim untuk pesanan yang sudah selesai.'], 422);
        }
        if (Ulasan::where('id_pengajuan', $pengajuan->id_pengajuan)->exists()) {
            return response()->json(['message' => 'Pesanan ini sudah diulas.'], 422);
        }

        $validated = $request->validate([
            'rating'   => 'required|integer|between:1,5',
            'komentar' => 'nullable|string|max:1000',
        ]);

        $item = array_filter([
            'id_produk'  => DB::table('detail_produk')->where('id_pengajuan', $id)->value('id_produk'),
            'id_ruangan' => DB::table('detail_ruangan')->where('id_pengajuan', $id)->value('id_ruangan'),
            'id_jasa'    => DB::table('detail_jasa')->where('id_pengajuan', $id)->value('id_jasa'),
        ]);
        $item = $item ? array_slice($item, 0, 1, true) : [];

        $ulasan = Ulasan::create([
            'id_user'      => $user->id_user,
            'id_pengajuan' => $pengajuan->id_pengajuan,
            'rating'       => $validated['rating'],
            'komentar'     => $validated['komentar'] ?? null,
        ] + $item);

        return response()->json(['message' => 'Ulasan terkirim.', 'data' => $ulasan], 201);
    }

    public function show(Request $request, $id)
    {
        $ulasan = Ulasan::where('id_pengajuan', $id)
            ->where('id_user', $request->user()->id_user)
            ->first();

        return response()->json(['data' => $ulasan]);
    }

    public static function stats(string $kolom, $idItem): array
    {
        $rows = Ulasan::with('user:id_user,nama_user')
            ->where($kolom, $idItem)
            ->latest()
            ->get();

        $total = $rows->count();

        return [
            'average'      => $total ? (string) round($rows->avg('rating'), 1) : '0',
            'totalReviews' => (string) $total,
            'bars'         => collect([5, 4, 3, 2, 1])->map(function ($s) use ($rows, $total) {
                $count = $rows->where('rating', $s)->count();
                return [
                    'stars'      => $s,
                    'percentage' => $total ? round($count / $total * 100) : 0,
                    'count'      => $count,
                ];
            })->all(),
            'items'        => $rows->map(fn ($r) => [
                'id'      => $r->id_ulasan,
                'author'  => $r->user->nama_user ?? 'Pengguna',
                'date'    => $r->created_at->format('d M Y'),
                'rating'  => $r->rating,
                'comment' => $r->komentar ?? '',
            ])->all(),
        ];
    }
}