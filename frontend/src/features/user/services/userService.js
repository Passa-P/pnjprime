import apiClient from '@/lib/apiClient';

/**
 * Mengambil daftar pengguna dengan filter dan pagination (server-side).
 * GET /admin/users?search=&role=&status=&page=&per_page=
 */
export async function getUsersApi(params = {}) {
  const { data } = await apiClient.get('/admin/users', { params });
  return data;
}

/**
 * Mengambil detail satu pengguna berdasarkan ID.
 * GET /admin/users/:id
 */
export async function getUserByIdApi(id) {
  const { data } = await apiClient.get(`/admin/users/${id}`);
  return data;
}

/**
 * Membuat pengguna baru.
 * POST /admin/users
 */
export async function createUserApi(payload) {
  const { data } = await apiClient.post('/admin/users', payload);
  return data;
}

/**
 * Memperbarui data pengguna.
 * PUT /admin/users/:id
 */
export async function updateUserApi(id, payload) {
  const { data } = await apiClient.put(`/admin/users/${id}`, payload);
  return data;
}

/**
 * Menghapus pengguna.
 * DELETE /admin/users/:id
 */
export async function deleteUserApi(id) {
  const { data } = await apiClient.delete(`/admin/users/${id}`);
  return data;
}

/**
 * Toggle status aktif/nonaktif pengguna.
 * PATCH /admin/users/:id/toggle-status
 */
export async function toggleUserStatusApi(id) {
  const { data } = await apiClient.patch(`/admin/users/${id}/toggle-status`);
  return data;
}

/**
 * Mengambil daftar master role untuk dropdown form.
 * GET /admin/roles
 */
export async function getRolesApi() {
  const { data } = await apiClient.get('/admin/roles');
  return data;
}

