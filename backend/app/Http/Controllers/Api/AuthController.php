<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Illuminate\Validation\Rules\Password;

class AuthController extends Controller
{
    /**
     * UC-01: Melakukan Login
     */
    public function login(Request $request)
    {
        $validated = $request->validate([
            'email'    => 'required|string',
            'password' => 'required|string',
        ]);

        // Cari user berdasarkan email
        $user = User::with('role')->where('email', $validated['email'])->first();

        // Validasi user dan password
        if (!$user || !Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Email atau password salah.',
            ], 401);
        }

        // Cek status aktif akun
        if (strtolower($user->status ?? '') !== 'aktif') {
            $msg = strtolower($user->status ?? '') === 'menunggu_verifikasi'
                ? 'Pendaftaran akun Anda sedang dalam proses verifikasi oleh Pimpinan RTPU.'
                : 'Akun tidak aktif. Silakan hubungi administrator.';

            return response()->json([
                'success' => false,
                'message' => $msg,
            ], 403);
        }

        // Buat Sanctum token
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login berhasil.',
            'data'    => [
                'token'       => $token,
                'user'        => [
                    'id_user'   => $user->id_user,
                    'nama_user' => $user->nama_user,
                    'email'     => $user->email,
                    'jurusan'   => $user->jurusan,
                    'no_telp'   => $user->no_telp,
                    'avatar'    => $user->avatar ? '/storage/' . $user->avatar : null,
                    'status'    => $user->status,
                    'role'      => $user->role ? $user->role->nama_role : null,
                ],
                'permissions' => $user->getPermissions(),
            ],
        ]);
    }

    /**
     * UC-02: Melakukan Registrasi Customer
     */
    public function register(Request $request)
    {
        $validated = $request->validate([
            'nama_user' => 'required|string|max:150',
            'email'     => 'required|email|max:150|unique:user,email',
            'password'  => 'required|string|min:6|confirmed',
            'no_telp'   => ['nullable', 'regex:/^(?:\+62|62|0)8\d{8,11}$/'],
            'alamat'    => 'nullable|string',
            'no_ktp'    => 'nullable|string|max:50|unique:user,no_ktp',
            'no_npwp'   => 'nullable|string|max:50|unique:user,no_npwp',
            'nim_nip'   => 'nullable|string|max:30|unique:user,nim_nip',
        ], [
            'no_telp.regex' => 'Nomor telepon harus diawali 08 (atau +62) dan terdiri dari 10 sampai 13 digit.',
        ]);

        // Role default saat registrasi adalah Customer
        $customerRole = Role::where('nama_role', 'Customer')->first();

        $user = User::create([
            'id_role'   => $customerRole ? $customerRole->id_role : null,
            'nama_user' => $validated['nama_user'],
            'email'     => $validated['email'],
            'password'  => $validated['password'], // otomatis di-hash via casts 'password' => 'hashed'
            'no_telp'   => $validated['no_telp'] ?? null,
            'alamat'    => $validated['alamat'] ?? null,
            'no_ktp'    => $validated['no_ktp'] ?? null,
            'no_npwp'   => $validated['no_npwp'] ?? null,
            'nim_nip'   => $validated['nim_nip'] ?? null,
            'status'    => 'aktif',
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Registrasi berhasil.',
            'data'    => [
                'token' => $token,
                'user'  => [
                    'id_user'   => $user->id_user,
                    'nama_user' => $user->nama_user,
                    'email'     => $user->email,
                    'role'      => 'Customer',
                ],
            ],
        ], 201);
    }

    /**
     * Pendaftaran Admin Pengelola Jurusan (Mirip Seller Onboarding di E-Commerce)
     */
    public function registerPengelola(Request $request)
    {
        $allowedJurusan = [
            'Teknik Mesin',
            'Teknik Elektro',
            'Teknik Sipil',
            'Teknik Informatika dan Komputer',
            'Teknik Grafika dan Penerbitan',
            'Akuntansi',
            'Administrasi Niaga',
        ];

        $validated = $request->validate([
            'nama_user' => 'required|string|max:150',
            'email'     => 'required|email|max:150|unique:user,email',
            'password'  => 'required|string|min:6|confirmed',
            'jurusan'   => 'required|string|in:' . implode(',', $allowedJurusan),
            'no_telp'   => ['nullable', 'regex:/^(?:\+62|62|0)8\d{8,11}$/'],
            'alamat'    => 'nullable|string',
            'no_ktp'    => 'nullable|string|max:50|unique:user,no_ktp',
            'no_npwp'   => 'nullable|string|max:50|unique:user,no_npwp',
            'nim_nip'   => 'nullable|string|max:30|unique:user,nim_nip',
        ], [
            'no_telp.regex' => 'Nomor telepon harus diawali 08 (atau +62) dan terdiri dari 10 sampai 13 digit.',
        ]);

        $pengelolaRole = Role::where('nama_role', 'Admin Pengelola')->first();

        $user = User::create([
            'id_role'   => $pengelolaRole ? $pengelolaRole->id_role : null,
            'jurusan'   => $validated['jurusan'],
            'nama_user' => $validated['nama_user'],
            'email'     => $validated['email'],
            'password'  => $validated['password'],
            'no_telp'   => $validated['no_telp'] ?? null,
            'alamat'    => $validated['alamat'] ?? null,
            'no_ktp'    => $validated['no_ktp'] ?? null,
            'no_npwp'   => $validated['no_npwp'] ?? null,
            'nim_nip'   => $validated['nim_nip'] ?? null,
            'status'    => 'menunggu_verifikasi', // Memerlukan verifikasi pimpinan RTPU
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Pendaftaran pengelola berhasil diajukan. Akun menunggu verifikasi oleh Pimpinan RTPU.',
            'data'    => [
                'user'  => [
                    'id_user'   => $user->id_user,
                    'nama_user' => $user->nama_user,
                    'email'     => $user->email,
                    'jurusan'   => $user->jurusan,
                    'role'      => 'Admin Pengelola',
                    'status'    => $user->status,
                ],
            ],
        ], 201);
    }

        public function updateProfil(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'no_telp' => ['nullable', 'regex:/^(?:\+62|62|0)8\d{8,11}$/'],
            'alamat'  => 'nullable|string|max:500',
            'jurusan' => 'nullable|string|max:100',
            'nim_nip' => 'nullable|string|max:30|unique:user,nim_nip,' . $user->id_user . ',id_user',
            'no_ktp'  => 'nullable|string|max:32|unique:user,no_ktp,' . $user->id_user . ',id_user',
            'no_npwp' => 'nullable|string|max:32|unique:user,no_npwp,' . $user->id_user . ',id_user',
        ], [
            'no_telp.regex' => 'Nomor telepon harus diawali 08 (atau +62) dan terdiri dari 10 sampai 13 digit.',
        ]);

        // Hanya field di atas yang bisa diubah sendiri (email, role, status tidak)
        $user->forceFill($validated)->save();

        return $this->me($request);
    }

    public function updateAvatar(Request $request)
    {
        $request->validate([
            'avatar' => 'required|image|mimes:jpg,jpeg,png|max:2048',
        ], [
            'avatar.max'   => 'Ukuran foto maksimal 2 MB.',
            'avatar.mimes' => 'Format foto harus JPG atau PNG.',
        ]);

        $user = $request->user();
        $lama = $user->avatar;

        $path = $request->file('avatar')->store('avatar', 'public');
        $user->forceFill(['avatar' => $path])->save();

        if ($lama) {
            try {
                \Illuminate\Support\Facades\Storage::disk('public')->delete($lama);
            } catch (\Throwable $e) {
                report($e);
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Foto profil berhasil diperbarui.',
            'data'    => ['avatar' => '/storage/' . $path],
        ]);
    }

    /**
     * Ubah password user yang sedang login
     */
    public function updatePassword(Request $request)
    {
        $validated = $request->validate([
            'current_password' => 'required|string',
            'password'         => ['required', 'confirmed', 'different:current_password', Password::min(8)->mixedCase()->numbers()],
        ]);

        $user = $request->user();

        if (!Hash::check($validated['current_password'], $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Password saat ini salah.',
                'errors'  => ['current_password' => ['Password saat ini salah.']],
            ], 422);
        }

        // Plain text: otomatis di-hash oleh cast 'hashed' di model User
        $user->forceFill(['password' => $validated['password']])->save();

        // Cabut token di perangkat lain, token yang sedang dipakai tetap hidup
        $currentId = $request->user()->currentAccessToken()->id;
        $user->tokens()->where('id', '!=', $currentId)->delete();

        return response()->json([
            'success' => true,
            'message' => 'Password berhasil diperbarui.',
        ]);
    }

    /**
     * Mengambil data profil user yang sedang login beserta izin/permissions
     */
    public function me(Request $request)
    {
        $user = $request->user()->load('role');

        return response()->json([
            'success' => true,
            'data'    => [
                'user' => [
                    'id_user'   => $user->id_user,
                    'nama_user' => $user->nama_user,
                    'email'     => $user->email,
                    'jurusan'   => $user->jurusan,
                    'nim_nip'   => $user->nim_nip,
                    'no_telp'   => $user->no_telp,
                    'avatar'    => $user->avatar ? '/storage/' . $user->avatar : null,
                    'alamat'    => $user->alamat,
                    'no_ktp'    => $user->no_ktp,
                    'foto_ktp'  => $user->file_ktp ?: $user->foto_ktp,
                    'no_npwp'   => $user->no_npwp,
                    'foto_npwp' => $user->file_npwp ?: $user->foto_npwp,
                    'status'    => $user->status,
                    'created_at' => $user->created_at,
                    'role'      => $user->role ? $user->role->nama_role : null,
                ],
                'permissions' => $user->getPermissions(),
            ],
        ]);
    }

    /**
     * Melakukan Logout (revokasi token)
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Logout berhasil.',
        ]);
    }
}
