import {
  LayoutDashboard,
  Package,
  History,
  CreditCard,
  Wallet,
  ClipboardCheck,
  FilePlus,
  FileClock,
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
      path: ROUTES.ORDER_REQUESTS,
      Icon: ClipboardCheck,
    },
  ],

  [ROLES.ADMIN_P3M]: [
    { label: 'Dashboard', path: ROUTES.DASHBOARD, Icon: LayoutDashboard },
    {
      label: 'Pengajuan Produk',
      path: ROUTES.PRODUK_SUBMISSIONS,
      Icon: FilePlus,
    },
    {
      label: 'Riwayat Pengajuan',
      path: ROUTES.PRODUK_SUBMISSION_HISTORY,
      Icon: FileClock,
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
