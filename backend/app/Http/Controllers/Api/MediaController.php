<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MediaController extends Controller
{
    /**
     * TAHAP 7: Mengambil Daftar Media Terdaftar (Katalog / Fasilitas)
     */
    public function index(Request $request)
    {
        $query = Media::query();

        if ($request->filled('id_produk')) {
            $query->where('id_produk', $request->query('id_produk'));
        }

        if ($request->filled('id_ruangan')) {
            $query->where('id_ruangan', $request->query('id_ruangan'));
        }

        if ($request->filled('id_jasa')) {
            $query->where('id_jasa', $request->query('id_jasa'));
        }

        $data = $query->orderBy('created_at', 'desc')->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar media berhasil diambil.',
            'data'    => $data,
        ]);
    }

    /**
     * TAHAP 7: Mengunggah Berkas Media (Foto Katalog, Bukti Bayar, Dokumen KTP/NPWP, dll)
     */
    public function upload(Request $request)
    {
        $request->validate([
            'file'       => 'required|file|mimes:jpeg,png,jpg,webp,pdf,doc,docx,zip|max:10240', // Maksimal 10 MB
            'kategori'   => 'nullable|string|in:katalog,bukti_bayar,identitas,dokumen,umum',
            'id_produk'  => 'nullable|exists:produk,id_produk',
            'id_ruangan' => 'nullable|exists:ruangan,id_ruangan',
            'id_jasa'    => 'nullable|exists:jasa,id_jasa',
            'status'     => 'nullable|string|max:50',
        ]);

        $uploadedFile = $request->file('file');
        $kategori = $request->input('kategori', 'umum');

        // Generate nama file unik agar tidak menimpa file lain
        $originalName = pathinfo($uploadedFile->getClientOriginalName(), PATHINFO_FILENAME);
        $cleanName    = Str::slug($originalName);
        $extension    = $uploadedFile->getClientOriginalExtension();
        $finalName    = time() . '_' . $cleanName . '.' . $extension;

        // Simpan ke storage publik pada folder kategori
        $storageFolder = "media/{$kategori}";
        $path = $uploadedFile->storeAs($storageFolder, $finalName, 'public');
        $publicUrl = Storage::url($path);

        $fileSizeKb = round($uploadedFile->getSize() / 1024, 2); // Ukuran dalam KB
        $mimeType   = $uploadedFile->getClientMimeType();

        $mediaRecord = null;

        // Jika upload dikaitkan dengan master data katalog (produk, ruangan, atau jasa), simpan ke tabel `media`
        if ($request->filled('id_produk') || $request->filled('id_ruangan') || $request->filled('id_jasa') || $kategori === 'katalog') {
            $mediaRecord = Media::create([
                'id_produk'   => $request->input('id_produk'),
                'id_ruangan'  => $request->input('id_ruangan'),
                'id_jasa'     => $request->input('id_jasa'),
                'nama_file'   => $finalName,
                'tipe_file'   => $extension,
                'url_file'    => $publicUrl,
                'ukuran_file' => $fileSizeKb,
                'status'      => $request->input('status', 'aktif'),
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Berkas berhasil diunggah.',
            'data'    => [
                'id_media'     => $mediaRecord ? $mediaRecord->id_media : null,
                'url'          => $publicUrl,
                'nama_file'    => $finalName,
                'nama_asli'    => $uploadedFile->getClientOriginalName(),
                'tipe_file'    => $extension,
                'mime_type'    => $mimeType,
                'ukuran_kb'    => $fileSizeKb,
                'kategori'     => $kategori,
            ],
        ], 201);
    }

    /**
     * TAHAP 7: Menghapus Berkas Media dari Database & Fisik Penyimpanan
     */
    public function destroy($id)
    {
        $media = Media::find($id);

        if (!$media) {
            return response()->json([
                'success' => false,
                'message' => 'Data media tidak ditemukan.',
            ], 404);
        }

        // Hapus file fisik dari storage jika ada
        $relativePath = str_replace('/storage/', '', $media->url_file);
        if (Storage::disk('public')->exists($relativePath)) {
            Storage::disk('public')->delete($relativePath);
        }

        $media->delete();

        return response()->json([
            'success' => true,
            'message' => 'Berkas media berhasil dihapus.',
        ]);
    }
}
