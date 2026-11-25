import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes.constants';
import styles from './SuperAdminShortcut.module.css';

const SHORTCUT_ROUTES = {
  'tambah-pengguna': ROUTES.USER_CREATE,
  'buat-role': ROUTES.ROLE_CREATE,
  'atur-akses': ROUTES.ROLE_MANAGEMENT,
  'log-aktivitas': ROUTES.ACTIVITY_LOG,
};

export default function SuperAdminShortcut({
  shortcuts = [],
  isInView = false,
  animationDelay = 0,
}) {
  const navigate = useNavigate();

  const diagonalOrder = [0, 1, 1, 2];

  return (
    <div className={styles.grid}>
      {shortcuts.map((item, index) => {
        const IconComponent = item.icon;

        return (
          <div
            key={item.id}
            className={`${styles.card} ${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{
              animationDelay: `${
                animationDelay + (diagonalOrder[index] ?? index) * 0.15
              }s`,
            }}
            onClick={() =>
              navigate(SHORTCUT_ROUTES[item.id], {
                state:
                  item.id === 'atur-akses' ? { scrollToAccess: true } : null,
              })
            }
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                navigate(SHORTCUT_ROUTES[item.id], {
                  state:
                    item.id === 'atur-akses' ? { scrollToAccess: true } : null,
                });
              }
            }}
          >
            <div
              className={styles.iconBox}
              style={{
                backgroundColor: item.iconBg,
                color: item.iconColor,
              }}
            >
              <IconComponent size={24} />
            </div>

            <div className={styles.textGroup}>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.description}>{item.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
