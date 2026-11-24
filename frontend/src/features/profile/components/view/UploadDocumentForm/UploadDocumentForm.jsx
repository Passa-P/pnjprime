import { useState } from 'react';

import Dropdown from '@/components/ui/Dropdown/Dropdown';
import FileUpload from '@/components/ui/FileUpload/FileUpload';
import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';

import useForm from '@/hooks/useForm';
import { validateRequired, validateFile } from '@/utils/validators';

import styles from './UploadDocumentForm.module.css';

const DOCUMENT_TYPES = [
  { label: 'Identity Document (KTP)', value: 'identity' },
  { label: 'NPWP Document', value: 'npwp' },
];

const initialValues = {
  docType: '',
  file: null,
};

const validators = {
  docType: (data) => validateRequired(data.docType, 'Tipe dokumen'),
  file: (data) => {
    if (!data.file) return 'File dokumen wajib diunggah.';

    return validateFile(data.file, {
      maxFileSize: 5 * 1024 * 1024,
      allowedFileTypes: ['image/jpeg', 'image/png', 'application/pdf'],
    });
  },
};

export default function UploadDocumentForm() {
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { formData, errors, handleChange, handleBlur, validate, reset } =
    useForm(initialValues, validators);

  const handleUpload = async (e) => {
    e.preventDefault();

    setError('');
    setSuccessMessage('');

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      // TODO: Hubungkan dengan API upload dokumen.

      console.log('Upload Document:', formData);

      setSuccessMessage('Dokumen berhasil diunggah.');
      reset();
    } catch (err) {
      setError('Dokumen gagal diunggah. Silakan coba kembali.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Upload Dokumen</h3>

      <form onSubmit={handleUpload} className={styles.formGroup} noValidate>
        <Dropdown
          label="Tipe Dokumen"
          placeholder="Pilih Tipe Dokumen"
          options={DOCUMENT_TYPES}
          value={formData.docType}
          onChange={(value) => handleChange('docType', value)}
          onBlur={() => handleBlur('docType')}
          error={errors.docType}
          disabled={isSubmitting}
        />

        <FileUpload
          label="File Dokumen"
          accept="image/*,.pdf"
          file={formData.file}
          onChange={(file) => handleChange('file', file)}
          hint="Max 5MB, format: JPG, PNG, PDF"
          error={errors.file}
          disabled={isSubmitting}
        />

        {error && <Alert type="error">{error}</Alert>}
        {successMessage && <Alert type="success">{successMessage}</Alert>}

        <div className={styles.btnWrapper}>
          <Button
            type="submit"
            variant="blue"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            Upload Dokumen
          </Button>
        </div>
      </form>
    </div>
  );
}
