import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, UserRound, ArrowRight, AlertCircle } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import useAuth from '@/features/auth/hooks/useAuth';

import Input from '@/components/ui/Input/Input';
import Checkbox from '@/components/ui/Checkbox/Checkbox';
import Button from '@/components/ui/Button/Button';

import styles from './LoginForm.module.css';

export default function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const wasLogout =
    location.state?.fromLogout === true ||
    sessionStorage.getItem('logout_in_progress') === '1';

  useEffect(() => {
    sessionStorage.removeItem('logout_in_progress');
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    const result = login(identifier, password);
    if (!result.success) {
      setError(result.message);
      return;
    }

    const from = location.state?.from;

    const isValidFrom =
      typeof from?.pathname === 'string' &&
      from.pathname.startsWith('/') &&
      !from.pathname.startsWith('//') &&
      from.pathname !== ROUTES.LOGIN;

    const redirectTo =
      wasLogout || !isValidFrom
        ? ROUTES.DASHBOARD
        : `${from.pathname}${from.search ?? ''}${from.hash ?? ''}`;

    navigate(redirectTo, { replace: true });
  };

  return (
    <div className={styles.container}>
      <h1>Masuk</h1>

      <form onSubmit={handleSubmit} className={styles.formContent}>
        <Input
          label="Email atau Username"
          placeholder="Masukkan email atau username"
          leftIcon={<Mail />}
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
          required
        />

        <Input
          label="Kata Sandi"
          type="password"
          placeholder="Masukkan kata sandi"
          leftIcon={<Lock />}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && (
          <div role="alert" className={styles.errorAlert}>
            <AlertCircle size={17} />
            <p>{error}</p>
          </div>
        )}

        <div className={styles.optionsRow}>
          <Checkbox id="remember" label="Ingat saya" />

          <a href="#" className={styles.forgotPassword}>
            Lupa kata sandi?
          </a>
        </div>

        <Button
          variant="yellow"
          type="submit"
          className={styles.actionBtn}
          icon="arrow"
        >
          Masuk
        </Button>

        <div className={styles.separator}>
          <span>Atau</span>
        </div>

        <Button
          variant="light-green"
          className={styles.actionBtnSso}
          onClick={() =>
            navigate(ROUTES.REGISTER_SSO, {
              state: location.state,
            })
          }
        >
          <div className={styles.ssoIcon}>
            <UserRound size={16} />
          </div>
          Masuk dengan SSO PNJ
        </Button>
      </form>

      <div className={styles.footerText}>
        <span>Belum memiliki akun? </span>
        <Link to={ROUTES.REGISTER} className={styles.registerLink}>
          Daftar sekarang <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
}
