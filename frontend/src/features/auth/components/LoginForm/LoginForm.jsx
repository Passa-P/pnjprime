import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import styles from './LoginForm.module.css';

export default function LoginForm() {
  return (
    <div className={styles.loginWrapper}>
      <h1 className={styles.title}>Masuk</h1>

      {/* Placeholder Form Input (Nanti diganti komponen atomik) */}
      <div className={styles.formContent}>
        <p>[ Area Form Input ]</p>
      </div>

      {/* Link Ke Halaman Register */}
      <div className={styles.footerText}>
        <span>Belum memiliki akun? </span>
        <Link to={ROUTES.REGISTER} className={styles.registerLink}>
          Daftar sekarang &rarr;
        </Link>
      </div>
    </div>
  );
}