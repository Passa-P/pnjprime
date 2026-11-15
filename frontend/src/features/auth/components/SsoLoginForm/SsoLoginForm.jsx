import { useState } from 'react';
import { Mail, Lock } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import Button from '@/components/ui/Button/Button';

import ssoBgImage from '@/assets/images/sso-bg.jpeg';
import styles from './SsoLoginForm.module.css';

export default function SsoLoginForm() {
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

  return (
    <div
      className={`container ${styles.container} ${styles.animateItem} slide-down`}
      style={{ '--sso-bg-image': `url(${ssoBgImage})` }}
    >
      <div className={styles.overlay} />

      <Card variant="noBorder" className={styles.ssoCard}>
        <div
          className={`${styles.cardHeader} ${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.3s' }}
        >
          <h1 className={`yellow ${styles.title}`}>SSO</h1>
          <p className={styles.subtitle}>Single Sign On</p>
        </div>

        <form className={styles.form}>
          <div
            className={`${styles.animateItem} slide-down`}
            style={{ animationDelay: '0.6s' }}
          >
            <Input
              label="Email atau Username"
              name="identifier"
              placeholder="Masukkan email atau username"
              value={formData.identifier}
              onChange={(e) => handleChange('identifier', e.target.value)}
              leftIcon={<Mail size={18} />}
              required
            />
          </div>

          <div
            className={`${styles.animateItem} slide-down`}
            style={{ animationDelay: '0.9s' }}
          >
            <Input
              label="Kata Sandi"
              name="password"
              type="password"
              placeholder="Masukkan kata sandi"
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              leftIcon={<Lock size={18} />}
              required
            />
          </div>

          <div
            className={`${styles.animateItem} slide-down`}
            style={{ animationDelay: '1.2s' }}
          >
            <Button
              type="submit"
              variant="yellow"
              icon="arrow"
              className={styles.submitBtn}
            >
              Masuk
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
