import useAuth from './useAuth';

/**
 * Hook untuk memeriksa hak akses (permission) fitur dari pengguna yang sedang login.
 *
 * Struktur permission di user:
 * user.permissions = {
 *   'USER_VIEW': { tambah: false, ubah: false, hapus: false },
 *   'USER_CREATE': { tambah: true, ubah: false, hapus: false },
 *   ...
 * }
 */
export default function usePermissions() {
  const { user } = useAuth();

  const permissions = user?.permissions || {};

  /**
   * Cek apakah user memiliki izin untuk kode fitur tertentu.
   *
   * @param {string} permissionCode - Contoh: 'USER_VIEW', 'USER_CREATE', 'USER_EDIT', 'USER_DELETE'
   * @param {'tambah'|'ubah'|'hapus'} [action] - Aksi spesifik (opsional)
   * @returns {boolean}
   */
  const hasPermission = (permissionCode, action) => {
    if (!user) return false;

    const perm = permissions[permissionCode];
    if (!perm) return false;

    if (action) {
      return Boolean(perm[action]);
    }

    return true;
  };

  /**
   * Cek apakah user memiliki role tertentu.
   *
   * @param  {...string} roles
   * @returns {boolean}
   */
  const hasRole = (...roles) => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  return {
    user,
    permissions,
    hasPermission,
    hasRole,
  };
}

