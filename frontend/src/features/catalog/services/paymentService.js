import apiClient from '@/lib/apiClient';

// API buat narik metode pembayaran manual (rekening kampus)
export const getManualPaymentMethodsApi = async () => {
  const response = await apiClient.get('/metode-pembayaran?kategori=rekening_kampus');
  return response.data.data; // Mengembalikan array rekening
};

// API buat minta nomor VA ke Midtrans
export const createMidtransVaApi = async (payload) => {
  const response = await apiClient.post('/pembayaran/midtrans/create-va', payload);
  return response.data;
};