import { useState } from 'react';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import Alert from '@/components/ui/Alert/Alert';

import apiClient from '@/lib/apiClient';
import useAuth from '@/features/auth/hooks/useAuth';
import useForm from '@/hooks/useForm';
import { validatePhone } from '@/utils/validators';

import styles from './ProfileInfoForm.module.css';

const validators = {
  phone: (data) => validatePhone(data.phone),
};

export default function ProfileInfoForm({ profileData }) {
  const { refreshUser } = useAuth();
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues = {
    fullName: profileData?.fullName || '',
    email: profileData?.email || '',
    phone: profileData?.phone || '',
    nipNim: profileData?.nipNim || '',
    jurusan: profileData?.jurusan || '',
  };

  const { formData, errors, handleChange, handleBlur, validate } = useForm(
    initialValues,
    validators
  );

  const handleNumericChange = (field, value) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    handleChange(field, numericValue);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccessMessage('');

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await apiClient.put('/auth/profil', {
        no_telp: formData.phone,
        nim_nip: formData.nipNim,
        jurusan: formData.jurusan,
      });

      setSuccessMessage('Informasi profil berhasil diperbarui.');
      refreshUser().catch(() => {});
    } catch (err) {
      setError(
        err.response?.data?.errors
          ? Object.values(err.response.data.errors).flat()[0]
          : err.response?.data?.message ||
              'Gagal memperbarui informasi profil. Silakan coba kembali.'
      );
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
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            disabled
            hint="Email tidak dapat diubah"
          />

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
        </div>

        <div className={styles.gridTwoCols}>
          <Input
            label="NIP / NIM"
            name="nipNim"
            value={formData.nipNim}
            onChange={(e) => handleNumericChange('nipNim', e.target.value)}
            disabled={isSubmitting}
          />

          <Input
            label="Jurusan"
            name="jurusan"
            value={formData.jurusan}
            onChange={(e) => handleChange('jurusan', e.target.value)}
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