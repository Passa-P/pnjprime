import { useEffect, useState } from 'react';
import { useLocation, Link, matchPath, useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, MessageCircleMore, Menu } from 'lucide-react';
import { FaUser } from 'react-icons/fa6';

import { ROUTES } from '@/constants/routes.constants';
import { ROLES } from '@/features/auth/constants/roles.constants';
import { ROLE_LABELS } from '@/features/auth/constants/roles.constants';
import {
  DASHBOARD_INFO,
  CATALOG_SUBMISSION_INFO,
  PAGE_INFO,
} from './portalHeader.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import { MOCK_CATALOG_SUBMISSIONS } from '@/pages/admin-p3m/CatalogSubmissionHistory/catalogSubmissionData';
import { MOCK_CATALOG_VERIFICATION } from '@/pages/pimpinan-rtpu/CatalogVerificationHistory/catalogVerificationData';

import NotificationPopover from './NotificationPopover';
import ProfilePopover from './ProfilePopover';
import styles from './PortalHeader.module.css';
import getMediaUrl from '@/utils/getMediaUrl';

export default function PortalHeader({ isMobileMenuOpen, onToggleMobileMenu }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [activePopover, setActivePopover] = useState(null);
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const scrollContainer = document.getElementById('portal-scroll-container');

    if (!scrollContainer) return;

    const handleScroll = () => {
      setIsScrolled(scrollContainer.scrollTop > 0);
    };

    handleScroll();

    scrollContainer.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const submissionDetailMatch = matchPath(
    {
      path: `${ROUTES.CATALOG_SUBMISSION_HISTORY}/:id`,
      end: true,
    },
    location.pathname
  );

  const submissionDetail = submissionDetailMatch
    ? MOCK_CATALOG_SUBMISSIONS.find(
        (item) => String(item.id) === submissionDetailMatch.params.id
      )
    : null;

  const verificationDetailMatch = matchPath(
    {
      path: ROUTES.CATALOG_VERIFICATION_DETAIL,
      end: true,
    },
    location.pathname
  );

  const isVerificationDetail =
    verificationDetailMatch && /^\d+$/.test(verificationDetailMatch.params.id);

  const verificationDetail = verificationDetailMatch
    ? MOCK_CATALOG_VERIFICATION.find(
        (item) => String(item.id) === verificationDetailMatch.params.id
      )
    : null;

  const page =
    location.pathname === ROUTES.DASHBOARD
      ? (DASHBOARD_INFO[user?.role] ?? {
          title: 'Dashboard',
          subtitle: 'Selamat datang di PNJ PRIME',
        })
      : location.pathname === ROUTES.CATALOG_SUBMISSION
        ? (CATALOG_SUBMISSION_INFO[user?.role] ?? {
            title: 'Pengajuan Katalog',
            subtitle: 'Ajukan katalog terbaru',
          })
        : submissionDetailMatch
          ? {
              title: submissionDetail?.noProduk ?? 'Detail Pengajuan',
              breadcrumb: [
                {
                  label: 'Riwayat Pengajuan',
                  path: ROUTES.CATALOG_SUBMISSION_HISTORY,
                },
                { label: 'Detail' },
              ],
            }
          : isVerificationDetail
            ? {
                title:
                  verificationDetail?.noProduk ?? 'Detail Verifikasi Katalog',
                breadcrumb: [
                  {
                    label: 'Pengajuan Katalog',
                    path: ROUTES.CATALOG_VERIFICATION_HISTORY,
                  },
                  { label: 'Detail' },
                ],
              }
            : PAGE_INFO.find((item) =>
                matchPath({ path: item.path, end: true }, location.pathname)
              ) ||
              PAGE_INFO.find((item) =>
                location.pathname.startsWith(`${item.path}/`)
              ) || {
                title: 'PNJ PRIME',
                subtitle: 'Layanan terpadu Politeknik Negeri Jakarta',
              };

  const isPimpinanRTPU = user?.role === ROLES.PIMPINAN_RTPU;

  const pageInfo =
    isPimpinanRTPU && location.pathname === ROUTES.MONITORING
      ? {
          ...page,
          title: 'Pemantauan Layanan Katalog',
          subtitle:
            'Pantau dan lihat semua layanan yang telah dipesan customer',
        }
      : page;

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <button
        type="button"
        className={styles.mobileMenuButton}
        onClick={onToggleMobileMenu}
        aria-label="Buka menu"
        aria-expanded={isMobileMenuOpen}
      >
        <Menu size={24} />
      </button>

      <div className={styles.pageInfo}>
        {pageInfo.breadcrumb && (
          <div className={styles.breadcrumb}>
            {pageInfo.breadcrumb.map((item, index) => (
              <span key={item.label}>
                {index > 0 && <span> / </span>}

                {item.path ? (
                  <Link to={item.path}>{item.label}</Link>
                ) : (
                  <span className={styles.breadcrumbActive}>{item.label}</span>
                )}
              </span>
            ))}
          </div>
        )}

        <div className={styles.titleWrapper}>
          {pageInfo.showBackButton && (
            <button
              type="button"
              className={styles.backButton}
              onClick={() => navigate(-1)}
              aria-label="Kembali"
            >
              <ArrowLeft size={22} />
            </button>
          )}

          <div className={styles.titleContent}>
            <h1>{pageInfo.title}</h1>

            {!pageInfo.breadcrumb && pageInfo.subtitle && (
              <p>{pageInfo.subtitle}</p>
            )}
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <div
          className={styles.popoverAnchor}
          onMouseEnter={() => setActivePopover('notifications')}
          onMouseLeave={() => setActivePopover(null)}
        >
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Notifikasi"
            aria-expanded={activePopover === 'notifications'}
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

        <div
          className={styles.popoverAnchor}
          onMouseEnter={() => setActivePopover('messages')}
          onMouseLeave={() => setActivePopover(null)}
        >
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Pesan"
            aria-expanded={activePopover === 'messages'}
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
            onClick={() =>
              setActivePopover((prev) =>
                prev === 'profile' ? null : 'profile'
              )
            }
          >
            <span className={styles.avatar}>
              {user?.avatar ? (
                <img
                  src={getMediaUrl({ url_file: user.avatar }) || user.avatar}
                  alt={user?.name ?? 'Foto profil'}
                  className={styles.avatarPhoto}
                />
              ) : (
                <FaUser size={28} />
              )}
            </span>

            <span className={styles.profileText}>
              <strong>{user?.name}</strong>
              <small>{ROLE_LABELS[user?.role] ?? 'User'}</small>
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
