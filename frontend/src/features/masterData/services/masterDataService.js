import apiClient from '@/lib/apiClient';

/**
 * Mengambil seluruh data master yang dikelompokkan berdasarkan kategori & grup.
 * GET /admin/master-data
 */
export async function getMasterDataApi() {
  const { data } = await apiClient.get('/admin/master-data');
  return data;
}

/**
 * Menambahkan pilihan data master baru.
 * POST /admin/master-data
 * @param {Object} payload { category, group_id, name, status }
 */
export async function createMasterDataItemApi(payload) {
  const { data } = await apiClient.post('/admin/master-data', payload);
  return data;
}

/**
 * Memperbarui data master yang ada.
 * PUT /admin/master-data/:id
 * @param {string|number} id
 * @param {Object} payload { name, status }
 */
export async function updateMasterDataItemApi(id, payload) {
  const { data } = await apiClient.put(`/admin/master-data/${id}`, payload);
  return data;
}

/**
 * Mengubah status aktif/nonaktif data master.
 * PATCH /admin/master-data/:id/toggle-status
 * @param {string|number} id
 */
export async function toggleMasterDataStatusApi(id) {
  const { data } = await apiClient.patch(`/admin/master-data/${id}/toggle-status`);
  return data;
}

/**
 * Menghapus pilihan data master.
 * DELETE /admin/master-data/:id
 * @param {string|number} id
 */
export async function deleteMasterDataItemApi(id) {
  const { data } = await apiClient.delete(`/admin/master-data/${id}`);
  return data;
}

