import apiClient from '@/lib/apiClient';

/**
 * Login pengguna dengan email dan password.
 * Endpoint: POST /api/auth/login
 *
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{ token: string, user: object, permissions: object }>}
 */
export async function loginApi(email, password) {
  const response = await apiClient.post('/auth/login', { email, password });
  return response.data;
}

/**
 * Logout — cabut token aktif dari server.
 * Endpoint: POST /api/auth/logout
 */
export async function logoutApi() {
  const response = await apiClient.post('/auth/logout');
  return response.data;
}

/**
 * Ambil data profil pengguna yang sedang login.
 * Endpoint: GET /api/auth/me
 *
 * @returns {Promise<{ user: object, permissions: object }>}
 */
export async function getMeApi() {
  const response = await apiClient.get('/auth/me');
  return response.data;
}
