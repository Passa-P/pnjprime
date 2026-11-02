import { useState } from 'react';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import styles from './ProfilePasswordForm.module.css';

export default function ProfilePasswordForm() {
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Update Password Data:', passwordData);
  };

  return (
    <Card variant="noBorder" className={styles.cardContainer}>
      <h2 className={styles.sectionTitle}>Ubah Password</h2>

      <form onSubmit={handleSubmit} className={styles.formGroup}>
        <Input
          label="Password Saat Ini"
          name="currentPassword"
          type="password"
          value={passwordData.currentPassword}
          onChange={handleChange}
          required
        />

        <Input
          label="Password Baru"
          name="newPassword"
          type="password"
          value={passwordData.newPassword}
          onChange={handleChange}
          required
          hint="Minimal 8 karakter"
        />

        <Input
          label="Konfirmasi Password Baru"
          name="confirmPassword"
          type="password"
          value={passwordData.confirmPassword}
          onChange={handleChange}
          required
        />

        <div className={styles.btnSubmitWrapper}>
          <Button type="submit" variant="red">
            Ubah Password
          </Button>
        </div>
      </form>
    </Card>
  );
}
