<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckPermission
{
    /**
     * Memeriksa apakah pengguna memiliki hak akses (permission) untuk fitur tertentu.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @param  string  $featureCode  Kode fitur (misal: USER_VIEW, USER_CREATE, USER_EDIT, USER_DELETE)
     * @param  string|null  $action  Aksi spesifik: tambah, ubah, atau hapus (opsional)
     */
    public function handle(Request $request, Closure $next, string $featureCode, ?string $action = null): Response
    {
        $user = $request->user();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthenticated.',
            ], 401);
        }

        $permissions = $user->getPermissions();

        // 1. Cek apakah kode fitur terdaftar di hak akses role pengguna
        if (!isset($permissions[$featureCode])) {
            return response()->json([
                'success' => false,
                'message' => "Akses ditolak. Anda tidak memiliki izin untuk fitur '{$featureCode}'.",
            ], 403);
        }

        // 2. Jika dibutuhkan aksi spesifik (tambah / ubah / hapus), verifikasi nilainya
        if ($action !== null && $action !== '') {
            $normalizedAction = strtolower(trim($action));
            $hasActionPermission = !empty($permissions[$featureCode][$normalizedAction]);

            if (!$hasActionPermission) {
                return response()->json([
                    'success' => false,
                    'message' => "Akses ditolak. Anda tidak memiliki izin '{$normalizedAction}' pada fitur '{$featureCode}'.",
                ], 403);
            }
        }

        return $next($request);
    }
}

