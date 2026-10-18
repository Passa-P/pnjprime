import { useState } from 'react';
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

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    const result = login(identifier, password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    const redirectTo = location.state?.from
      ? `${location.state.from.pathname}${location.state.from.search}${location.state.from.hash}`
      : ROUTES.HOME;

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
