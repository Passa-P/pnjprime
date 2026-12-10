<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Jasa;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class JasaController extends Controller
{
    // =========================================================
    // HELPER — dipakai store() & update()
    // =========================================================

    private function simpanFile(UploadedFile $file, Jasa $jasa, string $tipe): void
    {
        $originalName = $file->getClientOriginalName();

        // Hindari tabrakan nama file
        if (Storage::disk('public')->exists('jasa/' . $originalName)) {
            $nameWithoutExt = pathinfo($originalName, PATHINFO_FILENAME);
            $ext            = $file->getClientOriginalExtension();
            $originalName   = $nameWithoutExt . '-' . time() . '-' . uniqid() . '.' . $ext;
        }

        $path = $file->storeAs('jasa', $originalName, 'public');

        Media::create([
            'id_jasa'     => $jasa->id_jasa,
            'nama_file'   => $originalName,
            'tipe_file'   => $tipe,               // 'image' | 'video'
            'url_file'    => 'storage/' . $path,
            'ukuran_file' => $file->getSize(),
        ]);
    }

    private function simpanMedia(Request $request, Jasa $jasa): void
    {
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $imageFile) {
                $this->simpanFile($imageFile, $jasa, 'image');
            }
        }

        if ($request->hasFile('video')) {
            $this->simpanFile($request->file('video'), $jasa, 'video');
        }
    }

    // =========================================================
    // UC-13: Menampilkan Katalog Jasa (Publik / Customer & Filter Seller)
    // =========================================================
    public function index(Request $request)
    {
        $query = Jasa::with([
            'jenisJasa:id_jenis_jasa,nama_jenis_jasa',
            'user:id_user,nama_user,email,jurusan',
            'medias',
        ]);

        $user = $request->user('sanctum');

        // Jika seller/pengelola ingin melihat komoditas miliknya sendiri
        if ($request->boolean('mine') && $user) {
            $query->where('id_user', $user->id_user);
            if ($request->filled('status_verifikasi')) {
                $query->where('status_verifikasi', $request->query('status_verifikasi'));
            }
        } elseif ($request->filled('status_verifikasi')) {
            // Jika ada filter eksplisit status verifikasi (misal Admin RTPU/Super Admin)
            if ($user && in_array(strtolower($user->role->nama_role ?? ''), ['admin rtpu', 'super admin', 'pimpinan rtpu'])) {
                $query->where('status_verifikasi', $request->query('status_verifikasi'));
            } else {
                $query->where('status_verifikasi', 'disetujui');
            }
        } else {
            // Default untuk publik/customer: hanya yang telah disetujui
            $query->where('status_verifikasi', 'disetujui');
        }

        // Filter berdasarkan jenis_jasa
        if ($request->filled('id_jenis_jasa')) {
            $query->where('id_jenis_jasa', $request->query('id_jenis_jasa'));
        }

        // Filter ketersediaan / status aktif
        if ($request->filled('ketersediaan')) {
            $query->where('ketersediaan', $request->query('ketersediaan'));
        }

        // Pencarian nama jasa / deskripsi / spesifikasi
        if ($request->filled('search')) {
            $search = $request->query('search');
            $query->where(function ($q) use ($search) {
                $q->where('nama_jasa', 'like', "%{$search}%")
                  ->orWhere('deskripsi', 'like', "%{$search}%")
                  ->orWhere('spesifikasi', 'like', "%{$search}%");
            });
        }

        $perPage = (int)$request->query('per_page', 12);
        $data = $query->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json([
            'success' => true,
            'message' => 'Daftar jasa berhasil diambil.',
            'data'    => $data,
        ]);
    }

    // =========================================================
    // UC-13: Menampilkan Detail Jasa
    // =========================================================
    public function show($id)
    {
        $jasa = Jasa::with([
            'jenisJasa',
            'user:id_user,nama_user,email,jurusan,no_telp',
            'medias',
        ])->find($id);

        if (!$jasa) {
            return response()->json([
                'success' => false,
                'message' => 'Data jasa tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data'    => $jasa,
        ]);
    }

    // =========================================================
    // UC-13: Menambahkan Jasa Baru
    // =========================================================
    public function store(Request $request)
    {
        $validated = $request->validate([
            'id_jenis_jasa' => 'required|exists:jenis_jasa,id_jenis_jasa',
            'nama_jasa'     => 'required|string|max:150',
            'deskripsi'     => 'required|string',
            'spesifikasi'   => 'nullable|string',
            'harga_jasa'    => 'nullable|numeric|min:0',              // ← BARU
            'ketersediaan'  => 'nullable|string|max:100',
            'status'        => 'nullable|string|max:50',
            'id_media'      => 'nullable|exists:media,id_media',
            'images'        => 'nullable|array',                       // ← BARU
            'images.*'      => 'image|mimes:jpeg,png,jpg,webp|max:5120', // ← BARU
            'video'         => 'nullable|file|mimes:mp4,webm|max:20480', // ← BARU
            'video_link'    => 'nullable|url|max:255',
            'id_pajak'      => [
                                    'nullable',
                                    'integer',
                                    Rule::exists('pajak', 'id_pajak')->where('status_aktif', 'Aktif'),
                                ],
        ]);

        $user = $request->user();
        $userRole = strtolower($user->role->nama_role ?? '');

        // Aturan verifikasi:
        // Admin RTPU & Super Admin: otomatis disetujui
        // Admin Pengelola (7 Jurusan) & Admin P3M: menunggu_verifikasi dari Pimpinan RTPU
        $isGlobalAdmin = in_array($userRole, ['admin rtpu', 'super admin']);
        $statusVerifikasi = $isGlobalAdmin ? 'disetujui' : 'menunggu_verifikasi';
        $tanggalVerifikasi = $isGlobalAdmin ? now()->toDateString() : null;

        $jasa = Jasa::create([
            'id_user'            => $user->id_user,
            'id_jenis_jasa'      => $validated['id_jenis_jasa'],
            'nama_jasa'          => $validated['nama_jasa'],
            'deskripsi'          => $validated['deskripsi'],
            'spesifikasi'        => $validated['spesifikasi'] ?? null,
            'harga_jasa'         => $validated['harga_jasa'] ?? null,  // ← BARU
            'video_link'         => $validated['video_link'] ?? null,
            'ketersediaan'       => $validated['ketersediaan'] ?? 'Tersedia',
            'status'             => $validated['status'] ?? 'aktif',
            'id_pajak'           => $isGlobalAdmin ? ($validated['id_pajak'] ?? null) : null,
            'status_verifikasi'  => $statusVerifikasi,
            'tanggal_verifikasi' => $tanggalVerifikasi,
        ]);

        // Hubungkan media foto jika disediakan
        if (!empty($validated['id_media'])) {
            Media::where('id_media', $validated['id_media'])->update(['id_jasa' => $jasa->id_jasa]);
        }

        // Simpan file upload baru (images[] + video)          // ← BARU
        $this->simpanMedia($request, $jasa);

        // Catat aktivitas ke log
        ActivityLog::record(
            $user->id_user,
            $isGlobalAdmin ? 'Menambahkan Katalog Jasa' : 'Mengajukan Katalog Jasa',
            $jasa->nama_jasa,
            null,
            $isGlobalAdmin ? 'green' : 'blue'
        );

        return response()->json([
            'success' => true,
            'message' => $isGlobalAdmin
                ? 'Jasa berhasil ditambahkan dan langsung aktif di katalog.'
                : 'Jasa berhasil diajukan dan menunggu verifikasi dari Pimpinan RTPU.',
            'data'    => $jasa->load(['jenisJasa', 'user:id_user,nama_user,jurusan', 'medias']),
        ], 201);
    }

    // =========================================================
    // UC-13: Mengubah Data Jasa (Admin RTPU atau Pemilik Jasa)
    // =========================================================
    public function update(Request $request, $id)
    {
        $jasa = Jasa::find($id);

        if (!$jasa) {
            return response()->json([
                'success' => false,
                'message' => 'Data jasa tidak ditemukan.',
            ], 404);
        }

        $user = $request->user();
        $userRole = strtolower($user->role->nama_role ?? '');
        $isGlobalAdmin = in_array($userRole, ['admin rtpu', 'super admin']);

        // Hak akses: hanya admin global atau pembuat/pemilik item yang boleh edit
        if (!$isGlobalAdmin && $jasa->id_user !== $user->id_user) {
            return response()->json([
                'success' => false,
                'message' => 'Akses ditolak. Anda hanya dapat mengubah jasa milik unit Anda.',
            ], 403);
        }

        $validated = $request->validate([
            'id_jenis_jasa' => 'sometimes|required|exists:jenis_jasa,id_jenis_jasa',
            'nama_jasa'     => 'sometimes|required|string|max:150',
            'deskripsi'     => 'sometimes|required|string',
            'spesifikasi'   => 'nullable|string',
            'harga_jasa'    => 'nullable|numeric|min:0',              // ← BARU
            'ketersediaan'  => 'nullable|string|max:100',
            'status'        => 'nullable|string|max:50',
            'id_media'      => 'nullable|exists:media,id_media',
            'images'        => 'nullable|array',                       // ← BARU
            'images.*'      => 'image|mimes:jpeg,png,jpg,webp|max:5120', // ← BARU
            'video'         => 'nullable|file|mimes:mp4,webm|max:20480', // ← BARU
            'video_link'    => 'nullable|url|max:255',
            'id_pajak'      => [
                                    'nullable',
                                    'integer',
                                    Rule::exists('pajak', 'id_pajak')->where('status_aktif', 'Aktif'),
                                ],
        ]);

        // Admin Pengelola/P3M tidak boleh mengubah pajak sendiri
        if (!$isGlobalAdmin) {
            unset($validated['id_pajak']);
        }

        // KUNCI: jangan masukkan images/video ke fill()
        $jasa->fill(Arr::except($validated, ['images', 'video']));

        // Jika diedit oleh Pengelola / P3M, kembalikan ke menunggu_verifikasi untuk verifikasi ulang
        if (!$isGlobalAdmin) {
            $jasa->status_verifikasi = 'menunggu_verifikasi';
            $jasa->tanggal_verifikasi = null;
            $jasa->catatan_verifikasi = null;
        }

        $jasa->save();

        if (!empty($validated['id_media'])) {
            Media::where('id_media', $validated['id_media'])->update(['id_jasa' => $jasa->id_jasa]);
        }

        // Simpan file upload baru (images[] + video)          // ← BARU
        $this->simpanMedia($request, $jasa);

        // Catat aktivitas ke log
        ActivityLog::record(
            $user->id_user,
            'Mengubah Katalog Jasa',
            $jasa->nama_jasa,
            null,
            'blue'
        );

        return response()->json([
            'success' => true,
            'message' => 'Data jasa berhasil diperbarui.',
            'data'    => $jasa->load(['jenisJasa', 'user:id_user,nama_user,jurusan', 'medias']),
        ]);
    }

    // =========================================================
    // UC-13: Menghapus Jasa
    // =========================================================
    public function destroy(Request $request, $id)
    {
        $jasa = Jasa::find($id);

        if (!$jasa) {
            return response()->json([
                'success' => false,
                'message' => 'Data jasa tidak ditemukan.',
            ], 404);
        }

        $user = $request->user();
        $userRole = strtolower($user->role->nama_role ?? '');
        $isGlobalAdmin = in_array($userRole, ['admin rtpu', 'super admin']);

        if (!$isGlobalAdmin && $jasa->id_user !== $user->id_user) {
            return response()->json([
                'success' => false,
                'message' => 'Akses ditolak. Anda hanya dapat menghapus jasa milik unit Anda.',
            ], 403);
        }

        // Cek apakah jasa sudah pernah digunakan di transaksi
        if ($jasa->detailJasas()->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Jasa tidak dapat dihapus karena sudah memiliki riwayat transaksi/permohonan.',
            ], 422);
        }

        // Simpan nama sebelum dihapus
        $namaJasa = $jasa->nama_jasa;

        $jasa->delete();

        // Catat aktivitas ke log
        ActivityLog::record(
            $user->id_user,
            'Menghapus Katalog Jasa',
            $namaJasa,
            null,
            'red'
        );

        return response()->json([
            'success' => true,
            'message' => 'Jasa berhasil dihapus.',
        ]);
    }

    // =========================================================
    // Daftar Jasa yang Butuh Verifikasi untuk Pimpinan RTPU
    // =========================================================
    public function indexPimpinan(Request $request)
    {
        $query = Jasa::with([
            'jenisJasa',
            'user:id_user,nama_user,email,jurusan',
            'medias',
        ])->whereDoesntHave('user.role', fn ($r) =>
            $r->whereRaw('LOWER(nama_role) IN (?, ?)', ['admin rtpu', 'super admin'])
        );

        if ($request->filled('status_verifikasi')) {
            $query->where('status_verifikasi', $request->query('status_verifikasi'));
        }

        if ($request->filled('search')) {
            $search = $request->query('search');
            $query->where(function ($q) use ($search) {
                $q->where('nama_jasa', 'like', "%{$search}%")
                  ->orWhere('deskripsi', 'like', "%{$search}%");
            });
        }

        $data = $query->orderBy('created_at', 'desc')->paginate($request->query('per_page', 10));

        return response()->json([
            'success' => true,
            'message' => 'Daftar permohonan jasa untuk Pimpinan RTPU berhasil diambil.',
            'data'    => $data,
        ]);
    }

    // =========================================================
    // Memverifikasi Jasa (Pimpinan RTPU)
    // =========================================================
    public function verifikasi(Request $request, $id)
    {
        $jasa = Jasa::find($id);

        if (!$jasa) {
            return response()->json([
                'success' => false,
                'message' => 'Data jasa tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'status_verifikasi'  => 'required|in:disetujui,ditolak,revisi',
            'catatan_verifikasi' => 'nullable|string',
            'id_pajak'           => [
                                        'required_if:status_verifikasi,disetujui',
                                        'nullable',
                                        'integer',
                                        Rule::exists('pajak', 'id_pajak')->where('status_aktif', 'Aktif'),
                                    ],
        ], [
            'id_pajak.required_if' => 'Pajak wajib dipilih saat menyetujui katalog.',
            'id_pajak.exists'      => 'Pajak yang dipilih tidak valid atau tidak aktif.',
        ]);

        $jasa->update([
            'status_verifikasi'  => $validated['status_verifikasi'],
            'catatan_verifikasi' => $validated['catatan_verifikasi'] ?? null,
            'tanggal_verifikasi' => now()->toDateString(),
            'id_pajak'           => $validated['status_verifikasi'] === 'disetujui'
                                        ? $validated['id_pajak']
                                        : $jasa->id_pajak,
        ]);

        // Catat aktivitas ke log
        $judulAktivitas = match ($validated['status_verifikasi']) {
            'disetujui' => 'Menyetujui Katalog Jasa',
            'ditolak'   => 'Menolak Katalog Jasa',
            default     => 'Meminta Revisi Katalog Jasa',
        };

        ActivityLog::record(
            $request->user()->id_user,
            $judulAktivitas,
            $jasa->nama_jasa,
            null,
            match ($validated['status_verifikasi']) {
                'ditolak' => 'red',
                'revisi'  => 'yellow',
                default   => 'green',
            }
        );

        return response()->json([
            'success' => true,
            'message' => "Jasa berhasil diverifikasi dengan status '{$validated['status_verifikasi']}'.",
            'data'    => $jasa->load(['jenisJasa', 'user:id_user,nama_user,jurusan', 'medias']),
        ]);
    }
}