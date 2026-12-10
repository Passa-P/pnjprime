import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { flushSync } from 'react-dom';
import { LogOut, UserRound, X } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import { ROLES, ROLE_LABELS } from '@/features/auth/constants/roles.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import { SIDEBAR_NAVIGATION } from '@/features/navigation/constants/sidebarNavigation.constants';

import Button from '@/components/ui/Button/Button';
import styles from './Sidebar.module.css';
import logo from '@/assets/images/logo.png';
import getMediaUrl from '@/utils/getMediaUrl';

export default function Sidebar({ isMobileMenuOpen, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    sessionStorage.setItem('logout_in_progress', '1');

    flushSync(() => logout());

    navigate(ROUTES.LOGIN, {
      replace: true,
      state: { fromLogout: true },
    });
  };

  const rawMenuItems = SIDEBAR_NAVIGATION[user?.role] ?? [];
  const menuItems = rawMenuItems.filter((item) => {
    if (!item.requiredPermission) return true;
    return Boolean(user?.permissions?.[item.requiredPermission]);
  });
  const isCustomer = user?.role === ROLES.CUSTOMER;

  return (
    <aside
      className={`${styles.sidebar} ${
        isMobileMenuOpen ? styles.mobileOpen : ''
      }`}
    >
      {isMobileMenuOpen && (
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Tutup menu"
        >
          <X size={24} />
        </button>
      )}
      
      <NavLink to={ROUTES.HOME} onClick={onClose} className={styles.brand}>
        <img src={logo} alt="PNJ PRIME" className={styles.logo} />
        <span className={styles.brandSubtitle}>Politeknik Negeri Jakarta</span>
      </NavLink>

      <nav className={styles.navigation}>
        {menuItems.map(({ label, path, Icon, end = true }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            onClick={onClose}
            className={({ isActive }) => {
              const isVerificationDetail =
                path === ROUTES.CATALOG_VERIFICATION_HISTORY &&
                location.pathname.startsWith(
                  '/pengajuan-katalog/verifikasi/'
                ) &&
                location.pathname !== ROUTES.CATALOG_VERIFICATION_HISTORY;

              return `${styles.menuItem} ${
                isActive || isVerificationDetail ? styles.active : ''
              }`;
            }}
          >
            <span className={styles.menuIcon}>
              <Icon size={18} />
            </span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {isCustomer && (
        <div className={styles.bottomActions}>
          <Button
            variant="yellowDarkText"
            onClick={() => {
              onClose?.();
              navigate(ROUTES.RUANGAN);
            }}
          >
            Cari Ruangan
          </Button>

          <Button
            variant="outlineYellowDarkText"
            onClick={() => {
              onClose?.();
              navigate(ROUTES.PRODUK_CATALOG);
            }}
          >
            Produk Unggulan
          </Button>
        </div>
      )}

      {!isCustomer && (
        <div className={styles.profileCard}>
          <div className={styles.profileInfo}>
            {user?.avatar ? (
              <img
                src={getMediaUrl({ url_file: user.avatar }) || user.avatar}
                alt="Profile"
                className={styles.avatarImg}
              />
            ) : (
              <div className={styles.avatarFallback}>
                <UserRound size={20} />
              </div>
            )}
            <div className={styles.userMeta}>
              <span className={styles.userName}>{user?.name ?? 'Urname'}</span>
              <span className={styles.userRole}>
                {ROLE_LABELS[user?.role] ?? 'Admin'}
              </span>
            </div>
          </div>

          <Button
            variant="yellowDarkText"
            className={styles.logoutBtn}
            onClick={handleLogout}
          >
            <LogOut size={16} />
            Logout
          </Button>
        </div>
      )}
    </aside>
  );
}
