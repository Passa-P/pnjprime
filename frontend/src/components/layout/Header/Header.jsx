import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import logoImage from '@/assets/images/logo.png';
import { Search } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo Section */}
        <div className={styles.logoWrapper}>
          <Link to={ROUTES.HOME} className={styles.logoLink}>
            <img src={logoImage} alt="Logo" className={styles.logoImage} />
          </Link>
        </div>

        {/* Navigation Section */}
        <nav className={styles.nav}>
          <Link
            to={ROUTES.HOME}
            className={`${styles.navLink} ${location.pathname === ROUTES.HOME ? styles.active : ''}`}
          >
            Beranda
          </Link>
          <a href="#" className={styles.navLink}>
            Tentang Kami
          </a>
          <a href="#" className={styles.navLink}>
            Layanan
          </a>
          <a href="#" className={styles.navLink}>
            Informasi
          </a>
          <a href="#" className={styles.navLink}>
            Panduan
          </a>
        </nav>

        {/* Search Bar */}
        <div className={styles.searchWrapper}>
          <Search
            className={styles.searchIcon}
            size={16}
            color="#62748E"
            strokeWidth={2}
          />
          <input
            type="text"
            placeholder="Pencarian"
            className={styles.searchInput}
          />
        </div>

        {/* Auth Section */}
        <div className={styles.authWrapper}>
          <a href="#" className={styles.helpLink}>
            Bantuan & Support
          </a>
          <div className={styles.authLinks}>
            <Link
              to={ROUTES.REGISTER}
              className={`${styles.navLink} ${
                location.pathname === ROUTES.REGISTER ||
                location.pathname === ROUTES.REGISTER_EXTERNAL
                  ? styles.active
                  : ''
              }`}
            >
              Daftar
            </Link>
            <span className={styles.divider}>|</span>
            <Link
              to={ROUTES.LOGIN}
              className={`${styles.navLink} ${location.pathname === ROUTES.LOGIN ? styles.active : ''}`}
            >
              Masuk
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
