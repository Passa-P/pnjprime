<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Media;
use App\Models\Ruangan;
use Illuminate\Http\Request;

class RuanganController extends Controller
{
    /**
     * UC-14: Menampilkan Daftar Ruangan & Fasilitas (Publik / Customer & Filter Seller)
     */
    public function index(Request $request)
    {
        $query = Ruangan::with([
            'user:id_user,nama_user,email,jurusan',
            'medias',
        ]);

        $user = $request->user('sanctum');

        if ($request->boolean('mine') && $user) {
            $query->where('id_user', $user->id_user);
            if ($request->filled('status_verifikasi')) {
                $query->where('status_verifikasi', $request->query('status_verifikasi'));
            }
        } elseif ($request->filled('status_verifikasi')) {
            if ($user && in_array(strtolower($user->role->nama_role ?? ''), ['admin rtpu', 'super admin', 'pimpinan rtpu'])) {
                $query->where('status_verifikasi', $request->query('status_verifikasi'));
            } else {
                $query->where('status_verifikasi', 'disetujui');
            }
        } else {
            $query->where('status_verifikasi', 'disetujui');
        }

        // Filter berdasarkan jenis ruangan
        if ($request->filled('jenis_ruangan')) {
            $query->where('jenis_ruangan', $request->query('jenis_ruangan'));
        }

        // Filter lokasi
        if ($request->filled('lokasi')) {
            $query->where('lokasi', 'like', "%{$request->query('lokasi')}%");
        }

        // Filter kapasitas minimum
        if ($request->filled('min_kapasitas')) {
            $query->where('kapasitas', '>=', (int)$request->query('min_kapasitas'));
        }

        // Pencarian nama ruangan / deskripsi
        if ($request->filled('search')) {
            $search = $request->query('search');
            $query->where(function ($q) use ($search) {
                $q->where('nama_ruangan', 'like', "%{$search}%")
                  ->orWhere('deskripsi', 'like', "%{$search}%")
                  ->orWhere('lokasi', 'like', "%{$search}%");
            });
        }

        $perPage = (int)$request->query('per_page', 12);
        $data = $query->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json([
            'success' => true,
            'message' => 'Daftar fasilitas ruangan berhasil diambil.',
            'data'    => $data,
        ]);
    }

    /**
     * UC-14: Menampilkan Detail Ruangan
     */
    public function show($id)
    {
        $ruangan = Ruangan::with([
            'user:id_user,nama_user,email,jurusan,no_telp',
            'medias',
        ])->find($id);

        if (!$ruangan) {
            return response()->json([
                'success' => false,
                'message' => 'Data ruangan tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data'    => $ruangan,
        ]);
    }

    /**
     * UC-14: Menambahkan Ruangan Baru (Admin RTPU, Admin Pengelola, Admin P3M, Super Admin)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_ruangan'  => 'required|string|max:150',
            'jenis_ruangan' => 'nullable|string|max:100',
            'lokasi'        => 'nullable|string|max:255',
            'kapasitas'     => 'nullable|integer|min:1',
            'deskripsi'     => 'nullable|string',
            'harga_sewa'    => 'required|numeric|min:0',
            'id_media'      => 'nullable|exists:media,id_media',
        ]);

        $user = $request->user();
        $userRole = strtolower($user->role->nama_role ?? '');

        $isGlobalAdmin = in_array($userRole, ['admin rtpu', 'super admin']);
        $statusVerifikasi = $isGlobalAdmin ? 'disetujui' : 'menunggu_verifikasi';
        $tanggalVerifikasi = $isGlobalAdmin ? now()->toDateString() : null;

        $ruangan = Ruangan::create([
            'id_user'            => $user->id_user,
            'nama_ruangan'       => $validated['nama_ruangan'],
            'jenis_ruangan'      => $validated['jenis_ruangan'] ?? 'Ruang Rapat/Lab',
            'lokasi'             => $validated['lokasi'] ?? null,
            'kapasitas'          => $validated['kapasitas'] ?? null,
            'deskripsi'          => $validated['deskripsi'] ?? null,
            'harga_sewa'         => $validated['harga_sewa'],
            'status_verifikasi'  => $statusVerifikasi,
            'tanggal_verifikasi' => $tanggalVerifikasi,
        ]);

        if (!empty($validated['id_media'])) {
            Media::where('id_media', $validated['id_media'])->update(['id_ruangan' => $ruangan->id_ruangan]);
        }

        return response()->json([
            'success' => true,
            'message' => $isGlobalAdmin 
                ? 'Ruangan berhasil ditambahkan dan langsung aktif di katalog.'
                : 'Ruangan berhasil diajukan dan menunggu verifikasi dari Pimpinan RTPU.',
            'data'    => $ruangan->load(['user:id_user,nama_user,jurusan', 'medias']),
        ], 201);
    }

    /**
     * UC-14: Mengubah Data Ruangan (Admin RTPU atau Pemilik Ruangan)
     */
    public function update(Request $request, $id)
    {
        $ruangan = Ruangan::find($id);

        if (!$ruangan) {
            return response()->json([
                'success' => false,
                'message' => 'Data ruangan tidak ditemukan.',
            ], 404);
        }

        $user = $request->user();
        $userRole = strtolower($user->role->nama_role ?? '');
        $isGlobalAdmin = in_array($userRole, ['admin rtpu', 'super admin']);

        if (!$isGlobalAdmin && $ruangan->id_user !== $user->id_user) {
            return response()->json([
                'success' => false,
                'message' => 'Akses ditolak. Anda hanya dapat mengubah ruangan milik unit Anda.',
            ], 403);
        }

        $validated = $request->validate([
            'nama_ruangan'  => 'sometimes|required|string|max:150',
            'jenis_ruangan' => 'nullable|string|max:100',
            'lokasi'        => 'nullable|string|max:255',
            'kapasitas'     => 'nullable|integer|min:1',
            'deskripsi'     => 'nullable|string',
            'harga_sewa'    => 'sometimes|required|numeric|min:0',
            'id_media'      => 'nullable|exists:media,id_media',
        ]);

        $ruangan->fill($validated);

        if (!$isGlobalAdmin) {
            $ruangan->status_verifikasi = 'menunggu_verifikasi';
            $ruangan->tanggal_verifikasi = null;
            $ruangan->catatan_verifikasi = null;
        }

        $ruangan->save();

        if (!empty($validated['id_media'])) {
            Media::where('id_media', $validated['id_media'])->update(['id_ruangan' => $ruangan->id_ruangan]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Data ruangan berhasil diperbarui.',
            'data'    => $ruangan->load(['user:id_user,nama_user,jurusan', 'medias']),
        ]);
    }

    /**
     * UC-14: Menghapus Ruangan
     */
    public function destroy(Request $request, $id)
    {
        $ruangan = Ruangan::find($id);

        if (!$ruangan) {
            return response()->json([
                'success' => false,
                'message' => 'Data ruangan tidak ditemukan.',
            ], 404);
        }

        $user = $request->user();
        $userRole = strtolower($user->role->nama_role ?? '');
        $isGlobalAdmin = in_array($userRole, ['admin rtpu', 'super admin']);

        if (!$isGlobalAdmin && $ruangan->id_user !== $user->id_user) {
            return response()->json([
                'success' => false,
                'message' => 'Akses ditolak. Anda hanya dapat menghapus ruangan milik unit Anda.',
            ], 403);
        }

        if ($ruangan->detailRuangans()->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Ruangan tidak dapat dihapus karena sudah memiliki riwayat transaksi/reservasi.',
            ], 422);
        }

        $ruangan->delete();

        return response()->json([
            'success' => true,
            'message' => 'Ruangan berhasil dihapus.',
        ]);
    }

    /**
     * Daftar Ruangan yang Butuh Verifikasi untuk Pimpinan RTPU
     */
    public function indexPimpinan(Request $request)
    {
        $query = Ruangan::with([
            'user:id_user,nama_user,email,jurusan',
            'medias',
        ]);

        if ($request->filled('status_verifikasi')) {
            $query->where('status_verifikasi', $request->query('status_verifikasi'));
        }

        if ($request->filled('search')) {
            $search = $request->query('search');
            $query->where(function ($q) use ($search) {
                $q->where('nama_ruangan', 'like', "%{$search}%")
                  ->orWhere('lokasi', 'like', "%{$search}%");
            });
        }

        $data = $query->orderBy('created_at', 'desc')->paginate($request->query('per_page', 10));

        return response()->json([
            'success' => true,
            'message' => 'Daftar permohonan ruangan untuk Pimpinan RTPU berhasil diambil.',
            'data'    => $data,
        ]);
    }

    /**
     * Memverifikasi Ruangan (Pimpinan RTPU)
     */
    public function verifikasi(Request $request, $id)
    {
        $ruangan = Ruangan::find($id);

        if (!$ruangan) {
            return response()->json([
                'success' => false,
                'message' => 'Data ruangan tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'status_verifikasi'  => 'required|in:disetujui,ditolak,revisi',
            'catatan_verifikasi' => 'nullable|string',
        ]);

        $ruangan->update([
            'status_verifikasi'  => $validated['status_verifikasi'],
            'catatan_verifikasi' => $validated['catatan_verifikasi'] ?? null,
            'tanggal_verifikasi' => now()->toDateString(),
        ]);

        return response()->json([
            'success' => true,
            'message' => "Ruangan berhasil diverifikasi dengan status '{$validated['status_verifikasi']}'.",
            'data'    => $ruangan->load(['user:id_user,nama_user,jurusan', 'medias']),
        ]);
    }
}
