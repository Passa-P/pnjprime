<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;

class PemesananController extends Controller
{
    /**
     * SESUAIKAN: nama kolom di tabel user.
     * Cek dengan: Schema::getColumnListing((new App\Models\User)->getTable())
     */
    private const COL = [
        'no_ktp'               => 'no_ktp',
        'no_npwp'              => 'no_npwp',
        'no_npwp_perusahaan'   => 'no_npwp_perusahaan',
        'file_ktp'             => 'file_ktp',
        'file_npwp'            => 'file_npwp',
        'file_npwp_perusahaan' => 'file_npwp_perusahaan',
        'file_ktm'             => 'file_ktm',
    ];

    private function nilai($user, string $key)
    {
        return $user->getAttribute(self::COL[$key]); // null kalau kolom tidak ada
    }

    private function kolomTidakAda($user): array
    {
        $table = $user->getTable();

        return array_keys(array_filter(
            self::COL,
            fn ($col) => !Schema::hasColumn($table, $col)
        ));
    }

    /**
     * Data pemesan untuk form booking: nama, email, dan dokumen tersimpan.
     */
    public function profil(Request $request)
    {
        $user = $request->user();

        return response()->json([
            'success' => true,
            'data'    => [
                'nama'    => $user->nama_user,
                'email'   => $user->email,
                'no_telp' => $user->no_telp,
                'role'    => optional($user->role)->nama_role,
                'jurusan' => $user->jurusan,
                'alamat'  => $user->alamat,
                'nim_nip' => $user->nim_nip,
                'avatar' => $user->avatar ? '/storage/' . $user->avatar : null,
                'created_at' => $user->created_at,
                'dokumen' => [
                    'no_ktp'                  => $this->nilai($user, 'no_ktp'),
                    'has_file_ktp'            => !empty($this->nilai($user, 'file_ktp')),
                    'no_npwp'                 => $this->nilai($user, 'no_npwp'),
                    'has_file_npwp'           => !empty($this->nilai($user, 'file_npwp')),
                    'no_npwp_perusahaan'      => $this->nilai($user, 'no_npwp_perusahaan'),
                    'has_file_npwp_perusahaan' => !empty($this->nilai($user, 'file_npwp_perusahaan')),
                    'has_file_ktm'            => !empty($this->nilai($user, 'file_ktm')),
                ],
                // Diagnosa sementara: kolom di COL yang belum ada di tabel user. Hapus kalau sudah [].
                'kolom_tidak_ada' => $this->kolomTidakAda($user),
            ],
        ]);
    }

    /**
     * Simpan dokumen baru (yang diupload saat booking) ke profil user.
     * File disimpan di disk private, bukan public, karena KTP/NPWP adalah data pribadi.
     */
    public function simpanDokumen(Request $request)
    {
        $request->validate([
            'tipe_pemesan'         => 'required|in:company,individual',
            'no_ktp'               => 'nullable|string|max:32',
            'no_npwp'              => 'nullable|string|max:32',
            'no_npwp_perusahaan'   => 'nullable|string|max:32',
            'file_ktp'             => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:2048',
            'file_npwp'            => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:2048',
            'file_npwp_perusahaan' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:2048',
            'file_ktm'             => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:2048',
        ]);

        $user  = $request->user();
        $table = $user->getTable();
        $simpan = [];

        foreach (['no_ktp', 'no_npwp', 'no_npwp_perusahaan'] as $key) {
            if ($request->filled($key)) {
                $simpan[self::COL[$key]] = $request->input($key);
            }
        }

        foreach (['file_ktp', 'file_npwp', 'file_npwp_perusahaan', 'file_ktm'] as $key) {
            if ($request->hasFile($key)) {
                $simpan[self::COL[$key]] = $request->file($key)->store('dokumen_user'); // disk default (private)
            }
        }

        $tidakTersimpan = [];
        foreach ($simpan as $col => $val) {
            if (!Schema::hasColumn($table, $col)) {
                $tidakTersimpan[] = $col;
                unset($simpan[$col]);
            }
        }

        if ($simpan) {
            // Catat path file lama (hanya kolom file yang akan diganti)
            $fileLama = [];
            foreach ($simpan as $col => $val) {
                if (str_starts_with($col, 'file_') && $user->{$col} && $user->{$col} !== $val) {
                    $fileLama[] = $user->{$col};
                }
            }

            $user->forceFill($simpan)->save();

            // Hapus file lama setelah yang baru tersimpan; gagal hapus tidak menggagalkan respons
            foreach ($fileLama as $path) {
                try {
                    \Illuminate\Support\Facades\Storage::delete($path);
                } catch (\Throwable $e) {
                    report($e);
                }
            }
        }

        return response()->json([
            'success'          => true,
            'message'          => 'Dokumen berhasil disimpan ke profil.',
            'kolom_tidak_ada'  => $tidakTersimpan,
        ]);
    }

    /**
     * Alirkan file KTP/NPWP milik user yang login (disk private).
     * User hanya bisa membuka file miliknya sendiri.
     */
    public function lihatDokumen(Request $request, string $jenis)
    {
        abort_unless(in_array($jenis, ['ktp', 'npwp', 'npwp_perusahaan', 'ktm'], true), 404);

        $path = $this->nilai($request->user(), 'file_' . $jenis);

        abort_if(
            empty($path) || !\Illuminate\Support\Facades\Storage::exists($path),
            404,
            'File tidak ditemukan.'
        );

        return \Illuminate\Support\Facades\Storage::response($path);
    }
}