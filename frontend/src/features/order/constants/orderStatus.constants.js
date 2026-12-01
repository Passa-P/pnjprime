import { Clock, Check, X } from 'lucide-react';
import { VscCircleFilled } from 'react-icons/vsc';
import { GoDotFill } from 'react-icons/go';

export const ORDER_STATUS_CONFIG = {
  pending: {
    label: 'Menunggu Persetujuan',
    variant: 'warning',
    icon: Clock,
    iconColor: '#E17100',
  },
  approved: {
    label: 'Disetujui / Proses',
    variant: 'success',
    icon: VscCircleFilled,
  },
  verifying: {
    label: 'Verifikasi Pembayaran',
    variant: 'warning',
    icon: Clock,
    iconColor: '#E17100',
  },
  rejected_payment: {
    label: 'Pembayaran Ditolak',
    variant: 'danger',
    icon: X,
  },
  completed: {
    label: 'Selesai',
    variant: 'muted',
    icon: Check,
  },
  cancelled: {
    label: 'Dibatalkan',
    variant: 'danger',
    icon: X,
  },
};

export const PAYMENT_STATUS_CONFIG = {
  unpaid: {
    label: 'Belum Mulai',
    variant: 'muted',
  },
  waiting: {
    label: 'Menunggu Pembayaran',
    variant: 'warning',
    icon: Clock,
    iconColor: '#E17100',
  },
  verifying: {
    label: 'Menunggu Verifikasi',
    variant: 'warning',
    icon: Clock,
    iconColor: '#E17100',
  },
  paid: {
    label: 'Lunas',
    variant: 'success',
    icon: Check,
  },
  expired: {
    label: 'Kadaluarsa',
    variant: 'muted',
  },
  failed: {
    label: 'Gagal',
    variant: 'danger',
    icon: X,
  },
  none: {
    label: 'Tanpa Pembayaran',
    variant: 'muted',
  },
};


export const VERIFICATION_STATUS_CONFIG = {
  verified: {
    label: 'Terverifikasi',
    variant: 'success',
    icon: GoDotFill,
  },
  rejected: {
    label: 'Ditolak',
    variant: 'danger',
    icon: GoDotFill,
  },
};
