import apiClient from '@/lib/apiClient';

/**
 * Mengambil daftar log aktivitas sistem dengan parameter filter & pagination
 * GET /admin/activity-logs
 * @param {Object} params { search, activity, startDate, endDate, page, per_page }
 */
export async function getActivityLogsApi(params = {}) {
  const { data } = await apiClient.get('/admin/activity-logs', { params });
  return data;
}

