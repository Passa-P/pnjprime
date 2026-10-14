import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, MessageCircleMore } from 'lucide-react';
import { FaUser } from "react-icons/fa6";

import { ROUTES } from '@/constants/routes.constants';
import NotificationPopover from './NotificationPopover';
import ProfilePopover from './ProfilePopover';
import styles from './PortalHeader.module.css';

const PAGE_INFO = [
  {
    path: ROUTES.DASHBOARD,
    title: 'Dashboard',
    subtitle: 'Selamat datang di PNJ PRIME',
  },
  {
    path: ROUTES.MY_ORDERS,
    title: 'Pesanan Saya & Riwayat Pesanan',
    subtitle: 'Lihat dan kelola semua pesanan yang telah anda buat',
  },
  {
    path: ROUTES.PAYMENT,
    title: 'Pembayaran & Tagihan',
    subtitle: 'Kelola dan selesaikan semua tagihan pembayaran',
  },
  {
    path: '/pengembalian-dana',
    title: 'Pengembalian Dana',
    subtitle: 'Pantau status pengajuan pengembalian dana',
  },
];

export default function PortalHeader() {
  const location = useLocation();
  const [activePopover, setActivePopover] = useState(null);

  const page = PAGE_INFO.find(
    (item) =>
      location.pathname === item.path ||
      location.pathname.startsWith(`${item.path}/`)
  ) || {
    title: 'PNJ PRIME',
    subtitle: 'Layanan terpadu Politeknik Negeri Jakarta',
  };

  const togglePopover = (name) => {
    setActivePopover((current) => (current === name ? null : name));
  };

  return (
    <header className={styles.header}>
      <div className={styles.pageInfo}>
        <h1>{page.title}</h1>
        <p>{page.subtitle}</p>
      </div>

      <div className={styles.actions}>
        <div className={styles.popoverAnchor}>
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Notifikasi"
            aria-expanded={activePopover === 'notifications'}
            onClick={() => togglePopover('notifications')}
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

        <div className={styles.popoverAnchor}>
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Pesan"
            aria-expanded={activePopover === 'messages'}
            onClick={() => togglePopover('messages')}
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

        <div className={styles.popoverAnchor}>
          <button
            type="button"
            className={styles.profileButton}
            aria-label="Profil pengguna"
            aria-expanded={activePopover === 'profile'}
            onClick={() => togglePopover('profile')}
          >
            <span className={styles.avatar}>
              <FaUser size={28} />
            </span>
            <span className={styles.profileText}>
              <strong>Putrangr</strong>
              <small>User</small>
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
