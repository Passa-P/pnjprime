import { useState } from 'react';

import Dropdown from '@/components/ui/Dropdown/Dropdown';
import FileUpload from '@/components/ui/FileUpload/FileUpload';
import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';

import apiClient from '@/lib/apiClient';
import useForm from '@/hooks/useForm';
import { validateRequired, validateFile } from '@/utils/validators';

import styles from './UploadDocumentForm.module.css';

const DOCUMENT_TYPES = [
  { label: 'Identity Document (KTP)', value: 'identity' },
  { label: 'NPWP Document', value: 'npwp' },
];

// Tipe dokumen di form -> nama field file di backend
const FILE_FIELD = {
  identity: 'file_ktp',
  npwp: 'file_npwp',
};

const MAX_FILE_SIZE = 2 * 1024 * 1024; // sama dengan batas backend (2 MB)

const initialValues = {
  docType: '',
  file: null,
};

const validators = {
  docType: (data) => validateRequired(data.docType, 'Tipe dokumen'),
  file: (data) => {
    if (!data.file) return 'File dokumen wajib diunggah.';

    return validateFile(data.file, {
      maxFileSize: MAX_FILE_SIZE,
      allowedFileTypes: ['image/jpeg', 'image/png', 'application/pdf'],
    });
  },
};

export default function UploadDocumentForm({ onUploaded }) {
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
      const body = new FormData();
      body.append('tipe_pemesan', 'individual');
      body.append(FILE_FIELD[formData.docType], formData.file);

      const res = await apiClient.post('/pemesan/dokumen', body, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      // Backend tetap membalas sukses walau kolom tujuan tidak ada di tabel
      if (res.data?.kolom_tidak_ada?.length) {
        setError('Dokumen gagal disimpan: kolom tujuan belum tersedia di database.');
        return;
      }

      setSuccessMessage('Dokumen berhasil diunggah.');
      reset();
      onUploaded?.();
    } catch (err) {
      setError(
        err.response?.data?.errors
          ? Object.values(err.response.data.errors).flat()[0]
          : err.response?.data?.message ||
              'Dokumen gagal diunggah. Silakan coba kembali.'
      );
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
          hint="Max 2MB, format: JPG, PNG, PDF"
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