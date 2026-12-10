import { useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { getRoleHome } from '@/features/auth/utils/getRoleHome';
import {
  UserRound,
  ArrowLeft,
  LayoutDashboard,
  LogOut,
  View,
  PackageSearch,
  FileText,
} from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import { ROLE_LABELS } from '@/features/auth/constants/roles.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import styles from './ProfilePopover.module.css';
import getMediaUrl from '@/utils/getMediaUrl';

export default function ProfilePopover({ onClose, variant = 'portal' }) {
  const popoverRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const isPortal = variant === 'portal';
  const isMobile = variant === 'mobile';
  const roleHome = getRoleHome(user?.role);
  const destination = isPortal ? ROUTES.HOME : roleHome.route;
  const destinationLabel = isPortal ? 'Beranda' : roleHome.label;

  const DestinationIcon = isPortal
    ? ArrowLeft
    : roleHome.route === ROUTES.CATALOG_MANAGEMENT
      ? PackageSearch
      : roleHome.route === ROUTES.CATALOG_SUBMISSION_LIST
        ? FileText
        : roleHome.route === ROUTES.MONITORING
          ? View
          : LayoutDashboard;

  useEffect(() => {
    if (isMobile) return;

    const handleOutsideClick = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        onClose?.();
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose?.();
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose, isMobile]);

  const handleLogout = () => {
    onClose?.();

    sessionStorage.setItem('logout_in_progress', '1');

    flushSync(() => logout());

    navigate(ROUTES.LOGIN, {
      replace: true,
      state: { fromLogout: true },
    });
  };

  return (
    <section
      ref={popoverRef}
      className={`${styles.popover} ${
        isPortal
          ? styles.portalPopover
          : variant === 'public'
            ? styles.publicPopover
            : isMobile
              ? styles.mobilePopover
              : ''
      }`}
    >
      <div className={styles.profileInfo}>
        <div className={styles.avatar}>
          {user?.avatar ? (
            <img
              src={getMediaUrl({ url_file: user.avatar }) || user.avatar}
              alt={user?.name ?? 'Foto profil'}
              className={styles.avatarPhoto}
            />
          ) : (
            <UserRound size={23} />
          )}
        </div>

        <div className={styles.profileText}>
          <strong>{user?.name ?? 'Pengguna'}</strong>

          {!isMobile && <p>{user?.email ?? 'Email belum tersedia'}</p>}

          <span>{ROLE_LABELS[user?.role] ?? 'User'}</span>
        </div>
      </div>

      <div className={styles.menu}>
        <Link to={destination} className={styles.menuItem} onClick={onClose}>
          <DestinationIcon size={17} />
          <span>{destinationLabel}</span>
        </Link>

        <Link to="/profile" className={styles.menuItem} onClick={onClose}>
          <UserRound size={17} />
          <span>Profile Settings</span>
        </Link>

        <button
          type="button"
          className={`${styles.menuItem} ${styles.logout}`}
          onClick={handleLogout}
        >
          <LogOut size={17} />
          <span>Keluar</span>
        </button>
      </div>
    </section>
  );
}
