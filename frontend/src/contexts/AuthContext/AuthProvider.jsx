import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './AuthContext';
import { loginApi, logoutApi, getMeApi } from '@/features/auth/services/authService';

const TOKEN_KEY = 'auth_token';

function normalizeUser(apiUser, permissions = {}) {
  const ROLE_NAME_MAP = {
    'Super Admin': 'super_admin',
    'Admin RTPU': 'admin_rtpu',
    'Admin P3M': 'admin_p3m',
    'Admin Pengelola': 'admin_pengelola',
    'Pimpinan RTPU': 'pimpinan_rtpu',
    Direktur: 'direktur',
    Customer: 'customer',
  };

  const roleLabel = typeof apiUser.role === 'string' ? apiUser.role : (apiUser.role?.nama_role ?? '');
  const roleKey = ROLE_NAME_MAP[roleLabel] ?? roleLabel.toLowerCase().replace(/\s+/g, '_');

  return {
    id: apiUser.id_user,
    name: apiUser.nama_user ?? apiUser.nama ?? '',
    email: apiUser.email,
    jurusan: apiUser.jurusan ?? null,
    nimNip: apiUser.nim_nip ?? '',
    noTelp: apiUser.no_telp ?? '',
    alamat: apiUser.alamat ?? '', // 👈 INI HARUS ADA
    noKtp: apiUser.no_ktp ?? '',
    noNpwp: apiUser.no_npwp ?? '',
    avatar: apiUser.avatar ?? null,
    status: apiUser.status ?? 'aktif',
    role: roleKey,
    roleLabel,
    permissions,
  };
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // 👇 Fungsi buat narik data user lengkap dari API
  const fetchUserProfile = useCallback(async () => {
    try {
      const response = await getMeApi();
      const payload = response.data ?? response;
      const normalized = normalizeUser(payload.user, payload.permissions);
      setUser(normalized);
      return normalized;
    } catch (error) {
      console.error("Gagal narik profil user:", error);
      throw error;
    }
  }, []);

  // Restore session saat aplikasi pertama kali dibuka
  useEffect(() => {
    const savedToken = localStorage.getItem(TOKEN_KEY);
    if (!savedToken) {
      setIsLoading(false);
      return;
    }

    fetchUserProfile()
      .catch((error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem(TOKEN_KEY);
          setUser(null);
          return;
        }

        // Gangguan server atau jaringan:
        // jangan menganggap pengguna otomatis logout.
        console.error('Gagal memulihkan sesi:', error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [fetchUserProfile]);

  // 👇 LOGIN: Paksa narik data lengkap dari API dulu
  const login = useCallback(async (identifier, password) => {
    try {
      const response = await loginApi(identifier, password);
      const { token, user: apiUser, permissions } = response.data;

      localStorage.setItem(TOKEN_KEY, token);
      
      // 👇 SETELAH DAPET TOKEN, LANGSUNG TARIK DATA LENGKAP (termasuk alamat)
      const normalized = normalizeUser(apiUser, permissions);
      setUser(normalized);

      // 👇 Paksa narik data terbaru dari API buat mastiin alamatnya ada
      try {
        const freshUser = await fetchUserProfile();
        return { success: true, user: freshUser };
      } catch {
        return { success: true, user: normalized };
      }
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
  }, [fetchUserProfile]);

  const logout = useCallback(async () => {
    try {
      await logoutApi();
    } catch {
      // ignore
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      logout,
      refreshUser: fetchUserProfile,
    }),
    [user, isLoading, login, logout, fetchUserProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
} 