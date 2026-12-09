<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;  
use App\Models\Media;
use App\Models\Ruangan;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class RuanganController extends Controller
{
    private const DURASI_VALID = '1_jam,2_jam,3_jam,4_jam,5_jam,6_jam,full_day';

    /**
     * FormData tidak bisa membawa array of object, jadi frontend mengirim
     * `facilities` sebagai JSON string. Ubah kembali menjadi array sebelum validasi.
     */
    private function decodeFacilities(Request $request): void
    {
        $raw = $request->input('facilities');

        if (is_string($raw)) {
            $decoded = json_decode($raw, true);
            $request->merge(['facilities' => is_array($decoded) ? $decoded : []]);
        }
    }

    private function simpanFile(UploadedFile $file, Ruangan $ruangan, string $tipe): void
    {
        $originalName = $file->getClientOriginalName();

        if (Storage::disk('public')->exists('ruangan/' . $originalName)) {
            $nameWithoutExt = pathinfo($originalName, PATHINFO_FILENAME);
            $ext = $file->getClientOriginalExtension();
            $originalName = $nameWithoutExt . '-' . time() . '-' . uniqid() . '.' . $ext;
        }

        $path = $file->storeAs('ruangan', $originalName, 'public');

        Media::create([
            'id_ruangan'  => $ruangan->id_ruangan,
            'nama_file'   => $originalName,
            'tipe_file'   => $tipe,
            'url_file'    => 'storage/' . $path,
            'ukuran_file' => $file->getSize(),
        ]);
    }

    private function simpanMedia(Request $request, Ruangan $ruangan): void
    {
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $imageFile) {
                $this->simpanFile($imageFile, $ruangan, 'image');
            }
        }

        if ($request->hasFile('video')) {
            $this->simpanFile($request->file('video'), $ruangan, 'video');
        }
    }

    /**
     * UC-14: Menampilkan Daftar Ruangan & Fasilitas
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

        if ($request->filled('jenis_ruangan')) {
            $query->where('jenis_ruangan', $request->query('jenis_ruangan'));
        }

        if ($request->filled('lokasi')) {
            $query->where('lokasi', 'like', "%{$request->query('lokasi')}%");
        }

        if ($request->filled('min_kapasitas')) {
            $query->where('kapasitas', '>=', (int)$request->query('min_kapasitas'));
        }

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
     * UC-14: Menambahkan Ruangan Baru
     */
    public function store(Request $request)
    {
        $this->decodeFacilities($request);

        $validated = $request->validate([
            'nama_ruangan'  => 'required|string|max:150',
            'jenis_ruangan' => 'nullable|string|max:100',
            'lokasi'        => 'nullable|string|max:255',
            'kapasitas'     => 'nullable|integer|min:1',
            'deskripsi'     => 'nullable|string',
            'harga_sewa'    => 'required|numeric|min:0',
            'durasi_sewa'   => 'required|in:' . self::DURASI_VALID,

            'facilities'          => 'nullable|array',
            'facilities.*.nama'   => 'required|string|max:100|distinct:ignore_case',
            'facilities.*.jumlah' => 'nullable|integer|min:1',
            'facilities.*.harga'  => 'nullable|numeric|min:0',

            'images'        => 'nullable|array',
            'images.*'      => 'image|mimes:jpeg,png,jpg,webp|max:5120',
            'video'         => 'nullable|file|mimes:mp4,webm|max:20480',
            'video_link' => 'nullable|url|max:255',
            'id_pajak'      => [
                                    'nullable',
                                    'integer',
                                    Rule::exists('pajak', 'id_pajak')->where('status_aktif', 'Aktif'),
                                ],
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
            'durasi_sewa'        => $validated['durasi_sewa'],
            'id_pajak'           => $isGlobalAdmin ? ($validated['id_pajak'] ?? null) : null,
            'status_verifikasi'  => $statusVerifikasi,
            'tanggal_verifikasi' => $tanggalVerifikasi,
            // Tanpa json_encode: cast 'array' di model sudah meng-encode otomatis
            'fasilitas'          => $validated['facilities'] ?? null,
            'video_link' => $validated['video_link'] ?? null,
        ]);

        $this->simpanMedia($request, $ruangan);
        
        // Catat aktivitas ke log
        ActivityLog::record(
            $user->id_user,
            $isGlobalAdmin ? 'Menambahkan Katalog Ruangan' : 'Mengajukan Katalog Ruangan',
            $ruangan->nama_ruangan,
            null,
            $isGlobalAdmin ? 'green' : 'blue'
        );

        return response()->json([
            'success' => true,
            'message' => $isGlobalAdmin
                ? 'Ruangan berhasil ditambahkan dan langsung aktif di katalog.'
                : 'Ruangan berhasil diajukan dan menunggu verifikasi dari Pimpinan RTPU.',
            'data'    => $ruangan->load(['user:id_user,nama_user,jurusan', 'medias']),
        ], 201);
    }

    /**
     * UC-14: Mengubah Data Ruangan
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

        $this->decodeFacilities($request);

        $validated = $request->validate([
            'nama_ruangan'  => 'sometimes|required|string|max:150',
            'jenis_ruangan' => 'nullable|string|max:100',
            'lokasi'        => 'nullable|string|max:255',
            'kapasitas'     => 'nullable|integer|min:1',
            'deskripsi'     => 'nullable|string',
            'harga_sewa'    => 'sometimes|required|numeric|min:0',
            'durasi_sewa'   => 'sometimes|required|in:' . self::DURASI_VALID,

            'facilities'          => 'nullable|array',
            'facilities.*.nama'   => 'required|string|max:100|distinct:ignore_case',
            'facilities.*.jumlah' => 'nullable|integer|min:1',
            'facilities.*.harga'  => 'nullable|numeric|min:0',

            'images'        => 'nullable|array',
            'images.*'      => 'image|mimes:jpeg,png,jpg,webp|max:5120',
            'video'         => 'nullable|file|mimes:mp4,webm|max:20480',
            'video_link' => 'nullable|url|max:255',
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

        // Field non-kolom dikeluarkan dulu supaya fill() hanya menerima kolom asli
        $ruangan->fill(Arr::except($validated, ['facilities', 'images', 'video']));

        if (array_key_exists('facilities', $validated)) {
            $ruangan->fasilitas = $validated['facilities'];
        }

        if (!$isGlobalAdmin) {
            $ruangan->status_verifikasi = 'menunggu_verifikasi';
            $ruangan->tanggal_verifikasi = null;
            $ruangan->catatan_verifikasi = null;
        }

        $ruangan->save();

        $this->simpanMedia($request, $ruangan);

        // Catat aktivitas ke log
        ActivityLog::record(
            $user->id_user,
            'Mengubah Katalog Ruangan',
            $ruangan->nama_ruangan,
            null,
            'blue'
        );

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

        // Simpan nama sebelum dihapus
        $namaRuangan = $ruangan->nama_ruangan;

        $ruangan->delete();

        // Catat aktivitas ke log
        ActivityLog::record(
            $user->id_user,
            'Menghapus Katalog Ruangan',
            $namaRuangan,
            null,
            'red'
        );

        return response()->json([
            'success' => true,
            'message' => 'Ruangan berhasil dihapus.',
        ]);
    }

    /**
     * Daftar Ruangan yang Butuh Verifikasi
     */
    public function indexPimpinan(Request $request)
    {
        $query = Ruangan::with([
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
     * Memverifikasi Ruangan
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

        $ruangan->update([
            'status_verifikasi'  => $validated['status_verifikasi'],
            'catatan_verifikasi' => $validated['catatan_verifikasi'] ?? null,
            'tanggal_verifikasi' => now()->toDateString(),
            'id_pajak'           => $validated['status_verifikasi'] === 'disetujui'
                                        ? $validated['id_pajak']
                                        : $ruangan->id_pajak,
        ]);
    
        // Catat aktivitas ke log
        $judulAktivitas = match ($validated['status_verifikasi']) {
            'disetujui' => 'Menyetujui Katalog Ruangan',
            'ditolak'   => 'Menolak Katalog Ruangan',
            default     => 'Meminta Revisi Katalog Ruangan',
        };

        ActivityLog::record(
            $request->user()->id_user,
            $judulAktivitas,
            $ruangan->nama_ruangan,
            null,
            match ($validated['status_verifikasi']) {
                'ditolak' => 'red',
                'revisi'  => 'yellow',
                default   => 'green',
            }
        );

        return response()->json([
            'success' => true,
            'message' => "Ruangan berhasil diverifikasi dengan status '{$validated['status_verifikasi']}'.",
            'data'    => $ruangan->load(['user:id_user,nama_user,jurusan', 'medias']),
        ]);
    }
}