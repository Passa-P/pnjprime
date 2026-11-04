import { useState } from 'react';

import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';

import useForm from '@/hooks/useForm';
import { validateRequired, validateEmail } from '@/utils/validators';

import styles from './ContactForm.module.css';

const initialValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const validators = {
  fullName: (data) => validateRequired(data.fullName, 'Nama lengkap'),
  email: (data) => validateEmail(data.email),
  subject: (data) => validateRequired(data.subject, 'Subjek'),
  message: (data) => validateRequired(data.message, 'Pesan'),
};

export default function ContactForm() {
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { formData, errors, handleChange, handleBlur, validate, reset } =
    useForm(initialValues, validators);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setSuccessMessage('');

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      // TODO: Hubungkan dengan API pengiriman pesan.

      setSuccessMessage(
        'Pesan berhasil dikirim. Tim kami akan segera menghubungi Anda.'
      );

      reset();
    } catch (err) {
      setError('Pesan gagal dikirim. Silakan coba kembali.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card variant="noBorder" className={styles.card}>
      <h1 className={styles.formTitle}>Kirim Pesan kepada Kami</h1>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <Input
          label="Nama Lengkap"
          placeholder="Nama Anda"
          name="fullName"
          value={formData.fullName}
          onChange={(e) => handleChange('fullName', e.target.value)}
          onBlur={() => handleBlur('fullName')}
          error={errors.fullName}
          disabled={isSubmitting}
          required
        />

        <Input
          label="Email"
          type="email"
          placeholder="email@contoh.com"
          name="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          error={errors.email}
          disabled={isSubmitting}
          required
        />

        <Input
          label="Subjek"
          placeholder="Subjek pesan Anda"
          name="subject"
          value={formData.subject}
          onChange={(e) => handleChange('subject', e.target.value)}
          onBlur={() => handleBlur('subject')}
          error={errors.subject}
          disabled={isSubmitting}
          required
        />

        <Textarea
          label="Pesan Anda"
          placeholder="Tuliskan pesan Anda di sini..."
          name="message"
          rows={5}
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          error={errors.message}
          disabled={isSubmitting}
          required
        />

        {error && <Alert type="error">{error}</Alert>}

        {successMessage && <Alert type="success">{successMessage}</Alert>}

        <div className={styles.buttonWrapper}>
          <Button
            variant="yellowDarkText"
            type="submit"
            icon="arrow"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            Kirim Pesan
          </Button>
        </div>
      </form>
    </Card>
  );
}
