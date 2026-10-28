import {
  LayoutDashboard,
  Package,
  History,
  CreditCard,
  Wallet,
  ClipboardCheck,
  View,
  UserCog,
} from 'lucide-react';
import { FaShieldAlt } from 'react-icons/fa';

import { ROLES } from '@/features/auth/constants/roles.constants';
import { ROUTES } from '@/constants/routes.constants';

export const SIDEBAR_NAVIGATION = {
  [ROLES.CUSTOMER]: [
    { label: 'Dashboard', path: ROUTES.DASHBOARD, Icon: LayoutDashboard },
    { label: 'Pesanan Saya', path: ROUTES.MY_ORDERS, Icon: History },
    { label: 'Pembayaran', path: ROUTES.PAYMENT, Icon: CreditCard },
    // { label: 'Pengembalian Dana', path: ROUTES.REFUNDS, Icon: Wallet },
  ],

  [ROLES.ADMIN_RTPU]: [
    {
      label: 'Kelola Katalog',
      path: ROUTES.CATALOG_MANAGEMENT,
      Icon: LayoutDashboard,
    },
    {
      label: 'Pengajuan Katalog',
      path: ROUTES.CATALOG_SUBMISSION,
      Icon: Package,
    },
    {
      label: 'List Pengajuan Layanan',
      path: ROUTES.LAYANAN_REQUESTS,
      Icon: ClipboardCheck,
    },
    {
      label: 'Riwayat Verifikasi Pengajuan Layanan',
      path: ROUTES.LAYANAN_VERIFICATION_HISTORY,
      Icon: ClipboardCheck,
    },
  ],

  [ROLES.ADMIN_P3M]: [
    {
      label: 'Kelola Katalog',
      path: ROUTES.CATALOG_MANAGEMENT,
      Icon: LayoutDashboard,
    },
    {
      label: 'Pengajuan Katalog',
      path: ROUTES.CATALOG_SUBMISSION,
      Icon: Package,
    },
    {
      label: 'Riwayat Pengajuan',
      path: ROUTES.CATALOG_SUBMISSION_HISTORY,
      Icon: History,
      end: false,
    },
  ],

  [ROLES.PIMPINAN_RTPU]: [
    {
      label: 'List Pengajuan Katalog',
      path: ROUTES.CATALOG_SUBMISSION_LIST,
      Icon: Package,
    },
    {
      label: 'Riwayat Verifikasi Katalog',
      path: ROUTES.CATALOG_VERIFICATION_HISTORY,
      Icon: History,
    },
    { label: 'Pemantauan', path: ROUTES.MONITORING, Icon: View },
  ],

  [ROLES.DIREKTUR]: [
    { label: 'Pemantauan', path: ROUTES.MONITORING, Icon: View },
  ],

  [ROLES.SUPER_ADMIN]: [
    { label: 'Dashboard', path: ROUTES.DASHBOARD, Icon: LayoutDashboard },
    {
      label: 'Manajemen Pengguna',
      path: ROUTES.USER_MANAGEMENT,
      Icon: UserCog,
      end: false,
    },
    {
      label: 'Manajemen Role',
      path: ROUTES.ROLE_MANAGEMENT,
      Icon: FaShieldAlt,
      end: false,
    },
    { label: 'Log Aktivitas', path: ROUTES.ACTIVITY_LOG, Icon: History },
    {
      label: 'List Pengajuan Katalog',
      path: ROUTES.CATALOG_SUBMISSION_LIST,
      Icon: Package,
    },
    {
      label: 'Riwayat Verifikasi Katalog',
      path: ROUTES.CATALOG_VERIFICATION_HISTORY,
      Icon: History,
    },
  ],
};
