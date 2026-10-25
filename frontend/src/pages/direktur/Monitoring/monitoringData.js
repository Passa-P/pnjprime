import { TrendingUp, PackageCheck, ShieldCheck, Building2, Package } from 'lucide-react';
import { PiMoneyWavy } from "react-icons/pi";

import ruanganImg from '@/assets/images/ruangan-image.png';
import produkImg from '@/assets/images/produk-image.png';

export const MONITORING_CHIPS = [
  {
    id: 1,
    icon: TrendingUp,
    label: '+35 Katalog Terjual / Terbooking Hari ini',
  },
  {
    id: 2,
    icon: PackageCheck,
    label: '+8 Produk Unggulan Terdaftar',
  },
  {
    id: 3,
    icon: ShieldCheck,
    label: '+7 Produk Unggulan Terverifikasi',
  },
];

export const MONITORING_STATS = [
  {
    id: 1,
    title: 'TOTAL PESANAN RUANGAN',
    count: '45',
    subtext: 'Semua pesanan',
    icon: Building2,
    variant: 'primary',
    iconVariant: 'purple'
  },
  {
    id: 2,
    title: 'TOTAL PESANAN PRODUK',
    count: '45',
    subtext: 'Semua pesanan',
    icon: Package,
    iconVariant: 'blue',
  },
  {
    id: 3,
    title: 'PEMASUKAN RUANGAN',
    count: 'Rp 10.100.000',
    icon: PiMoneyWavy,
    subtext: 'Penghasilan hari ini',
    iconVariant: 'cyan',
  },
  {
    id: 4,
    title: 'PEMASUKAN PRODUK',
    count: 'Rp 8.900.000',
    subtext: 'Penghasilan hari ini',
    icon: PiMoneyWavy,
    iconVariant: 'cyan',
  },
];

export const OVERVIEW_CHARTS = [
  {
    id: 'produk-sales',
    title: 'PENJUALAN PRODUK',
    value: 'Rp 98.000.000',
    data: [40, 65, 50, 45, 80, 40],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  },
  {
    id: 'produk-rent',
    title: 'PENYEWAAN PRODUK',
    value: 'Rp 98.000.000',
    data: [25, 60, 55, 58, 85, 45],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  },
  {
    id: 'ruangan-rent',
    title: 'PENYEWAAN RUANGAN',
    value: 'Rp 98.000.000',
    data: [45, 68, 58, 50, 88, 42],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  },
];

export const MONITORING_TRANSACTIONS = [
  {
    id: 1,
    layananType: 'produkOrder',
    layananId: 1,
    bookingNo: 'BKG-2026-0081',
    title: 'Flipper Zero',
    location: 'Gedung PUT 301',
    image: produkImg,
    schedule: 'Dipesan 20 September 2026',
    totalPrice: 'Rp 2.600.000',
    orderStatus: 'approved',
    paymentStatus: 'paid',
    bankName: 'Transfer Bank',
    accountNo: '8819-0812-3646',
    canDownload: true,
    canViewDetail: true,
  },
  {
    id: 2,
    layananType: 'ruanganBooking',
    layananId: 2,
    bookingNo: 'BKG-2026-0082',
    title: 'Nama Ruangan',
    location: 'Gedung PUT 213 - Lt2',
    image: ruanganImg,
    schedule: 'Jumat, 11 September 2026 - Full Day (07.00 - 15.00)',
    totalPrice: 'Rp 1.300.000',
    orderStatus: 'pending',
    paymentStatus: 'unpaid',
    bankName: 'E-Wallet',
    accountNo: '8819-0812-3646',
    canViewDetail: true,
  },
  {
    id: 3,
    layananType: 'produkOrder',
    layananId: 1,
    bookingNo: 'BKG-2026-0083',
    title: 'Flipper Zero',
    location: 'Gedung PUT 301',
    image: produkImg,
    schedule: 'Dipesan 20 September 2026',
    totalPrice: 'Rp 1.300.000',
    orderStatus: 'pending',
    paymentStatus: 'paid',
    bankName: 'E-Wallet',
    accountNo: '8819-0812-3652',
    canViewDetail: true,
  },
  {
    id: 4,
    layananType: 'ruanganBooking',
    layananId: 2,
    bookingNo: 'BKG-2026-0083',
    title: 'Nama Ruangan',
    location: 'Gedung PUT 213 - Lt2',
    image: ruanganImg,
    schedule: 'Jumat, 11 September 2026 - Full Day (07.00 - 15.00)',
    totalPrice: 'Rp 1.300.000',
    orderStatus: 'cancelled',
    paymentStatus: 'expired',
    bankName: 'COD (Bayar Ditempat)',
    accountNo: '8819-0812-3654',
    canViewDetail: true,
  },
];
