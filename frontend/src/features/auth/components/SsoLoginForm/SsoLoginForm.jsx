import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import Button from '@/components/ui/Button/Button';
import ssoBgImage from '@/assets/images/sso-bg.jpeg';
import styles from './SsoLoginForm.module.css';

export default function SsoLoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    login();

    const redirectTo = location.state?.from
      ? `${location.state.from.pathname}${location.state.from.search}${location.state.from.hash}`
      : ROUTES.HOME;

    navigate(redirectTo, { replace: true });
  };

  return (
    <div
      className={`container ${styles.container}`}
      style={{ '--sso-bg-image': `url(${ssoBgImage})` }}
    >
      <div className={styles.overlay} />

      <Card variant="noBorder" className={styles.ssoCard}>
        <div className={styles.cardHeader}>
          <h1 className={`yellow ${styles.title}`}>SSO</h1>
          <p className={styles.subtitle}>Single Sign On</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            label="Email atau Username"
            placeholder="Masukkan email atau username"
            value={formData.identifier}
            onChange={(e) => handleChange('identifier', e.target.value)}
            leftIcon={<Mail size={18} />}
          />

          <Input
            label="Kata Sandi"
            type="password"
            placeholder="Masukkan kata sandi"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            leftIcon={<Lock size={18} />}
          />

          <Button
            type="submit"
            variant="yellow"
            icon="arrow"
            className={styles.submitBtn}
          >
            Masuk
          </Button>
        </form>
      </Card>
    </div>
  );
}
