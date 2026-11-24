import { useState } from 'react';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import Alert from '@/components/ui/Alert/Alert';

import useForm from '@/hooks/useForm';
import { validateRequired, validatePhone } from '@/utils/validators';

import styles from './ProfileInfoForm.module.css';

const validators = {
  username: (data) => validateRequired(data.username, 'Username'),
  phone: (data) => validatePhone(data.phone),
};

export default function ProfileInfoForm({ profileData }) {
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues = {
    fullName: profileData?.fullName || '',
    username: profileData?.username || '',
    email: profileData?.email || '',
    phone: profileData?.phone || '',
    nipNim: profileData?.nipNim || '',
  };

  const { formData, errors, handleChange, handleBlur, validate } = useForm(
    initialValues,
    validators
  );

  const handleNumericChange = (field, value) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    handleChange(field, numericValue);
  };

  const handleUsernameChange = (value) => {
    const sanitizedValue = value.replace(/[^a-zA-Z0-9._]/g, '');
    handleChange('username', sanitizedValue);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccessMessage('');

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      // TODO: Hubungkan dengan API update profil.

      console.log('Update Info Data:', formData);

      setSuccessMessage('Informasi profil berhasil diperbarui.');
    } catch (err) {
      setError('Gagal memperbarui informasi profil. Silakan coba kembali.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card variant="noBorder" className={styles.cardContainer}>
      <h2 className={styles.sectionTitle}>Informasi Dasar</h2>

      <form onSubmit={handleSubmit} className={styles.formGroup} noValidate>
        <div className={styles.fullWidth}>
          <Input
            label="Nama Lengkap"
            name="fullName"
            value={formData.fullName}
            disabled
            required
            hint="Nama Lengkap tidak dapat diubah"
          />
        </div>

        <div className={styles.gridTwoCols}>
          <Input
            label="Username"
            name="username"
            value={formData.username}
            onChange={(e) => handleUsernameChange(e.target.value)}
            onBlur={() => handleBlur('username')}
            error={errors.username}
            required
            disabled={isSubmitting}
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
            onChange={(e) => handleNumericChange('phone', e.target.value)}
            onBlur={() => handleBlur('phone')}
            error={errors.phone}
            required
            disabled={isSubmitting}
          />

          <Input
            label="NIP / NIM"
            name="nipNim"
            value={formData.nipNim}
            onChange={(e) => handleNumericChange('nipNim', e.target.value)}
            disabled={isSubmitting}
          />
        </div>

        {error && <Alert type="error">{error}</Alert>}
        {successMessage && <Alert type="success">{successMessage}</Alert>}

        <div className={styles.btnSubmitWrapper}>
          <Button
            type="submit"
            variant="blue"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            Simpan Perubahan
          </Button>
        </div>
      </form>
    </Card>
  );
}
