import { useState } from 'react';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import FileUpload from '@/components/ui/FileUpload/FileUpload';
import Button from '@/components/ui/Button/Button';
import styles from './UploadDocumentForm.module.css';

const DOCUMENT_TYPES = [
  { label: 'Identity Document (KTP/Pasport)', value: 'identity' },
  { label: 'NPWP Document', value: 'npwp' },
];

export default function UploadDocumentForm() {
  const [docType, setDocType] = useState('');
  const [file, setFile] = useState(null);

  const handleUpload = (e) => {
    e.preventDefault();
    console.log('Upload Document:', { docType, file });
  };

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Upload Dokumen</h3>

      <form onSubmit={handleUpload} className={styles.formGroup}>
        <Dropdown
          label="Tipe Dokumen"
          placeholder="Pilih Tipe Dokumen"
          options={DOCUMENT_TYPES}
          value={docType}
          onChange={setDocType}
        />

        <FileUpload
          label="File Dokumen"
          accept="image/*,.pdf"
          file={file}
          onChange={setFile}
          hint="Max 5MB, format: JPG, PNG, PDF"
        />

        <div className={styles.btnWrapper}>
          <Button type="submit" variant="blue">
            Upload Dokumen
          </Button>
        </div>
      </form>
    </div>
  );
}
