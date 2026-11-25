import {
  LayoutDashboard,
  Package,
  PackageCheck,
  History,
  CreditCard,
  ClipboardCheck,
  View,
  UserCog,
  Table2,
} from 'lucide-react';
import { FaShieldAlt } from 'react-icons/fa';

import { ROLES } from '@/features/auth/constants/roles.constants';
import { ROUTES } from '@/constants/routes.constants';

export const SIDEBAR_NAVIGATION = {
  [ROLES.CUSTOMER]: [
    {
      label: 'Dashboard',
      path: ROUTES.DASHBOARD,
      Icon: LayoutDashboard,
      requiredPermission: 'DASHBOARD_VIEW',
    },
    {
      label: 'Pesanan Saya',
      path: ROUTES.MY_ORDERS,
      Icon: History,
      requiredPermission: 'LAYANAN_VIEW',
    },
    {
      label: 'Pembayaran',
      path: ROUTES.PAYMENT,
      Icon: CreditCard,
      requiredPermission: 'BAYAR_VIEW',
    },
  ],

  [ROLES.ADMIN_RTPU]: [
    {
      label: 'Kelola Katalog',
      path: ROUTES.CATALOG_MANAGEMENT,
      Icon: LayoutDashboard,
      requiredPermission: 'PRODUK_VIEW',
    },
    {
      label: 'Pengajuan Katalog',
      path: ROUTES.CATALOG_SUBMISSION,
      Icon: Package,
      requiredPermission: 'PRODUK_CREATE',
    },
    {
      label: 'List Pengajuan Layanan',
      path: ROUTES.LAYANAN_REQUESTS,
      Icon: ClipboardCheck,
      requiredPermission: 'LAYANAN_VIEW',
    },
    {
      label: 'Riwayat Verifikasi Pengajuan Layanan',
      path: ROUTES.LAYANAN_VERIFICATION_HISTORY,
      Icon: ClipboardCheck,
      requiredPermission: 'LAYANAN_VERIFY',
    },
    {
      label: 'Katalog Terjual',
      path: ROUTES.SOLD_CATALOG,
      Icon: PackageCheck,
      end: false,
      requiredPermission: 'PRODUK_VIEW',
    },
  ],

  [ROLES.ADMIN_P3M]: [
    {
      label: 'Kelola Katalog',
      path: ROUTES.CATALOG_MANAGEMENT,
      Icon: LayoutDashboard,
      requiredPermission: 'PRODUK_VIEW',
    },
    {
      label: 'Pengajuan Katalog',
      path: ROUTES.CATALOG_SUBMISSION,
      Icon: Package,
      requiredPermission: 'PROD_UNG_CREATE',
    },
    {
      label: 'Riwayat Pengajuan',
      path: ROUTES.CATALOG_SUBMISSION_HISTORY,
      Icon: History,
      end: false,
      requiredPermission: 'PROD_UNG_VIEW',
    },
    {
      label: 'Katalog Terjual',
      path: ROUTES.SOLD_CATALOG,
      Icon: PackageCheck,
      end: false,
      requiredPermission: 'PROD_UNG_VIEW',
    },
  ],

  [ROLES.ADMIN_PENGELOLA]: [
    {
      label: 'Kelola Katalog',
      path: ROUTES.CATALOG_MANAGEMENT,
      Icon: LayoutDashboard,
      requiredPermission: 'PRODUK_VIEW',
    },
    {
      label: 'Pengajuan Katalog',
      path: ROUTES.CATALOG_SUBMISSION,
      Icon: Package,
      requiredPermission: 'PROD_UNG_CREATE',
    },
    {
      label: 'Riwayat Pengajuan',
      path: ROUTES.CATALOG_SUBMISSION_HISTORY,
      Icon: History,
      end: false,
      requiredPermission: 'PROD_UNG_VIEW',
    },
    {
      label: 'Katalog Terjual',
      path: ROUTES.SOLD_CATALOG,
      Icon: PackageCheck,
      end: false,
      requiredPermission: 'PROD_UNG_VIEW',
    },
  ],

  [ROLES.PIMPINAN_RTPU]: [
    {
      label: 'List Pengajuan Katalog',
      path: ROUTES.CATALOG_SUBMISSION_LIST,
      Icon: Package,
      requiredPermission: 'PROD_UNG_VERIFY',
    },
    {
      label: 'Riwayat Verifikasi Katalog',
      path: ROUTES.CATALOG_VERIFICATION_HISTORY,
      Icon: History,
      requiredPermission: 'PROD_UNG_VERIFY',
    },
    {
      label: 'Pemantauan',
      path: ROUTES.MONITORING,
      Icon: View,
      requiredPermission: 'DASHBOARD_VIEW',
    },
  ],

  [ROLES.DIREKTUR]: [
    {
      label: 'Pemantauan',
      path: ROUTES.MONITORING,
      Icon: View,
      requiredPermission: 'DASHBOARD_VIEW',
    },
  ],

  [ROLES.SUPER_ADMIN]: [
    {
      label: 'Dashboard',
      path: ROUTES.DASHBOARD,
      Icon: LayoutDashboard,
      requiredPermission: 'DASHBOARD_VIEW',
    },
    {
      label: 'Manajemen Pengguna',
      path: ROUTES.USER_MANAGEMENT,
      Icon: UserCog,
      end: false,
      requiredPermission: 'USER_VIEW',
    },
    {
      label: 'Manajemen Role',
      path: ROUTES.ROLE_MANAGEMENT,
      Icon: FaShieldAlt,
      end: false,
      requiredPermission: 'USER_VIEW',
    },
    {
      label: 'Log Aktivitas',
      path: ROUTES.ACTIVITY_LOG,
      Icon: History,
      requiredPermission: 'USER_VIEW',
    },
    {
      label: 'List Pengajuan Katalog',
      path: ROUTES.CATALOG_SUBMISSION_LIST,
      Icon: Package,
      requiredPermission: 'PROD_UNG_VERIFY',
    },
    {
      label: 'Riwayat Verifikasi Katalog',
      path: ROUTES.CATALOG_VERIFICATION_HISTORY,
      Icon: History,
      requiredPermission: 'PROD_UNG_VERIFY',
    },
    {
      label: 'Riwayat Verifikasi Katalog',
      path: ROUTES.CATALOG_VERIFICATION_HISTORY,
      Icon: History,
      requiredPermission: 'PROD_UNG_VERIFY',
    },
    {
      label: 'Master Data',
      path: ROUTES.MASTER_DATA,
      Icon: Table2,
      requiredPermission: 'USER_VIEW',
    },
  ],
};
