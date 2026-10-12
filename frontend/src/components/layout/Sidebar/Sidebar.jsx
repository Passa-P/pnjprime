import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  History,
  CreditCard,
  Wallet,
  ArrowRight,
} from 'lucide-react';
import styles from './Sidebar.module.css';
import logo from '@/assets/images/logo.png';

const MENU_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', Icon: LayoutDashboard },
  { label: 'Pesanan Saya', path: '/pesanan-saya', Icon: History },
  { label: 'Pembayaran', path: '/pembayaran', Icon: CreditCard },
  { label: 'Pengembalian Dana', path: '/pengembalian-dana', Icon: Wallet },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className={styles.sidebar}>
      <NavLink to="/dashboard" className={styles.brand}>
        <img src={logo} alt="PNJ PRIME" className={styles.logo} />
        <span className={styles.brandSubtitle}>
          Politeknik Negeri Jakarta
        </span>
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
              <Icon size={20} />
            </span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.bottomActions}>
        <button
          type="button"
          className={styles.primaryAction}
          onClick={() => navigate('/ruangan')}
        >
          Cari Ruangan <ArrowRight size={18} />
        </button>

        <button
          type="button"
          className={styles.secondaryAction}
          onClick={() => navigate('/produk')}
        >
          Produk Unggulan <ArrowRight size={18} />
        </button>
      </div>
    </aside>
  );
}