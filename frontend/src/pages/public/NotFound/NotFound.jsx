import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button/Button';
import { ROUTES } from '@/constants/routes.constants';
import styles from './NotFound.module.css';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.bgCode}>404</div>

      {/* Content Center */}
      <div className={styles.content}>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.description}>
          Halaman yang Anda cari tidak ditemukan atau telah dipindahkan.
        </p>
        <Button
          variant="green"
          icon="arrow"
          onClick={() => navigate(ROUTES.HOME)}
          className={styles.homeBtn}
        >
          Kembali ke Beranda
        </Button>
      </div>
    </div>
  );
}