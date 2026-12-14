import apiClient from '@/lib/apiClient';
import {
  mapProduct, mapRoom, mapService,
  mapProductDetail, mapRoomDetail, mapServiceDetail,
} from '../utils/catalogMapper';

export async function getRoomsApi(params = {}) {
  const { data } = await apiClient.get('/katalog/ruangan', { params });
  return data.data.map(mapRoom);
}

export async function getProductsApi(params = {}) {
  const { data } = await apiClient.get('/katalog/produk', {
    params: {
      ...params,
      per_page: 50,
      urut: 'terbaru',
    },
  });

  return data.data.map(mapProduct);
}

export async function getServicesApi(params = {}) {
  const { data } = await apiClient.get('/katalog/jasa', { params });
  return data.data.map(mapService);
}

export async function getRoomDetailApi(id) {
  const { data } = await apiClient.get(`/katalog/ruangan/${id}`);
  return mapRoomDetail(data);
}

export async function getProductDetailApi(id) {
  const { data } = await apiClient.get(`/katalog/produk/${id}`);
  return mapProductDetail(data);
}

export async function getServiceDetailApi(id) {
  const { data } = await apiClient.get(`/katalog/jasa/${id}`);
  return mapServiceDetail(data);
}

export async function getJenisApi(tipe) {
  const { data } = await apiClient.get(`/katalog/jenis/${tipe}`);
  return data;
}

export async function getCatalogSummaryApi() {
  const { data } = await apiClient.get('/katalog/ringkasan');
  return data;
}

export async function getShippingMethodsApi(params = {}) {
  const { data } = await apiClient.get('/metode-pengiriman', { params });
  // Karena response backend: { success: true, data: [...] }
  return data.data; 
}

export async function getPaymentMethodsApi(params = {}) {
  const { data } = await apiClient.get('/metode-pembayaran', { params });
  return data.data;
}

export const createPengajuanApi = async (payload) => {
  const { data } = await apiClient.post('/pengajuan-layanan', payload);
  return data;
};

export const getUserProfileApi = async () => {
  const response = await apiClient.get('/auth/me'); // Sesuaikan endpoint-nya
  return response.data.data.user;
};