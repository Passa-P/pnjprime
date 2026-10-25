import { useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import {
  UserRound,
  ArrowLeft,
  LayoutDashboard,
  LogOut,
  View,
} from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import { ROLES, ROLE_LABELS } from '@/features/auth/constants/roles.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import styles from './ProfilePopover.module.css';

export default function ProfilePopover({ onClose, variant = 'portal' }) {
  const popoverRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const isPortal = variant === 'portal';
  const isDirector = user?.role === ROLES.DIREKTUR;

  const destination = isPortal
    ? ROUTES.HOME
    : isDirector
      ? ROUTES.MONITORING
      : ROUTES.DASHBOARD;

  const destinationLabel = isPortal
    ? 'Beranda'
    : isDirector
      ? 'Monitoring'
      : 'Dashboard';

  const DestinationIcon = isPortal
    ? ArrowLeft
    : isDirector
      ? View
      : LayoutDashboard;

  useEffect(() => {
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
  }, [onClose]);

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
    <section ref={popoverRef} className={styles.popover}>
      <div className={styles.profileInfo}>
        <div className={styles.avatar}>
          <UserRound size={23} />
        </div>

        <div>
          <strong>{user?.name ?? 'Pengguna'}</strong>
          <p>{user?.email ?? 'Email belum tersedia'}</p>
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
          <span>Profil Settings</span>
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
