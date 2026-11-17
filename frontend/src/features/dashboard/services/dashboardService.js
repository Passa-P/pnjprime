import apiClient from '@/lib/apiClient';

/**
 * Mengambil data ringkasan dashboard Super Admin (statistik, chart distribusi role, pengguna terbaru, aktivitas terbaru)
 * GET /admin/dashboard
 */
export async function getSuperAdminDashboardApi() {
  const { data } = await apiClient.get('/admin/dashboard');
  return data;
}

/**
 * Mengambil ringkasan dashboard umum / eksekutif
 * GET /dashboard/summary
 */
export async function getDashboardSummaryApi() {
  const { data } = await apiClient.get('/dashboard/summary');
  return data;
}

