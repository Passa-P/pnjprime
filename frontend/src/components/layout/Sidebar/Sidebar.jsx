import { NavLink, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import {
  LayoutDashboard,
  History,
  CreditCard,
  Wallet,
  ArrowRight,
} from 'lucide-react';
import Button from '@/components/ui/Button/Button';
import styles from './Sidebar.module.css';
import logo from '@/assets/images/logo.png';

const MENU_ITEMS = [
  { label: 'Dashboard', path: ROUTES.DASHBOARD, Icon: LayoutDashboard },
  { label: 'Pesanan Saya', path: ROUTES.MY_ORDERS, Icon: History },
  { label: 'Pembayaran', path: ROUTES.PAYMENT, Icon: CreditCard },
  { label: 'Pengembalian Dana', path: '/pengembalian-dana', Icon: Wallet },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className={styles.sidebar}>
      <NavLink to="/dashboard" className={styles.brand}>
        <img src={logo} alt="PNJ PRIME" className={styles.logo} />
        <span className={styles.brandSubtitle}>Politeknik Negeri Jakarta</span>
      </NavLink>

      <nav className={styles.navigation}>
        {MENU_ITEMS.map(({ label, path, Icon }) => (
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

      <div className={styles.bottomActions}>
        <Button variant="yellowDarkText" onClick={() => navigate(ROUTES.ROOM)}>
          Cari Ruangan <ArrowRight size={18} />
        </Button>

        <Button
          variant="outlineYellowDarkText"
          onClick={() => navigate(ROUTES.PRODUCT_CATALOG)}
        >
          Produk Unggulan <ArrowRight size={18} />
        </Button>
      </div>
    </aside>
  );
}
