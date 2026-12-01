import apiClient from '@/lib/apiClient';

// Menerima array biasa ATAU paginasi Laravel ({ data: [...] })
const toList = (payload) =>
  Array.isArray(payload) ? payload : (payload?.data ?? []);

export async function getProductDetailApi(id) {
  const response = await apiClient.get(`/katalog/produk/${id}`);
  return response.data.data || response.data;
}

export async function createPengajuanApi(payload) {
  const { data } = await apiClient.post('/pengajuan-layanan', payload);
  return data.data;
}

export async function konfirmasiPembayaranApi(payload) {
  const { data } = await apiClient.post('/pembayaran/konfirmasi', payload);
  return data.data;
}

// Riwayat pesanan milik user yang sedang login
export async function getMyOrdersApi(params = {}) {
  const { data } = await apiClient.get('/pengajuan-layanan/my', { params });
  return data.data;
}

// Semua pengajuan untuk admin. params.status boleh "A,B" (dipisah koma)
export async function getAdminPengajuanApi(params = {}) {
  const { data } = await apiClient.get('/admin/pengajuan-layanan', { params });
  return toList(data.data);
}

// Admin RTPU menyetujui / menolak pesanan
export async function verifikasiPengajuanApi(id, payload) {
  const { data } = await apiClient.patch(
    `/admin/pengajuan-layanan/${id}/verifikasi`,
    payload
  );
  return data;
}

// Customer menyelesaikan pesanannya sendiri
export async function selesaikanPengajuanApi(id) {
  const { data } = await apiClient.patch(`/pengajuan-layanan/${id}/selesai`);
  return data;
}

export async function getPengajuanDetailApi(id) {
  const { data } = await apiClient.get(`/pengajuan-layanan/${id}`);
  return data.data;
}