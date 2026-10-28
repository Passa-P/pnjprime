import { useCallback, useEffect, useMemo, useState } from 'react';

import { AuthContext } from './AuthContext';
import { loginApi, logoutApi, getMeApi } from '@/features/auth/services/authService';

const TOKEN_KEY = 'auth_token';

/**
 * Memetakan data user dari response API backend
 * ke shape yang dipakai oleh seluruh aplikasi frontend.
 * Backend mengembalikan: { id_user, nama, email, role: { nama_role }, permissions }
 */
function normalizeUser(apiUser, permissions = {}) {
  // Mapping nama role backend → konstanta role frontend
  const ROLE_NAME_MAP = {
    'Super Admin': 'super_admin',
    'Admin RTPU': 'admin_rtpu',
    'Admin P3M': 'admin_p3m',
    'Admin Pengelola': 'admin_pengelola',
    'Pimpinan RTPU': 'pimpinan_rtpu',
    Direktur: 'direktur',
    Customer: 'customer',
  };

  // Backend mengembalikan role sebagai string langsung, bukan objek
  const roleLabel = typeof apiUser.role === 'string' ? apiUser.role : (apiUser.role?.nama_role ?? '');
  const roleKey = ROLE_NAME_MAP[roleLabel] ?? roleLabel.toLowerCase().replace(/\s+/g, '_');

  return {
    id: apiUser.id_user,
    // Backend menggunakan 'nama_user', bukan 'nama'
    name: apiUser.nama_user ?? apiUser.nama ?? '',
    email: apiUser.email,
    jurusan: apiUser.jurusan ?? null,
    noTelp: apiUser.no_telp ?? '',
    status: apiUser.status ?? 'aktif',
    role: roleKey,
    roleLabel,
    permissions,
  };
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // true selama restore session dari localStorage (splash/loading awal)
  const [isLoading, setIsLoading] = useState(true);

  // ─── Restore session saat aplikasi dibuka ────────────────────────────────
  useEffect(() => {
    const savedToken = localStorage.getItem(TOKEN_KEY);
    if (!savedToken) {
      setIsLoading(false);
      return;
    }

    getMeApi()
      .then((response) => {
        // GET /auth/me juga membungkus dalam { data: { user, permissions } }
        const payload = response.data ?? response;
        setUser(normalizeUser(payload.user, payload.permissions));
      })
      .catch(() => {
        // Token tidak valid / expired — bersihkan
        localStorage.removeItem(TOKEN_KEY);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  // ─── Login ───────────────────────────────────────────────────────────────
  const login = useCallback(async (identifier, password) => {
    try {
      const response = await loginApi(identifier, password);

      // Backend mengembalikan { success, message, data: { token, user, permissions } }
      const { token, user: apiUser, permissions } = response.data;

      localStorage.setItem(TOKEN_KEY, token);
      const normalized = normalizeUser(apiUser, permissions);
      setUser(normalized);

      return { success: true, user: normalized };
    } catch (err) {
      const status = err.response?.status;
      const serverMessage = err.response?.data?.message;

      let message = 'Terjadi kesalahan. Silakan coba lagi.';
      if (status === 401 || status === 422) {
        message = serverMessage ?? 'Email/username atau kata sandi salah.';
      } else if (status === 403) {
        message = serverMessage ?? 'Akun Anda tidak aktif. Hubungi administrator.';
      } else if (!err.response) {
        message = 'Tidak dapat terhubung ke server. Periksa koneksi Anda.';
      }

      return { success: false, message };
    }
  }, []);

  // ─── Logout ──────────────────────────────────────────────────────────────
  const logout = useCallback(async () => {
    try {
      await logoutApi();
    } catch {
      // Tetap logout meski request gagal (misal token sudah expired)
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
    }
  }, []);

  // ─── Context value ────────────────────────────────────────────────────────
  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      logout,
    }),
    [user, isLoading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
