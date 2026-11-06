import apiClient from '@/lib/apiClient';

export async function getProductDetailApi(id) {
  const response = await apiClient.get(`/katalog/produk/${id}`);
  // Tergantung backend, biasanya data produk ada di response.data.data
  const productData = response.data.data || response.data;
  return productData;
}

export async function createPengajuanApi(payload) {
  const { data } = await apiClient.post('/pengajuan-layanan', payload);
  return data.data;
}

export async function konfirmasiPembayaranApi(payload) {
  const { data } = await apiClient.post('/pembayaran/konfirmasi', payload);
  return data.data;
}

// Mengambil riwayat pesanan milik user yang sedang login
export async function getMyOrdersApi(params = {}) {
  const { data } = await apiClient.get('/pengajuan-layanan/my', { params });
  return data.data.data; // Mengambil array dari pagination Laravel
}

// Mengambil semua pengajuan untuk Admin RTPU
export async function getAdminPengajuanApi(params = {}) {
  const { data } = await apiClient.get('/admin/pengajuan-layanan', { params });
  return data.data.data; // Array dari pagination Laravel
}

// Fungsi untuk Admin RTPU menyetujui/menolak pesanan
export async function verifikasiPengajuanApi(id, payload) {
  const { data } = await apiClient.patch(`/admin/pengajuan-layanan/${id}/verifikasi`, payload);
  return data;
}