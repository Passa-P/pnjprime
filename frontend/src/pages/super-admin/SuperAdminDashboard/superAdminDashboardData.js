import { Users, UserCheck, UserX, TrendingUp } from 'lucide-react';
import { UserPlus, BookUser, KeyRound, List } from 'lucide-react';
import { FaShieldAlt } from 'react-icons/fa';
import { GoDotFill } from 'react-icons/go';

import avatarImg from '@/assets/images/avatar-placeholder.png';

export const SUPER_ADMIN_STATS = [
  {
    id: 1,
    title: 'TOTAL PENGGUNA',
    count: '45',
    subtext: '+9 Pengguna baru',
    icon: Users,
    variant: 'primary',
    subtextLeftIcon: TrendingUp,
  },
  {
    id: 2,
    title: 'PENGGUNA AKTIF',
    count: '45',
    subtext: 'Akun aktif',
    icon: UserCheck,
    iconVariant: 'green',
    subtextLeftIcon: GoDotFill,
    subtextIconColor: '#00FF3B',
  },
  {
    id: 3,
    title: 'PENGGUNA NONAKTIF',
    count: '12',
    subtext: 'Perlu peninjauan akun',
    icon: UserX,
    iconVariant: 'red',
    subtextLeftIcon: GoDotFill,
    subtextIconColor: '#FF0000',
  },
  {
    id: 4,
    title: 'TOTAL ROLE',
    count: '8',
    subtext: 'Hak akses terkonfigurasi',
    icon: FaShieldAlt,
    iconVariant: 'cyan',
  },
];

export const ROLE_DISTRIBUTION_DATA = [
  { label: 'Customer', percentage: 40, count: 40, color: '#0F9D96' },
  { label: 'Admin RTPU', percentage: 20, count: 20, color: '#3FC7C1' },
  { label: 'Admin P3M', percentage: 15, count: 15, color: '#F4D44D' },
  { label: 'Pimpinan RTPU', percentage: 10, count: 10, color: '#F9A825' },
  { label: 'Super Admin', percentage: 8, count: 8, color: '#546E7A' },
  { label: 'Direktur', percentage: 7, count: 7, color: '#7E57C2' },
];

export const SUPER_ADMIN_SHORTCUTS = [
  {
    id: 'tambah-pengguna',
    title: 'Tambah Pengguna',
    description: 'Daftarkan user baru ke platform UI Solution.',
    icon: UserPlus,
    iconBg: '#F0FDFA',
    iconColor: '#0F9D96',
  },
  {
    id: 'buat-role',
    title: 'Buat Role Baru',
    description: 'Definisikan peran baru untuk hierarki sistem.',
    icon: BookUser,
    iconBg: '#FFFBEB',
    iconColor: '#D97706',
  },
  {
    id: 'atur-akses',
    title: 'Atur Hak Akses',
    description: 'Kelola perizinan fitur untuk setiap role.',
    icon: KeyRound,
    iconBg: '#EFF6FF',
    iconColor: '#2563EB',
  },
  {
    id: 'log-aktivitas',
    title: 'Lihat Log Aktivitas',
    description: 'Audit seluruh perubahan yang terjadi di sistem.',
    icon: List,
    iconBg: '#F8FAFC',
    iconColor: '#475569',
  },
];

export const RECENT_USERS = [
  {
    id: 'PNJ-2024-001',
    name: 'Andini Putri',
    avatar: avatarImg,
    role: 'Admin RTPU',
    status: 'active',
    date: '20 Sep 2026',
  },
  {
    id: 'PNJ-2024-002',
    name: 'Rizky Ramadhan',
    avatar: avatarImg,
    role: 'Customer',
    status: 'inactive',
    date: '19 Sep 2026',
  },
  {
    id: 'PNJ-2024-003',
    name: 'Fikri Haikal',
    avatar: avatarImg,
    role: 'Customer',
    status: 'active',
    date: '18 Sep 2026',
  },
  {
    id: 'PNJ-2024-004',
    name: 'Ahmad Dhani',
    avatar: avatarImg,
    role: 'Customer',
    status: 'inactive',
    date: '22 Sep 2026',
  },
];

export const RECENT_ACTIVITIES = [
  {
    id: 1,
    title: 'Admin Menambahkan Pengguna',
    description: "Putra menambahkan 'Andini Putri' ke sistem.",
    time: 'Baru saja',
    icon: UserPlus,
    iconBg: '#EFF6FF',
    iconColor: '#2563EB',
  },
  {
    id: 2,
    title: 'Update Hak Akses Role',
    description: "Role 'Kaprodi' diperbarui dengan izin akses baru.",
    time: '10 menit yang lalu',
    icon: FaShieldAlt,
    iconBg: '#ECFDF5',
    iconColor: '#059669',
  },
  {
    id: 3,
    title: 'Penonaktifan Akun',
    description: "Akun 'Rizky Ramadhan' dinonaktifkan oleh sistem.",
    time: '25 menit yang lalu',
    icon: UserX,
    iconBg: '#FEF2F2',
    iconColor: '#EF4444',
  },
];
