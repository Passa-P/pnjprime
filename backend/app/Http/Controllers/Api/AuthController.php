<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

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
            return response()->json([
                'success' => false,
                'message' => 'Akun tidak aktif. Silakan hubungi administrator.',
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
                    'no_telp'   => $user->no_telp,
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
            'no_telp'   => 'nullable|string|max:20',
            'alamat'    => 'nullable|string',
            'no_ktp'    => 'nullable|string|max:50|unique:user,no_ktp',
            'no_npwp'   => 'nullable|string|max:50|unique:user,no_npwp',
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
                    'no_telp'   => $user->no_telp,
                    'alamat'    => $user->alamat,
                    'no_ktp'    => $user->no_ktp,
                    'no_npwp'   => $user->no_npwp,
                    'status'    => $user->status,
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
