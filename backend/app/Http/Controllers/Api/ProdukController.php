<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Media;
use App\Models\Produk;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ProdukController extends Controller
{
    /**
     * UC-15: Menampilkan Katalog Produk (Publik / Customer & Filter Seller)
     */
    public function index(Request $request)
    {
        $query = Produk::with([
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

        // Filter berdasarkan jenis produk
        if ($request->filled('jenis_produk')) {
            $query->where('jenis_produk', $request->query('jenis_produk'));
        }

        // Filter ketersediaan: ready (produk yang ada) vs pre_order (PO)
        if ($request->filled('status_ketersediaan')) {
            $query->where('status_ketersediaan', $request->query('status_ketersediaan'));
        } elseif ($request->filled('availability_status')) {
            $query->where('status_ketersediaan', $request->query('availability_status'));
        }

        // Filter hanya yang ready stock
        if ($request->boolean('in_stock')) {
            $query->where('kuantitas', '>', 0);
        }

        // Filter range harga
        if ($request->filled('min_harga')) {
            $query->where('harga_produk', '>=', (float)$request->query('min_harga'));
        }
        if ($request->filled('max_harga')) {
            $query->where('harga_produk', '<=', (float)$request->query('max_harga'));
        }

        // Pencarian nama produk / deskripsi
        if ($request->filled('search')) {
            $search = $request->query('search');
            $query->where(function ($q) use ($search) {
                $q->where('nama_produk', 'like', "%{$search}%")
                  ->orWhere('deskripsi', 'like', "%{$search}%")
                  ->orWhere('spesifikasi', 'like', "%{$search}%");
            });
        }

        $perPage = (int)$request->query('per_page', 12);
        $data = $query->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json([
            'success' => true,
            'message' => 'Daftar produk berhasil diambil.',
            'data'    => $data,
        ]);
    }

    /**
     * UC-15: Menampilkan Detail Produk
     */
    public function show($id)
    {
        $produk = Produk::with([
            'user:id_user,nama_user,email,jurusan,no_telp',
            'medias',
        ])->find($id);

        if (!$produk) {
            return response()->json([
                'success' => false,
                'message' => 'Data produk tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data'    => $produk,
        ]);
    }

    /**
     * UC-15: Menambahkan Produk Baru
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_produk'         => 'required|string|max:150',
            'jenis_produk'        => 'nullable|string|max:100',
            'asal_unit'           => [
                                            'nullable',
                                            'string',
                                            'max:100',
                                            Rule::exists('master_data', 'name')
                                                ->where('group_id', 'jurusan-unit')
                                                ->where('status', 'active'),
                                    ],
            'deskripsi'           => 'nullable|string',
            'spesifikasi'         => 'nullable|string',
            'kuantitas'           => 'required|integer|min:0',
            'status_ketersediaan' => [
                                        'nullable',
                                        'string',
                                        'max:50',
                                        Rule::exists('master_data', 'name')
                                            ->where('group_id', 'status-produk')
                                            ->where('status', 'active'),
                                    ],
            'harga_produk'        => 'required|numeric|min:0',
            'tipe_transaksi'      => 'nullable|string|in:jual,sewa',
            'id_pajak'            => [
                                        'nullable',
                                        'integer',
                                        Rule::exists('pajak', 'id_pajak')->where('status_aktif', 'Aktif'),
                                    ],

            'images'              => 'nullable|array',
            'images.*'            => 'image|mimes:jpeg,png,jpg,webp|max:5120',
            'video'               => 'nullable|file|mimes:mp4,webm|max:20480',
            'video_link'          => 'nullable|url|max:255',
        ]);

        $user = $request->user();
        $userRole = strtolower($user->role->nama_role ?? '');

        $isGlobalAdmin = in_array($userRole, ['admin rtpu', 'super admin']);
        $statusVerifikasi = $isGlobalAdmin ? 'disetujui' : 'menunggu_verifikasi';
        $tanggalVerifikasi = $isGlobalAdmin ? now()->toDateString() : null;

        $isAdminRtpu = $userRole === 'admin rtpu';

        if ($isAdminRtpu && empty($validated['asal_unit'])) {
            return response()->json([
                'success' => false,
                'message' => 'Jurusan/Unit asal produk wajib dipilih.',
                'errors'  => ['asal_unit' => ['Jurusan/Unit asal produk wajib dipilih.']],
            ], 422);
        }

        $produk = Produk::create([
            'id_user'             => $user->id_user,
            'nama_produk'         => $validated['nama_produk'],
            'jenis_produk'        => $validated['jenis_produk'] ?? 'Barang Jadi',
            'asal_unit'           => $isAdminRtpu
                                    ? ($validated['asal_unit'] ?? null)
                                    : ($user->jurusan ?: null),
            'deskripsi'           => $validated['deskripsi'] ?? null,
            'spesifikasi'         => $validated['spesifikasi'] ?? null,
            'kuantitas'           => $validated['kuantitas'],
            'status_ketersediaan' => $validated['status_ketersediaan']
                                    ?? ($validated['kuantitas'] > 0 ? 'Ready Stok' : 'Pre-Order'),
            'harga_produk'        => $validated['harga_produk'],
            'tipe_transaksi'      => $validated['tipe_transaksi'] ?? 'jual',
            // Pajak hanya boleh ditentukan Admin RTPU / Super Admin; selain itu ditentukan saat verifikasi
            'id_pajak'            => $isGlobalAdmin ? ($validated['id_pajak'] ?? null) : null,
            'status_verifikasi'   => $statusVerifikasi,
            'tanggal_verifikasi'  => $tanggalVerifikasi,
            'video_link'          => $validated['video_link'] ?? null,
        ]);

        // 👇 PROSES UPLOAD GAMBAR (NAMA ASLI & TAMBAH STORAGE) 👇
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $imageFile) {
                $originalName = $imageFile->getClientOriginalName();
                
                // Cek jika nama file sudah ada, tambahkan timestamp
                if (Storage::disk('public')->exists('produk/' . $originalName)) {
                    $nameWithoutExt = pathinfo($originalName, PATHINFO_FILENAME);
                    $ext = $imageFile->getClientOriginalExtension();
                    $originalName = $nameWithoutExt . '-' . time() . '.' . $ext;
                }
                
                $path = $imageFile->storeAs('produk', $originalName, 'public');
                
                Media::create([
                    'id_produk'  => $produk->id_produk,
                    'nama_file'  => $originalName,
                    'tipe_file'  => 'image', 
                    'url_file'   => 'storage/' . $path, // 👈 TAMBAHKAN 'storage/'
                    'ukuran_file'=> $imageFile->getSize(),
                ]);
            }
        }

        // 👇 PROSES UPLOAD VIDEO (NAMA ASLI & TAMBAH STORAGE) 👇
        if ($request->hasFile('video')) {
            $videoFile = $request->file('video');
            $originalName = $videoFile->getClientOriginalName();
            
            // Cek jika nama file sudah ada, tambahkan timestamp
            if (Storage::disk('public')->exists('produk/' . $originalName)) {
                $nameWithoutExt = pathinfo($originalName, PATHINFO_FILENAME);
                $ext = $videoFile->getClientOriginalExtension();
                $originalName = $nameWithoutExt . '-' . time() . '.' . $ext;
            }

            $path = $videoFile->storeAs('produk', $originalName, 'public');

            Media::create([
                'id_produk'  => $produk->id_produk,
                'nama_file'  => $originalName,
                'tipe_file'  => 'video',
                'url_file'   => 'storage/' . $path, // 👈 TAMBAHKAN 'storage/'
                'ukuran_file'=> $videoFile->getSize(),
            ]);
        }

        // Catat aktivitas ke log
        ActivityLog::record(
            $user->id_user,
            $isGlobalAdmin ? 'Menambahkan Katalog Produk' : 'Mengajukan Katalog Produk',
            $produk->nama_produk,
            null,
            $isGlobalAdmin ? 'green' : 'blue'
        );


        return response()->json([
            'success' => true,
            'message' => $isGlobalAdmin 
                ? 'Produk berhasil ditambahkan dan langsung aktif di katalog.'
                : 'Produk berhasil diajukan dan menunggu verifikasi dari Pimpinan RTPU.',
            'data'    => $produk->load(['user:id_user,nama_user,jurusan', 'medias']),
        ], 201);
    }

    /**
     * UC-15: Mengubah Data Produk & Stok
     */
    public function update(Request $request, $id)
    {
        $produk = Produk::find($id);

        if (!$produk) {
            return response()->json([
                'success' => false,
                'message' => 'Data produk tidak ditemukan.',
            ], 404);
        }

        $user = $request->user();
        $userRole = strtolower($user->role->nama_role ?? '');
        $isGlobalAdmin = in_array($userRole, ['admin rtpu', 'super admin']);

        if (!$isGlobalAdmin && $produk->id_user !== $user->id_user) {
            return response()->json([
                'success' => false,
                'message' => 'Akses ditolak. Anda hanya dapat mengubah produk milik unit Anda.',
            ], 403);
        }

        $validated = $request->validate([
            'nama_produk'         => 'sometimes|required|string|max:150',
            'jenis_produk'        => 'nullable|string|max:100',
            'asal_unit'           => [
                                        'nullable',
                                        'string',
                                        'max:100',
                                        Rule::exists('master_data', 'name')
                                            ->where('group_id', 'jurusan-unit')
                                            ->where('status', 'active'),
                                    ],
            'deskripsi'           => 'nullable|string',
            'spesifikasi'         => 'nullable|string',
            'kuantitas'           => 'sometimes|required|integer|min:0',
            'status_ketersediaan' => [
                                        'nullable',
                                        'string',
                                        'max:50',
                                        Rule::exists('master_data', 'name')
                                            ->where('group_id', 'status-produk')
                                            ->where('status', 'active'),
                                    ],
            'harga_produk'        => 'sometimes|required|numeric|min:0',
            'tipe_transaksi'      => 'nullable|string|in:jual,sewa',
            'id_pajak'            => [
                                        'nullable',
                                        'integer',
                                        Rule::exists('pajak', 'id_pajak')->where('status_aktif', 'Aktif'),
                                    ],

            'images'              => 'nullable|array',
            'images.*'            => 'image|mimes:jpeg,png,jpg,webp|max:5120',
            'video'               => 'nullable|file|mimes:mp4,webm|max:20480',
            'video_link'          => 'nullable|url|max:255',
        ]);

        if ($userRole !== 'admin rtpu') {
            unset($validated['asal_unit']);
        }

        // Admin Pengelola/P3M tidak boleh mengubah pajak sendiri
        if (!$isGlobalAdmin) {
            unset($validated['id_pajak']);
        }

        $produk->fill($validated);

        if (!$isGlobalAdmin) {
            $produk->status_verifikasi = 'menunggu_verifikasi';
            $produk->tanggal_verifikasi = null;
            $produk->catatan_verifikasi = null;
        }

        $produk->save();

        // 👇 UPLOAD GAMBAR BARU (JIKA ADA) 👇
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $imageFile) {
                $originalName = $imageFile->getClientOriginalName();
                
                if (Storage::disk('public')->exists('produk/' . $originalName)) {
                    $nameWithoutExt = pathinfo($originalName, PATHINFO_FILENAME);
                    $ext = $imageFile->getClientOriginalExtension();
                    $originalName = $nameWithoutExt . '-' . time() . '.' . $ext;
                }
                
                $path = $imageFile->storeAs('produk', $originalName, 'public');
                
                Media::create([
                    'id_produk'  => $produk->id_produk,
                    'nama_file'  => $originalName,
                    'tipe_file'  => 'image', 
                    'url_file'   => 'storage/' . $path, // 👈 TAMBAHKAN 'storage/'
                    'ukuran_file'=> $imageFile->getSize(),
                ]);
            }
        }

        // 👇 UPLOAD VIDEO BARU (JIKA ADA) 👇
        if ($request->hasFile('video')) {
            $videoFile = $request->file('video');
            $originalName = $videoFile->getClientOriginalName();
            
            if (Storage::disk('public')->exists('produk/' . $originalName)) {
                $nameWithoutExt = pathinfo($originalName, PATHINFO_FILENAME);
                $ext = $videoFile->getClientOriginalExtension();
                $originalName = $nameWithoutExt . '-' . time() . '.' . $ext;
            }

            $path = $videoFile->storeAs('produk', $originalName, 'public');

            Media::create([
                'id_produk'  => $produk->id_produk,
                'nama_file'  => $originalName,
                'tipe_file'  => 'video',
                'url_file'   => 'storage/' . $path, // 👈 TAMBAHKAN 'storage/'
                'ukuran_file'=> $videoFile->getSize(),
            ]);
        }

         // Catat aktivitas ke log
        ActivityLog::record(
            $user->id_user,
            'Mengubah Katalog Produk',
            $produk->nama_produk,
            null,
            'blue'
        );

        return response()->json([
            'success' => true,
            'message' => 'Data produk berhasil diperbarui.',
            'data'    => $produk->load(['user:id_user,nama_user,jurusan', 'medias']),
        ]);
    }

    /**
     * UC-15: Menghapus Produk
     */
    public function destroy(Request $request, $id)
    {
        $produk = Produk::find($id);

        if (!$produk) {
            return response()->json([
                'success' => false,
                'message' => 'Data produk tidak ditemukan.',
            ], 404);
        }

        $user = $request->user();
        $userRole = strtolower($user->role->nama_role ?? '');
        $isGlobalAdmin = in_array($userRole, ['admin rtpu', 'super admin']);

        if (!$isGlobalAdmin && $produk->id_user !== $user->id_user) {
            return response()->json([
                'success' => false,
                'message' => 'Akses ditolak. Anda hanya dapat menghapus produk milik unit Anda.',
            ], 403);
        }

        if ($produk->detailProduks()->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Produk tidak dapat dihapus karena sudah memiliki riwayat pemesanan.',
            ], 422);
        }

        // Simpan nama sebelum dihapus, karena datanya hilang setelah delete()
        $namaProduk = $produk->nama_produk;

        $produk->delete();

        // Catat aktivitas ke log
        ActivityLog::record(
            $user->id_user,
            'Menghapus Katalog Produk',
            $namaProduk,
            null,
            'red'
        );

        return response()->json([
            'success' => true,
            'message' => 'Produk berhasil dihapus.',
        ]);
    }

    /**
     * Daftar Produk yang Butuh Verifikasi untuk Pimpinan RTPU
     */
    public function indexPimpinan(Request $request)
    {
        $query = Produk::with([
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
                $q->where('nama_produk', 'like', "%{$search}%")
                  ->orWhere('deskripsi', 'like', "%{$search}%");
            });
        }

        $data = $query->orderBy('created_at', 'desc')->paginate($request->query('per_page', 10));

        return response()->json([
            'success' => true,
            'message' => 'Daftar permohonan produk untuk Pimpinan RTPU berhasil diambil.',
            'data'    => $data,
        ]);
    }

    /**
     * Memverifikasi Produk (Pimpinan RTPU)
     */
    public function verifikasi(Request $request, $id)
    {
        $produk = Produk::find($id);

        if (!$produk) {
            return response()->json([
                'success' => false,
                'message' => 'Data produk tidak ditemukan.',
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
        ]);

        $produk->update([
            'status_verifikasi'  => $validated['status_verifikasi'],
            'catatan_verifikasi' => $validated['catatan_verifikasi'] ?? null,
            'tanggal_verifikasi' => now()->toDateString(),
            // Pajak hanya diset saat disetujui; kalau ditolak/revisi, nilai lama dibiarkan
            'id_pajak'           => $validated['status_verifikasi'] === 'disetujui'
                                        ? $validated['id_pajak']
                                        : $produk->id_pajak,
        ]);

        // Catat aktivitas ke log
        $judulAktivitas = match ($validated['status_verifikasi']) {
            'disetujui' => 'Menyetujui Katalog Produk',
            'ditolak'   => 'Menolak Katalog Produk',
            default     => 'Meminta Revisi Katalog Produk',
        };

        ActivityLog::record(
            $request->user()->id_user,
            $judulAktivitas,
            $produk->nama_produk,
            null,
            match ($validated['status_verifikasi']) {
                'ditolak' => 'red',
                'revisi'  => 'yellow',
                default   => 'green',
            }
        );

        return response()->json([
            'success' => true,
            'message' => "Produk berhasil diverifikasi dengan status '{$validated['status_verifikasi']}'.",
            'data'    => $produk->load(['user:id_user,nama_user,jurusan', 'medias']),
        ]);
    }
}