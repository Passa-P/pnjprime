import { useState } from 'react';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Alert from '@/components/ui/Alert/Alert';

import apiClient from '@/lib/apiClient';
import useAuth from '@/features/auth/hooks/useAuth';
import useForm from '@/hooks/useForm';
import { validateKtpNumber, validateNpwpNumber } from '@/utils/validators';

import styles from './ProfileExternalInfoForm.module.css';

export default function ProfileExternalInfoForm({ profileData }) {
  const { refreshUser } = useAuth();

  const initialValues = {
    identityNumber: profileData?.identityNumber || '',
    address: profileData?.address || '',
    npwpNumber: profileData?.npwpNumber || '',
  };

  // Kosong = belum punya, tidak divalidasi
  const validators = {
    identityNumber: (data) =>
      data.identityNumber ? validateKtpNumber(data.identityNumber) : '',

    npwpNumber: (data) =>
      data.npwpNumber ? validateNpwpNumber(data.npwpNumber) : '',
  };

  const { formData, errors, handleChange, handleBlur, validate } = useForm(
    initialValues,
    validators
  );

  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNumericChange = (field, value) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    handleChange(field, numericValue);
  };

  const handleAddressChange = (value) => {
    const sanitizedValue = value.replace(/[^a-zA-Z0-9\s.,/-]/g, '');

    handleChange('address', sanitizedValue);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccessMessage('');

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await apiClient.put('/auth/profil', {
        no_ktp: formData.identityNumber,
        alamat: formData.address,
        no_npwp: formData.npwpNumber,
      });

      setSuccessMessage('Informasi eksternal berhasil diperbarui.');
      refreshUser().catch(() => {});
    } catch (err) {
      setError(
        err.response?.data?.errors
          ? Object.values(err.response.data.errors).flat()[0]
          : err.response?.data?.message ||
              'Gagal memperbarui informasi eksternal. Silakan coba kembali.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card variant="noBorder" className={styles.cardContainer}>
      <h2 className={styles.sectionTitle}>Informasi Eksternal</h2>

      <form onSubmit={handleSubmit} className={styles.formGroup} noValidate>
        <div className={styles.fullWidth}>
          <Input
            label="Nomor KTP"
            name="identityNumber"
            value={formData.identityNumber}
            onChange={(e) =>
              handleNumericChange('identityNumber', e.target.value)
            }
            onBlur={() => handleBlur('identityNumber')}
            error={errors.identityNumber}
            disabled={isSubmitting}
          />
        </div>

        <div className={styles.fullWidth}>
          <Textarea
            label="Alamat Pribadi"
            name="address"
            value={formData.address}
            onChange={(e) => handleAddressChange(e.target.value)}
            disabled={isSubmitting}
          />
        </div>

        <div className={styles.fullWidth}>
          <Input
            label="Nomor NPWP"
            name="npwpNumber"
            value={formData.npwpNumber}
            onChange={(e) => handleNumericChange('npwpNumber', e.target.value)}
            onBlur={() => handleBlur('npwpNumber')}
            error={errors.npwpNumber}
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