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
  Menu,
  X,
} from 'lucide-react';
import { FaUser } from 'react-icons/fa6';

import { ROUTES } from '@/constants/routes.constants';
import { ROLE_LABELS } from '@/features/auth/constants/roles.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import SearchModal from './SearchModal';
import logoImage from '@/assets/images/logo.png';
import ProfilePopover from '../PortalHeader/ProfilePopover';
import styles from './Header.module.css';
import getMediaUrl from '@/utils/getMediaUrl';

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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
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
                        onClick={() => setIsLayananOpen(false)}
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

            {/* <Link
              to={ROUTES.INFO}
              className={`${styles.navLink} ${
                location.pathname === ROUTES.INFO ? styles.active : ''
              }`}
            >
              Informasi
            </Link> */}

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
            <button
              type="button"
              className={styles.searchWrapper}
              onClick={() => setIsSearchOpen(true)}
            >
              <Search
                className={styles.searchIcon}
                size={16}
                color="#62748E"
                strokeWidth={2}
              />
              <span className={styles.searchInput}>Pencarian</span>
            </button>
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
                    {user.avatar ? (
                      <img
                        src={getMediaUrl({ url_file: user.avatar }) || user.avatar}
                        alt={user.name ?? 'Foto profil'}
                        className={styles.avatarPhoto}
                      />
                    ) : (
                      <FaUser size={24} />
                    )}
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

      {/* Mobile Menu Button */}
      <button
        type="button"
        className={styles.mobileMenuButton}
        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        aria-label={isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
        aria-expanded={isMobileMenuOpen}
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <>
          <div className={styles.mobileOverlay} onClick={closeMobileMenu} />

          <aside className={styles.mobileSidebar}>
            <div className={styles.mobileSidebarHeader}>
              <img
                src={logoImage}
                alt="Logo"
                className={styles.mobileLogoImage}
              />
            </div>

            <button
              type="button"
              className={styles.mobileSearchWrapper}
              onClick={() => setIsSearchOpen(true)}
            >
              <Search size={17} />
              <span>Pencarian</span>
            </button>

            <nav className={styles.mobileNav}>
              <Link to={ROUTES.HOME} onClick={closeMobileMenu}>
                Beranda
              </Link>

              <Link to={ROUTES.ABOUT} onClick={closeMobileMenu}>
                Tentang Kami
              </Link>

              <div className={styles.mobileNavGroup}>
                <span>Layanan</span>

                {LAYANAN_ITEMS.map((item) => {
                  const IconComponent = item.icon;

                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      onClick={closeMobileMenu}
                    >
                      <IconComponent size={18} />
                      {item.title}
                    </Link>
                  );
                })}
              </div>

              {/* <Link to={ROUTES.INFO} onClick={closeMobileMenu}>
                Informasi
              </Link> */}

              <a
                href="https://lms-rtpu.pnj.ac.id/course"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
              >
                Pelatihan
              </a>

              <Link to={ROUTES.SUPPORT} onClick={closeMobileMenu}>
                Bantuan & Support
              </Link>
            </nav>

            <div className={styles.mobileAuth}>
              {isAuthenticated ? (
                <ProfilePopover variant="mobile" onClose={closeMobileMenu} />
              ) : (
                <div className={styles.mobileAuthLinks}>
                  <Link to={ROUTES.REGISTER} onClick={closeMobileMenu}>
                    Daftar
                  </Link>
                  <Link to={ROUTES.LOGIN} onClick={closeMobileMenu}>
                    Masuk
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </>
      )}

      <SearchModal open={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
