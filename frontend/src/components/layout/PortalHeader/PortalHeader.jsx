import { useState } from 'react';
import { useLocation, Link, matchPath, useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, MessageCircleMore } from 'lucide-react';
import { FaUser } from 'react-icons/fa6';

import { ROUTES } from '@/constants/routes.constants';
import { ROLES, ROLE_LABELS } from '@/features/auth/constants/roles.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import { MOCK_CATALOG_SUBMISSIONS } from '@/pages/admin-p3m/CatalogSubmissionHistory/catalogSubmissionData';
import { MOCK_CATALOG_VERIFICATION } from '@/pages/pimpinan-rtpu/CatalogVerificationHistory/catalogVerificationData';

import NotificationPopover from './NotificationPopover';
import ProfilePopover from './ProfilePopover';
import styles from './PortalHeader.module.css';

const DASHBOARD_INFO = {
  [ROLES.CUSTOMER]: {
    title: 'Dashboard',
    subtitle: 'Selamat datang di PNJ PRIME',
  },
  [ROLES.SUPER_ADMIN]: {
    title: 'Dashboard Super Admin',
    subtitle: 'Selamat datang kembali, lihat ringkasan sistem hari ini',
  },
};

const CATALOG_SUBMISSION_INFO = {
  [ROLES.ADMIN_RTPU]: {
    title: 'Pengajuan  Katalog Produk / Ruangan / Jasa',
    subtitle: 'Ajukan katalog terbaru',
  },
  [ROLES.ADMIN_P3M]: {
    title: 'Dashboard dan Pengajuan Katalog',
    subtitle: 'Ajukan katalog terbaru',
  },
};

const PAGE_INFO = [
  {
    path: ROUTES.PROFILE,
    title: 'Profile Settings',
    subtitle: 'Informasi lengkap data Anda',
  },
  {
    path: ROUTES.PROFILE_EDIT,
    title: 'Edit Profile',
    subtitle: 'Kelola informasi profil Anda',
    showBackButton: true,
  },
  {
    path: ROUTES.MY_ORDERS,
    title: 'Pesanan Saya & Riwayat Pesanan',
    subtitle: 'Lihat dan kelola semua pesanan yang telah Anda buat',
  },
  {
    path: ROUTES.PAYMENT,
    title: 'Pembayaran & Tagihan',
    subtitle: 'Kelola dan selesaikan semua tagihan pembayaran',
  },
  {
    path: ROUTES.REFUNDS,
    title: 'Pengembalian Dana',
    subtitle: 'Pantau status pengajuan pengembalian dana',
  },
  {
    path: ROUTES.CATALOG_MANAGEMENT,
    title: 'Daftar Semua Katalog',
    subtitle: 'Lihat dan kelola semua katalog',
  },
  {
    path: ROUTES.LAYANAN_REQUESTS,
    title: 'List Pengajuan Layanan (Katalog)',
    subtitle: 'Verifikasi semua pengajuan layanan',
  },
  {
    path: ROUTES.LAYANAN_VERIFICATION_HISTORY,
    title: 'Riwayat Verifikasi Pengajuan Layanan (Katalog)',
    subtitle: 'Lihat semua riwayat verifikasi pengajuan layanan',
  },
  {
    path: ROUTES.CATALOG_SUBMISSION_HISTORY,
    title: 'Riwayat Pengajuan Katalog',
    subtitle: 'Lihat riwayat semua pengajuan katalog',
  },
  {
    path: ROUTES.CATALOG_SUBMISSION_LIST,
    title: 'List Pengajuan Katalog',
    subtitle: 'Daftar pengajuan katalog, produk, dan jasa',
  },
  {
    path: ROUTES.CATALOG_VERIFICATION_HISTORY,
    title: 'Riwayat Verifikasi Katalog',
    subtitle:
      'Daftar riwayat verifikasi pengajuan katalog produk, ruangan, jasa',
  },
  {
    path: ROUTES.MONITORING,
    title: 'Pemantauan Riwayat Produk',
    subtitle: 'Pantau dan kelola semua produk dan ruangan',
  },
  {
    path: ROUTES.USER_MANAGEMENT,
    title: 'Manajemen Pengguna',
    subtitle: 'Lihat & kelola pengguna',
  },
  {
    path: ROUTES.USER_CREATE,
    title: 'Tambah Pengguna Baru',
    breadcrumb: [
      { label: 'Manajemen Pengguna', path: ROUTES.USER_MANAGEMENT },
      { label: 'Tambah Pengguna' },
    ],
  },
  {
    path: ROUTES.USER_DETAIL,
    title: 'Detail Pengguna',
    breadcrumb: [
      { label: 'Manajemen Pengguna', path: ROUTES.USER_MANAGEMENT },
      { label: 'Detail Pengguna' },
    ],
  },
  {
    path: ROUTES.USER_EDIT,
    title: 'Edit Pengguna',
    breadcrumb: [
      { label: 'Manajemen Pengguna', path: ROUTES.USER_MANAGEMENT },
      { label: 'Edit Pengguna' },
    ],
  },
  {
    path: ROUTES.ROLE_MANAGEMENT,
    title: 'Manajemen Role',
    subtitle: 'Lihat, tambah & kelola role & hak akses',
  },
  {
    path: ROUTES.ROLE_CREATE,
    title: 'Tambah Role Baru',
    breadcrumb: [
      { label: 'Manajemen Role', path: ROUTES.ROLE_MANAGEMENT },
      { label: 'Tambah Role' },
    ],
  },
  {
    path: ROUTES.ROLE_EDIT,
    title: 'Edit Role',
    breadcrumb: [
      { label: 'Manajemen Role', path: ROUTES.ROLE_MANAGEMENT },
      { label: 'Edit Role' },
    ],
  },
  {
    path: ROUTES.ACTIVITY_LOG,
    title: 'Log Aktivitas',
    subtitle: 'Lihat semua aktivitas',
  },
];

export default function PortalHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activePopover, setActivePopover] = useState(null);
  const { user } = useAuth();

  const submissionDetailMatch = matchPath(
    {
      path: `${ROUTES.CATALOG_SUBMISSION_HISTORY}/:id`,
      end: true,
    },
    location.pathname
  );

  const submissionDetail = submissionDetailMatch
    ? MOCK_CATALOG_SUBMISSIONS.find(
        (item) => String(item.id) === submissionDetailMatch.params.id
      )
    : null;

  const verificationDetailMatch = matchPath(
    {
      path: ROUTES.CATALOG_VERIFICATION_DETAIL,
      end: true,
    },
    location.pathname
  );

  const isVerificationDetail =
    verificationDetailMatch && /^\d+$/.test(verificationDetailMatch.params.id);

  const verificationDetail = verificationDetailMatch
    ? MOCK_CATALOG_VERIFICATION.find(
        (item) => String(item.id) === verificationDetailMatch.params.id
      )
    : null;

  const page =
    location.pathname === ROUTES.DASHBOARD
      ? (DASHBOARD_INFO[user?.role] ?? {
          title: 'Dashboard',
          subtitle: 'Selamat datang di PNJ PRIME',
        })
      : location.pathname === ROUTES.CATALOG_SUBMISSION
        ? (CATALOG_SUBMISSION_INFO[user?.role] ?? {
            title: 'Pengajuan Katalog',
            subtitle: 'Ajukan katalog terbaru',
          })
        : submissionDetailMatch
          ? {
              title: submissionDetail?.noProduk ?? 'Detail Pengajuan',
              breadcrumb: [
                {
                  label: 'Riwayat Pengajuan',
                  path: ROUTES.CATALOG_SUBMISSION_HISTORY,
                },
                { label: 'Detail' },
              ],
            }
          : isVerificationDetail
            ? {
                title:
                  verificationDetail?.noProduk ?? 'Detail Verifikasi Katalog',
                breadcrumb: [
                  {
                    label: 'Pengajuan Katalog',
                    path: ROUTES.CATALOG_VERIFICATION_HISTORY,
                  },
                  { label: 'Detail' },
                ],
              }
            : PAGE_INFO.find((item) =>
                matchPath({ path: item.path, end: true }, location.pathname)
              ) ||
              PAGE_INFO.find((item) =>
                location.pathname.startsWith(`${item.path}/`)
              ) || {
                title: 'PNJ PRIME',
                subtitle: 'Layanan terpadu Politeknik Negeri Jakarta',
              };

  const isPimpinanRTPU = user?.role === ROLES.PIMPINAN_RTPU;

  const pageInfo =
    isPimpinanRTPU && location.pathname === ROUTES.MONITORING
      ? {
          ...page,
          title: 'Pemantauan Layanan Katalog',
          subtitle:
            'Pantau dan lihat semua layanan yang telah dipesan customer',
        }
      : page;

  return (
    <header className={styles.header}>
      <div className={styles.pageInfo}>
        {pageInfo.breadcrumb && (
          <div className={styles.breadcrumb}>
            {pageInfo.breadcrumb.map((item, index) => (
              <span key={item.label}>
                {index > 0 && <span> / </span>}

                {item.path ? (
                  <Link to={item.path}>{item.label}</Link>
                ) : (
                  <span className={styles.breadcrumbActive}>{item.label}</span>
                )}
              </span>
            ))}
          </div>
        )}

        <div className={styles.titleWrapper}>
          {pageInfo.showBackButton && (
            <button
              type="button"
              className={styles.backButton}
              onClick={() => navigate(-1)}
              aria-label="Kembali"
            >
              <ArrowLeft size={22} />
            </button>
          )}

          <div className={styles.titleContent}>
            <h1>{pageInfo.title}</h1>

            {!pageInfo.breadcrumb && pageInfo.subtitle && (
              <p>{pageInfo.subtitle}</p>
            )}
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <div
          className={styles.popoverAnchor}
          onMouseEnter={() => setActivePopover('notifications')}
          onMouseLeave={() => setActivePopover(null)}
        >
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Notifikasi"
            aria-expanded={activePopover === 'notifications'}
          >
            <Bell size={21} />
            <span className={styles.notificationDot} />
          </button>

          {activePopover === 'notifications' && (
            <NotificationPopover
              type="notifications"
              onClose={() => setActivePopover(null)}
            />
          )}
        </div>

        <div
          className={styles.popoverAnchor}
          onMouseEnter={() => setActivePopover('messages')}
          onMouseLeave={() => setActivePopover(null)}
        >
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Pesan"
            aria-expanded={activePopover === 'messages'}
          >
            <MessageCircleMore size={21} />
            <span className={styles.notificationDot} />
          </button>

          {activePopover === 'messages' && (
            <NotificationPopover
              type="messages"
              onClose={() => setActivePopover(null)}
            />
          )}
        </div>

        <div
          className={styles.popoverAnchor}
          onMouseEnter={() => setActivePopover('profile')}
          onMouseLeave={() => setActivePopover(null)}
        >
          <button
            type="button"
            className={styles.profileButton}
            aria-label="Profil pengguna"
            aria-expanded={activePopover === 'profile'}
          >
            <span className={styles.avatar}>
              <FaUser size={28} />
            </span>

            <span className={styles.profileText}>
              <strong>{user?.name}</strong>
              <small>{ROLE_LABELS[user?.role] ?? 'User'}</small>
            </span>
          </button>

          {activePopover === 'profile' && (
            <ProfilePopover
              variant="portal"
              onClose={() => setActivePopover(null)}
            />
          )}
        </div>
      </div>
    </header>
  );
}
