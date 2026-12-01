<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    /**
     * UC-18: Mengambil Daftar Semua Pengguna Sistem (Super Admin)
     */
    public function index(Request $request)
    {
        $query = User::with('role:id_role,nama_role');

        // Filter berdasarkan role (bisa id_role atau nama_role)
        if ($request->filled('role')) {
            $roleParam = $request->query('role');
            if (is_numeric($roleParam)) {
                $query->where('id_role', $roleParam);
            } else {
                $query->whereHas('role', function ($q) use ($roleParam) {
                    $q->where('nama_role', $roleParam);
                });
            }
        }

        // Filter berdasarkan status akun (aktif / nonaktif)
        if ($request->filled('status')) {
            $query->where('status', strtolower($request->query('status')));
        }

        // Pencarian nama, email, atau nomor telepon
        if ($request->filled('search')) {
            $search = $request->query('search');
            $query->where(function ($q) use ($search) {
                $q->where('nama_user', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('no_telp', 'like', "%{$search}%");
            });
        }

        $users = $query->orderBy('created_at', 'desc')->paginate($request->query('per_page', 10));

        return response()->json([
            'success' => true,
            'message' => 'Daftar pengguna berhasil diambil.',
            'data'    => $users,
        ]);
    }

    /**
     * Mengambil daftar master Role untuk pilihan form user
     */
    public function getRoles()
    {
        $roles = Role::select('id_role', 'nama_role')
            ->get()
            ->unique('nama_role')
            ->values();

        return response()->json([
            'success' => true,
            'data'    => $roles,
        ]);
    }

    /**
     * UC-18: Mengambil Detail Pengguna Tertentu
     */
    public function show($id)
    {
        $user = User::with('role:id_role,nama_role')->find($id);

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Pengguna tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data'    => [
                'user'        => $user,
                'permissions' => $user->getPermissions(),
            ],
        ]);
    }

    /**
     * Alirkan file KTP/NPWP milik user tertentu (disk private). Hanya Super Admin.
     */
    public function lihatDokumen($id, string $jenis)
    {
        abort_unless(in_array($jenis, ['ktp', 'npwp'], true), 404);

        $user = User::findOrFail($id);
        $path = $user->{'file_' . $jenis};

        abort_if(
            empty($path) || !\Illuminate\Support\Facades\Storage::exists($path),
            404,
            'File tidak ditemukan.'
        );

        return \Illuminate\Support\Facades\Storage::response($path);
    }

    /**
     * UC-18: Mendaftarkan Akun Pegawai / Admin Baru (Super Admin)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_user' => 'required|string|max:150',
            'email'     => 'required|email|max:150|unique:user,email',
            'password'  => 'required|string|min:6',
            'id_role'   => 'required|exists:role,id_role',
            'no_telp'   => 'nullable|string|max:20',
            'alamat'    => 'nullable|string',
            'status'    => 'nullable|in:aktif,nonaktif',
            'no_ktp'    => 'nullable|string|max:50|unique:user,no_ktp',
            'no_npwp'   => 'nullable|string|max:50|unique:user,no_npwp',
        ]);

        $user = User::create([
            'id_role'   => $validated['id_role'],
            'nama_user' => $validated['nama_user'],
            'email'     => $validated['email'],
            'password'  => $validated['password'], // otomatis di-hash via cast
            'no_telp'   => $validated['no_telp'] ?? null,
            'alamat'    => $validated['alamat'] ?? null,
            'no_ktp'    => $validated['no_ktp'] ?? null,
            'no_npwp'   => $validated['no_npwp'] ?? null,
            'status'    => $validated['status'] ?? 'aktif',
        ]);

        ActivityLog::record(
            auth()->id(),
            'Pendaftaran Pengguna',
            "Mendaftarkan user '{$user->nama_user}'",
            sprintf('PNJ-2024-%03d', $user->id_user),
            'blue'
        );

        return response()->json([
            'success' => true,
            'message' => 'Pengguna baru berhasil didaftarkan.',
            'data'    => $user->load('role:id_role,nama_role'),
        ], 201);
    }

    /**
     * UC-18: Mengubah Data Pengguna (Super Admin)
     */
    public function update(Request $request, $id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Pengguna tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'nama_user' => 'sometimes|required|string|max:150',
            'email'     => "sometimes|required|email|max:150|unique:user,email,{$id},id_user",
            'password'  => 'nullable|string|min:6',
            'id_role'   => 'sometimes|required|exists:role,id_role',
            'no_telp'   => 'nullable|string|max:20',
            'alamat'    => 'nullable|string',
            'status'    => 'sometimes|required|in:aktif,nonaktif',
            'no_ktp'    => "nullable|string|max:50|unique:user,no_ktp,{$id},id_user",
            'no_npwp'   => "nullable|string|max:50|unique:user,no_npwp,{$id},id_user",
        ]);

        if (!empty($validated['password'])) {
            $user->password = $validated['password'];
        }

        unset($validated['password']);
        $user->fill($validated);
        $user->save();

        ActivityLog::record(
            auth()->id(),
            'Pembaruan Pengguna',
            "Memperbarui profil pengguna '{$user->nama_user}'",
            sprintf('PNJ-2024-%03d', $user->id_user),
            'blue'
        );

        return response()->json([
            'success' => true,
            'message' => 'Data pengguna berhasil diperbarui.',
            'data'    => $user->load('role:id_role,nama_role'),
        ]);
    }

    /**
     * UC-18: Mengubah Status Aktif/Nonaktif Pengguna Secara Cepat
     */
    public function toggleStatus($id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Pengguna tidak ditemukan.',
            ], 404);
        }

        $newStatus = strtolower($user->status) === 'aktif' ? 'nonaktif' : 'aktif';
        $user->status = $newStatus;
        $user->save();

        ActivityLog::record(
            auth()->id(),
            'Ubah Status Pengguna',
            "Mengubah status akun '{$user->nama_user}' menjadi {$newStatus}",
            sprintf('PNJ-2024-%03d', $user->id_user),
            $newStatus === 'aktif' ? 'green' : 'red'
        );

        return response()->json([
            'success' => true,
            'message' => "Status pengguna berhasil diubah menjadi '{$newStatus}'.",
            'data'    => [
                'id_user' => $user->id_user,
                'status'  => $user->status,
            ],
        ]);
    }

    /**
     * UC-18: Menghapus / Menonaktifkan Pengguna (Super Admin)
     */
    public function destroy(Request $request, $id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Pengguna tidak ditemukan.',
            ], 404);
        }

        // Mencegah Super Admin menghapus akunnya sendiri
        if ($user->id_user === $request->user()->id_user) {
            return response()->json([
                'success' => false,
                'message' => 'Anda tidak dapat menghapus akun Anda sendiri.',
            ], 422);
        }

        $deletedName = $user->nama_user;
        $deletedId = $user->id_user;

        // Hapus token aktif jika ada
        $user->tokens()->delete();
        $user->delete();

        ActivityLog::record(
            auth()->id(),
            'Penghapusan Pengguna',
            "Menghapus akun '{$deletedName}'",
            sprintf('PNJ-2024-%03d', $deletedId),
            'red'
        );

        return response()->json([
            'success' => true,
            'message' => 'Pengguna berhasil dihapus dari sistem.',
        ]);
    }
}
