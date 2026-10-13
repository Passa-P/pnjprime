import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserRound, ArrowLeft, LogOut } from 'lucide-react';
import { ROUTES } from '@/constants/routes.constants';
import styles from './ProfilePopover.module.css';

export default function ProfilePopover({ onClose }) {
  const popoverRef = useRef(null);
  const navigate = useNavigate();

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
    navigate(ROUTES.LOGIN);
  };

  return (
    <section ref={popoverRef} className={styles.popover}>
      <div className={styles.profileInfo}>
        <div className={styles.avatar}>
          <UserRound size={23} />
        </div>

        <div>
          <strong>Putrangr</strong>
          <p>putrangr@example.com</p>
          <span>External User</span>
        </div>
      </div>

      <div className={styles.menu}>
        <Link to="/" className={styles.menuItem} onClick={onClose}>
          <ArrowLeft size={17} />
          <span>Beranda</span>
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
