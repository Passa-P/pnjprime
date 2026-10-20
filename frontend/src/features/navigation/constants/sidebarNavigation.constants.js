
import {
  LayoutDashboard,
  History,
  CreditCard,
  Wallet,
  ChartNetwork,
  ClipboardCheck,
  BriefcaseBusiness,
  FilePlus,
  FileClock,
  ChartNoAxesCombined,
  Users,
  ShieldCheck,
} from 'lucide-react';

import { ROLES } from '@/features/auth/constants/roles.constants';
import { ROUTES } from '@/constants/routes.constants';

export const SIDEBAR_NAVIGATION = {
  [ROLES.CUSTOMER]: [
    { label: 'Dashboard', path: ROUTES.DASHBOARD, Icon: LayoutDashboard },
    { label: 'Pesanan Saya', path: ROUTES.MY_ORDERS, Icon: History },
    { label: 'Pembayaran', path: ROUTES.PAYMENT, Icon: CreditCard },
    { label: 'Pengembalian Dana', path: ROUTES.REFUNDS, Icon: Wallet },
  ],

  [ROLES.ADMIN_RTPU]: [
    { label: 'Dashboard', path: ROUTES.DASHBOARD, Icon: LayoutDashboard },
    { label: 'Kelola Produk/Ruangan', path: ROUTES.PRODUCT_MANAGEMENT, Icon: History },
    { label: 'Kelola Pelayanan Jasa', path: ROUTES.ROOM_MANAGEMENT, Icon: ChartNetwork },
    { label: 'List Pengajuan Pelayanan', path: ROUTES.SERVICE_MANAGEMENT, Icon: ClipboardCheck },
  ],

  [ROLES.ADMIN_P3M]: [
    { label: 'Dashboard', path: ROUTES.DASHBOARD, Icon: LayoutDashboard },
    { label: 'Pengajuan Produk', path: ROUTES.PRODUCT_SUBMISSIONS, Icon: FilePlus },
    { label: 'Riwayat Pengajuan', path: ROUTES.PRODUCT_SUBMISSION_HISTORY, Icon: FileClock },
  ],

  [ROLES.PIMPINAN_RTPU]: [
    { label: 'Dashboard', path: ROUTES.DASHBOARD, Icon: LayoutDashboard },
    { label: 'Persetujuan Produk', path: ROUTES.PRODUCT_SUBMISSIONS, Icon: ClipboardCheck },
    { label: 'Monitoring Produk', path: ROUTES.PRODUCT_MONITORING, Icon: ChartNoAxesCombined },
  ],

  [ROLES.DIREKTUR]: [
    { label: 'Dashboard', path: ROUTES.DASHBOARD, Icon: LayoutDashboard },
    { label: 'Monitoring Produk', path: ROUTES.PRODUCT_MONITORING, Icon: ChartNoAxesCombined },
  ],

  [ROLES.SUPER_ADMIN]: [
    { label: 'Dashboard', path: ROUTES.DASHBOARD, Icon: LayoutDashboard },
    { label: 'Manajemen Akun', path: ROUTES.ACCOUNT_MANAGEMENT, Icon: Users },
    { label: 'Manajemen Role', path: ROUTES.ROLE_MANAGEMENT, Icon: ShieldCheck },
  ],
};
