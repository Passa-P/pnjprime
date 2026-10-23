<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PengajuanProdukUnggulan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProdukUnggulanController extends Controller
{
    /**
     * UC-10: Menampilkan Daftar Pengajuan Produk Unggulan (Admin P3M & Super Admin)
     */
    public function index(Request $request)
    {
        $query = PengajuanProdukUnggulan::with('user:id_user,nama_user,email');

        // Filter berdasarkan status jika disediakan
        if ($request->filled('status')) {
            $query->where('status_verifikasi', $request->query('status'));
        }

        // Pencarian nama produk atau deskripsi
        if ($request->filled('search')) {
            $search = $request->query('search');
            $query->where(function ($q) use ($search) {
                $q->where('nama_produk', 'like', "%{$search}%")
                  ->orWhere('deskripsi', 'like', "%{$search}%");
            });
        }

        // Urutkan terbaru
        $data = $query->orderBy('created_at', 'desc')->paginate($request->query('per_page', 10));

        return response()->json([
            'success' => true,
            'message' => 'Daftar pengajuan produk unggulan berhasil diambil.',
            'data'    => $data,
        ]);
    }

    /**
     * UC-09: Mengajukan Produk Unggulan Baru (Admin P3M)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_produk'       => 'required|string|max:150',
            'deskripsi'         => 'nullable|string',
            'dokumen_pendukung' => 'required', // bisa file upload atau URL string
        ]);

        $dokumenPath = null;

        // Jika dokumen_pendukung dikirim sebagai file upload
        if ($request->hasFile('dokumen_pendukung')) {
            $request->validate([
                'dokumen_pendukung' => 'file|mimes:pdf,doc,docx,zip,jpg,jpeg,png|max:10240', // Maks 10 MB
            ]);
            $path = $request->file('dokumen_pendukung')->store('dokumen_produk_unggulan', 'public');
            $dokumenPath = Storage::url($path);
        } else {
            $dokumenPath = $validated['dokumen_pendukung'];
        }

        $pengajuan = PengajuanProdukUnggulan::create([
            'id_user'            => $request->user()->id_user,
            'nama_produk'        => $validated['nama_produk'],
            'deskripsi'          => $validated['deskripsi'] ?? null,
            'dokumen_pendukung'  => $dokumenPath,
            'tanggal_pengajuan'  => now()->toDateString(),
            'status_verifikasi'  => 'Menunggu Verifikasi',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Pengajuan produk unggulan berhasil dibuat.',
            'data'    => $pengajuan->load('user:id_user,nama_user,email'),
        ], 201);
    }

    /**
     * UC-11: Melihat Detail Pengajuan Produk Unggulan
     */
    public function show($id)
    {
        $pengajuan = PengajuanProdukUnggulan::with('user:id_user,nama_user,email,no_telp')->find($id);

        if (!$pengajuan) {
            return response()->json([
                'success' => false,
                'message' => 'Data pengajuan produk unggulan tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data'    => $pengajuan,
        ]);
    }

    /**
     * UC-12: Mengubah / Memperbarui Pengajuan Produk Unggulan (Admin P3M)
     */
    public function update(Request $request, $id)
    {
        $pengajuan = PengajuanProdukUnggulan::find($id);

        if (!$pengajuan) {
            return response()->json([
                'success' => false,
                'message' => 'Data pengajuan produk unggulan tidak ditemukan.',
            ], 404);
        }

        // Hanya boleh diubah jika belum disetujui (misal status Menunggu Verifikasi atau Revisi)
        if (strtolower($pengajuan->status_verifikasi) === 'disetujui') {
            return response()->json([
                'success' => false,
                'message' => 'Pengajuan yang telah disetujui tidak dapat diubah.',
            ], 422);
        }

        $validated = $request->validate([
            'nama_produk'       => 'sometimes|required|string|max:150',
            'deskripsi'         => 'nullable|string',
            'dokumen_pendukung' => 'nullable',
        ]);

        // Jika ada pergantian file dokumen
        if ($request->hasFile('dokumen_pendukung')) {
            $request->validate([
                'dokumen_pendukung' => 'file|mimes:pdf,doc,docx,zip,jpg,jpeg,png|max:10240',
            ]);
            $path = $request->file('dokumen_pendukung')->store('dokumen_produk_unggulan', 'public');
            $pengajuan->dokumen_pendukung = Storage::url($path);
        } elseif (isset($validated['dokumen_pendukung']) && is_string($validated['dokumen_pendukung'])) {
            $pengajuan->dokumen_pendukung = $validated['dokumen_pendukung'];
        }

        if (isset($validated['nama_produk'])) {
            $pengajuan->nama_produk = $validated['nama_produk'];
        }

        if (array_key_exists('deskripsi', $validated)) {
            $pengajuan->deskripsi = $validated['deskripsi'];
        }

        // Jika sebelumnya berstatus revisi, kembalikan ke status Menunggu Verifikasi
        if (strtolower($pengajuan->status_verifikasi) === 'revisi') {
            $pengajuan->status_verifikasi = 'Menunggu Verifikasi';
        }

        $pengajuan->save();

        return response()->json([
            'success' => true,
            'message' => 'Pengajuan produk unggulan berhasil diperbarui.',
            'data'    => $pengajuan->load('user:id_user,nama_user,email'),
        ]);
    }

    /**
     * Membatalkan / Menghapus Pengajuan Produk Unggulan (Admin P3M)
     */
    public function destroy($id)
    {
        $pengajuan = PengajuanProdukUnggulan::find($id);

        if (!$pengajuan) {
            return response()->json([
                'success' => false,
                'message' => 'Data pengajuan produk unggulan tidak ditemukan.',
            ], 404);
        }

        if (strtolower($pengajuan->status_verifikasi) === 'disetujui') {
            return response()->json([
                'success' => false,
                'message' => 'Pengajuan yang telah disetujui tidak dapat dihapus.',
            ], 422);
        }

        $pengajuan->delete();

        return response()->json([
            'success' => true,
            'message' => 'Pengajuan produk unggulan berhasil dihapus.',
        ]);
    }

    /**
     * UC-10: Daftar Pengajuan untuk Pimpinan RTPU (Menampilkan semua permohonan yang butuh verifikasi)
     */
    public function indexPimpinan(Request $request)
    {
        $query = PengajuanProdukUnggulan::with('user:id_user,nama_user,email,no_telp');

        if ($request->filled('status')) {
            $query->where('status_verifikasi', $request->query('status'));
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
            'message' => 'Daftar permohonan produk unggulan untuk Pimpinan RTPU berhasil diambil.',
            'data'    => $data,
        ]);
    }

    /**
     * UC-19: Memverifikasi Pengajuan Produk Unggulan (Pimpinan RTPU)
     */
    public function verifikasi(Request $request, $id)
    {
        $pengajuan = PengajuanProdukUnggulan::find($id);

        if (!$pengajuan) {
            return response()->json([
                'success' => false,
                'message' => 'Data pengajuan produk unggulan tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'status_verifikasi'  => 'required|in:Disetujui,Ditolak,Revisi',
            'catatan_verifikasi' => 'nullable|string',
        ]);

        $pengajuan->update([
            'status_verifikasi'  => $validated['status_verifikasi'],
            'catatan_verifikasi' => $validated['catatan_verifikasi'] ?? null,
            'tanggal_verifikasi' => now()->toDateString(),
        ]);

        return response()->json([
            'success' => true,
            'message' => "Pengajuan produk unggulan berhasil diverifikasi dengan status '{$validated['status_verifikasi']}'.",
            'data'    => $pengajuan->load('user:id_user,nama_user,email'),
        ]);
    }
}
