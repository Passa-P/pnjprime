import { generatePath } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants.js';

// Nilai bisa berupa angka/string langsung, atau objek per status pembayaran
// ({ waiting, paid, failed }). `fallback` dipakai jika kombinasi tidak terdaftar.
const ORDER_FLOW_CONFIG = {
  // 1. BELI PRODUK (Jual): /produk/:id/pemesanan
  produkOrder: {
    route: ROUTES.PRODUK_ORDER,
    stepMapping: {
      pending: { waiting: 2, paid: 3, fallback: 2 },
      approved: { waiting: 2, paid: 3, fallback: 3 },
      verifying: 3,
      rejected_payment: 2,
      cancelled: { fallback: 3 },
      completed: 3,
    },
    statusMapping: {
      pending: 'pending',
      approved: 'approved',
      verifying: 'pending',
      rejected_payment: 'approved',
      cancelled: 'cancelled',
      completed: 'approved',
    },
  },

  // 2. SEWA PRODUK: /produk-pengujian/:id/penyewaan
  produkBooking: {
    route: ROUTES.PRODUK_BOOKING,
    stepMapping: {
      pending: 3,
      approved: 3,
      verifying: 3,
      rejected_payment: 3,
      cancelled: 3,
      completed: 3,
    },
    statusMapping: {
      pending: 'pending',
      approved: 'approved',
      verifying: 'verifying',
      rejected_payment: 'approved',
      cancelled: 'cancelled',
      completed: 'approved',
    },
  },

  // 3. SEWA RUANGAN: /ruangan/:id/penyewaan
  ruanganBooking: {
    route: ROUTES.RUANGAN_BOOKING,
    stepMapping: {
      pending: 4,
      approved: 4,
      verifying: 4,
      rejected_payment: 4,
      cancelled: 4,
      completed: 4,
    },
    statusMapping: {
      pending: 'pending',
      approved: 'approved',
      verifying: 'verifying',
      rejected_payment: 'approved',
      cancelled: 'cancelled',
      completed: 'approved',
    },
  },
};

// 4. JASA: /jasa/:id/konsultasi (preview pengajuan + setujui/tolak admin)
ORDER_FLOW_CONFIG.jasa = {
  route: ROUTES.JASA_CONSULTATION,
  stepMapping: {
    pending: 1,
    approved: 1,
    verifying: 1,
    cancelled: 1,
    completed: 1,
  },
  statusMapping: {
    pending: 'pending',
    approved: 'approved',
    verifying: 'pending',
    cancelled: 'cancelled',
    completed: 'approved',
  },
};

// Ambil nilai dari mapping; kalau berupa objek, pilih berdasarkan status pembayaran
const resolve = (mapping, orderStatus, paymentStatus) => {
  const entry = mapping?.[orderStatus];
  if (entry && typeof entry === 'object') {
    return entry[paymentStatus] ?? entry.fallback;
  }
  return entry;
};

export default function getOrderNavigation(row) {
  const config = ORDER_FLOW_CONFIG[row?.layananType];

  if (!config || !row.layananId || !row.id) {
    return null;
  }

  const currentStep = resolve(
    config.stepMapping,
    row.orderStatus,
    row.paymentStatus
  );

  if (!currentStep) {
    return null;
  }

  const bookingStatus =
    resolve(config.statusMapping, row.orderStatus, row.paymentStatus) ||
    'pending';

  return {
    pathname: generatePath(config.route, { id: row.layananId }),
    state: {
      orderId: row.id,
      currentStep,
      bookingStatus,
    },
  };
}