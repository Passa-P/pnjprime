import apiClient from '@/lib/apiClient';

/**
 * Mengambil daftar role, struktur modul & fitur, serta matriks hak akses saat ini.
 * GET /admin/roles-permissions
 */
export async function getRolesPermissionsApi() {
  const { data } = await apiClient.get('/admin/roles-permissions');
  return data;
}

/**
 * Menyimpan matriks hak akses seluruh role.
 * POST /admin/roles/permissions-matrix
 * @param {Object} permissions - format: { [roleId]: [featureId1, featureId2, ...] }
 */
export async function updatePermissionsMatrixApi(permissions) {
  const { data } = await apiClient.post('/admin/roles/permissions-matrix', {
    permissions,
  });
  return data;
}

/**
 * Menambahkan role baru.
 * POST /admin/roles
 */
export async function createRoleApi(payload) {
  const { data } = await apiClient.post('/admin/roles', payload);
  return data;
}

/**
 * Memperbarui nama role.
 * PUT /admin/roles/:id
 */
export async function updateRoleApi(id, payload) {
  const { data } = await apiClient.put(`/admin/roles/${id}`, payload);
  return data;
}

/**
 * Menghapus role.
 * DELETE /admin/roles/:id
 */
export async function deleteRoleApi(id) {
  const { data } = await apiClient.delete(`/admin/roles/${id}`);
  return data;
}

