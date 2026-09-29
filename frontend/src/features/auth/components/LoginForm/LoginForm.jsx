import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import styles from './LoginForm.module.css';

import Input from '@/components/ui/Input/Input';
import Checkbox from '@/components/ui/Checkbox/Checkbox';
import Button from '@/components/ui/Button/Button';

export default function LoginForm() {
  return (
    <div className={styles.loginWrapper}>
      <h1 className={styles.title}>Masuk</h1>

      <div className={styles.formContent}>
        <Input
          label="Email atau Username"
          placeholder="Masukkan email atau username"
        />

        <Input
          label="Kata Sandi"
          type="password"
          placeholder="Masukkan kata sandi"
        />

        <div className={styles.optionsRow}>
          <Checkbox
            id="remember"
            label="Ingat saya"
          />

          <a href="#" className={styles.forgotPassword}>
            Lupa kata sandi?
          </a>
        </div>

        <Button variant="yellow" type="submit">
          Masuk
        </Button>

        <div className={styles.separator}>
          <span>Atau</span>
        </div>

        <Button variant="light-green">
          Masuk dengan SSO PNJ
        </Button>
      </div>

      <div className={styles.footerText}>
        <span>Belum memiliki akun? </span>
        <Link
          to={ROUTES.REGISTER}
          className={styles.registerLink}
        >
          Daftar sekarang →
        </Link>
      </div>
    </div>
  );
}