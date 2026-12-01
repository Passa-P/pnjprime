import { useState } from 'react';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import Alert from '@/components/ui/Alert/Alert';

import apiClient from '@/lib/apiClient';
import useForm from '@/hooks/useForm';
import {
  validateRequired,
  validatePassword,
  validatePasswordConfirmation,
} from '@/utils/validators';

import styles from './ProfilePasswordForm.module.css';

export default function ProfilePasswordForm() {
  const initialValues = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  };

  const validators = {
    currentPassword: (data) =>
      validateRequired(data.currentPassword, 'Password saat ini'),

    newPassword: (data) => validatePassword(data.newPassword),

    confirmPassword: (data) =>
      validatePasswordConfirmation(data.confirmPassword, data.newPassword),
  };

  const { formData, errors, handleChange, handleBlur, validate, reset } =
    useForm(initialValues, validators);

  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccessMessage('');

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await apiClient.put('/auth/password', {
        current_password: formData.currentPassword,
        password: formData.newPassword,
        password_confirmation: formData.confirmPassword,
      });

      setSuccessMessage('Password berhasil diperbarui.');
      reset();
    } catch (err) {
      setError(
        err.response?.data?.errors
          ? Object.values(err.response.data.errors).flat()[0]
          : err.response?.data?.message ||
              'Gagal memperbarui password. Silakan coba kembali.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card variant="noBorder" className={styles.cardContainer}>
      <h2 className={styles.sectionTitle}>Ubah Password</h2>

      <form onSubmit={handleSubmit} className={styles.formGroup} noValidate>
        <Input
          label="Password Saat Ini"
          name="currentPassword"
          type="password"
          value={formData.currentPassword}
          onChange={(e) => handleChange('currentPassword', e.target.value)}
          onBlur={() => handleBlur('currentPassword')}
          error={errors.currentPassword}
          required
          disabled={isSubmitting}
        />

        <Input
          label="Password Baru"
          name="newPassword"
          type="password"
          value={formData.newPassword}
          onChange={(e) => handleChange('newPassword', e.target.value)}
          onBlur={() => handleBlur('newPassword')}
          error={errors.newPassword}
          required
          disabled={isSubmitting}
          hint="Minimal 8 karakter, mengandung huruf besar, huruf kecil, dan angka."
        />

        <Input
          label="Konfirmasi Password Baru"
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={(e) => handleChange('confirmPassword', e.target.value)}
          onBlur={() => handleBlur('confirmPassword')}
          error={errors.confirmPassword}
          required
          disabled={isSubmitting}
        />

        {error && <Alert type="error">{error}</Alert>}
        {successMessage && <Alert type="success">{successMessage}</Alert>}

        <div className={styles.btnSubmitWrapper}>
          <Button
            type="submit"
            variant="red"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            Ubah Password
          </Button>
        </div>
      </form>
    </Card>
  );
}
