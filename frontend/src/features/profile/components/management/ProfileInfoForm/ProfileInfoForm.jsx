import { useState } from 'react';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import styles from './ProfileInfoForm.module.css';

export default function ProfileInfoForm({ profileData }) {
  const [formData, setFormData] = useState({
    fullName: profileData?.fullName || '',
    username: profileData?.username || '',
    email: profileData?.email || '',
    phone: profileData?.phone || '',
    nipNim: profileData?.nipNim || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumericChange = (e) => {
    const { name, value } = e.target;
    const numericValue = value.replace(/[^0-9]/g, '');
    setFormData((prev) => ({ ...prev, [name]: numericValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Update Info Data:', formData);
  };

  return (
    <Card variant="noBorder" className={styles.cardContainer}>
      <h2 className={styles.sectionTitle}>Informasi Dasar</h2>

      <form onSubmit={handleSubmit} className={styles.formGroup}>
        <div className={styles.fullWidth}>
          <Input
            label="Nama Lengkap"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            disabled
            hint="Nama Lengkap tidak dapat diubah"
          />
        </div>

        <div className={styles.gridTwoCols}>
          <Input
            label="Username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            disabled
            hint="Email tidak dapat diubah"
          />
        </div>

        <div className={styles.gridTwoCols}>
          <Input
            label="Nomor Telepon"
            name="phone"
            value={formData.phone}
            onChange={handleNumericChange}
          />
          <Input
            label="NIP / NIM"
            name="nipNim"
            value={formData.nipNim}
            onChange={handleNumericChange}
          />
        </div>

        <div className={styles.btnSubmitWrapper}>
          <Button type="submit" variant="blue">
            Simpan Perubahan
          </Button>
        </div>
      </form>
    </Card>
  );
}