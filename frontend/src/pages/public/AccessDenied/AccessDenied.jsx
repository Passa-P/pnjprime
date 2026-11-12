import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import Button from '@/components/ui/Button/Button';
import { ROUTES } from '@/constants/routes.constants';
import styles from './AccessDenied.module.css';

export default function AccessDenied({
  title = 'Akses Ditolak',
  message = 'Anda tidak memiliki izin yang cukup untuk mengakses halaman atau fitur ini.',
}) {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.bgCode}>403</div>

      <div className={styles.content}>
        <div className={styles.iconWrapper}>
          <ShieldAlert size={48} className={styles.icon} />
        </div>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{message}</p>
        <Button
          variant="blue"
          onClick={() => navigate(ROUTES.DASHBOARD)}
          className={styles.dashboardBtn}
        >
          Kembali ke Dashboard
        </Button>
      </div>
    </div>
  );
}

