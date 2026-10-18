import { NavLink, useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes.constants';
import { ROLES } from '@/features/auth/constants/roles.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import { SIDEBAR_NAVIGATION } from '@/features/navigation/constants/sidebarNavigation.constants';

import Button from '@/components/ui/Button/Button';
import styles from './Sidebar.module.css';
import logo from '@/assets/images/logo.png';

export default function Sidebar() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const menuItems = SIDEBAR_NAVIGATION[user?.role] ?? [];
  const isCustomer = user?.role === ROLES.CUSTOMER;

  return (
    <aside className={styles.sidebar}>
      <NavLink to={ROUTES.DASHBOARD} className={styles.brand}>
        <img src={logo} alt="PNJ PRIME" className={styles.logo} />
        <span className={styles.brandSubtitle}>Politeknik Negeri Jakarta</span>
      </NavLink>

      <nav className={styles.navigation}>
        {menuItems.map(({ label, path, Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `${styles.menuItem} ${isActive ? styles.active : ''}`
            }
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
            onClick={() => navigate(ROUTES.ROOM)}
          >
            Cari Ruangan
          </Button>

          <Button
            variant="outlineYellowDarkText"
            onClick={() => navigate(ROUTES.PRODUCT_CATALOG)}
          >
            Produk Unggulan
          </Button>
        </div>
      )}
    </aside>
  );
}
