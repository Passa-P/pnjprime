import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search,
  ChevronDown,
  ChevronUp,
  Building2,
  PackageSearch,
  Bookmark,
  FlaskConical,
} from 'lucide-react';
import { FaUser } from 'react-icons/fa6';

import { ROUTES } from '@/constants/routes.constants';
import { ROLE_LABELS } from '@/features/auth/constants/roles.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import logoImage from '@/assets/images/logo.png';
import ProfilePopover from '../PortalHeader/ProfilePopover';
import styles from './Header.module.css';

const LAYANAN_ITEMS = [
  {
    id: 'ruangan',
    title: 'Peminjaman Ruangan',
    subtitle: 'Peminjaman fasilitas ruangan',
    icon: Building2,
    path: ROUTES.RUANGAN,
  },
  {
    id: 'produk',
    title: 'Produk Unggulan',
    subtitle: 'Katalog produk dan inovasi',
    icon: PackageSearch,
    path: ROUTES.PRODUK_CATALOG,
  },
  {
    id: 'jasa',
    title: 'Pelayanan Jasa',
    subtitle: 'Pendampingan layanan jasa',
    icon: Bookmark,
    path: ROUTES.JASA,
  },
  {
    id: 'produkPengujian',
    title: 'Produk Pengujian',
    subtitle: 'Layanan uji laboratorium ahli',
    icon: FlaskConical,
    path: ROUTES.PRODUK_BOOKING_CATALOG,
  },
];

export default function Header() {
  const location = useLocation();
  const [isLayananOpen, setIsLayananOpen] = useState(false);
  const [activePopover, setActivePopover] = useState(null);
  const { user, isAuthenticated } = useAuth();

  const togglePopover = (name) => {
    setActivePopover((current) => (current === name ? null : name));
  };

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
            className={`${styles.navLink} ${
              location.pathname === ROUTES.HOME ? styles.active : ''
            }`}
          >
            Beranda
          </Link>

          <Link
            to={ROUTES.ABOUT}
            className={`${styles.navLink} ${
              location.pathname === ROUTES.ABOUT ? styles.active : ''
            }`}
          >
            Tentang Kami
          </Link>

          <div
            className={styles.dropdownWrapper}
            onMouseEnter={() => setIsLayananOpen(true)}
            onMouseLeave={() => setIsLayananOpen(false)}
          >
            <button
              type="button"
              className={`${styles.dropdownTrigger} ${
                isLayananOpen ? styles.dropdownOpen : ''
              } ${
                location.pathname.startsWith(ROUTES.PRODUK_CATALOG) ||
                location.pathname.startsWith(ROUTES.RUANGAN) ||
                location.pathname.startsWith(ROUTES.JASA) ||
                location.pathname.startsWith(ROUTES.PRODUK_BOOKING_CATALOG)
                  ? styles.dropdownActive
                  : ''
              }`}
            >
              Layanan
              {isLayananOpen ? (
                <ChevronUp size={16} className={styles.chevronIcon} />
              ) : (
                <ChevronDown size={16} className={styles.chevronIcon} />
              )}
            </button>

            {/* Card Dropdown Menu */}
            {isLayananOpen && (
              <div className={styles.dropdownMenu}>
                {LAYANAN_ITEMS.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      className={styles.dropdownItem}
                    >
                      <div className={styles.iconContainer}>
                        <IconComponent size={20} />
                      </div>
                      <div className={styles.itemTextGroup}>
                        <span className={styles.itemTitle}>{item.title}</span>
                        <span className={styles.itemSubtitle}>
                          {item.subtitle}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            to={ROUTES.INFO}
            className={`${styles.navLink} ${
              location.pathname === ROUTES.INFO ? styles.active : ''
            }`}
          >
            Informasi
          </Link>

          <a
            href="https://lms-rtpu.pnj.ac.id/course"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.navLink}
          >
            Pelatihan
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
            type="search"
            placeholder="Pencarian"
            className={styles.searchInput}
          />
        </div>

        {/* Auth Section */}
        <div className={styles.authWrapper}>
          <Link
            to={ROUTES.SUPPORT}
            className={`${styles.navLink} ${
              location.pathname === ROUTES.SUPPORT ? styles.active : ''
            }`}
          >
            Bantuan & Support
          </Link>
          {isAuthenticated ? (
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
                  <FaUser size={24} />
                </span>

                <span className={styles.profileText}>
                  <strong>{user.name}</strong>
                  <small>{ROLE_LABELS[user.role] ?? 'User'}</small>
                </span>
              </button>

              {activePopover === 'profile' && (
                <ProfilePopover
                  variant="public"
                  onClose={() => setActivePopover(null)}
                />
              )}
            </div>
          ) : (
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
                className={`${styles.navLink} ${
                  location.pathname === ROUTES.LOGIN ? styles.active : ''
                }`}
              >
                Masuk
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
