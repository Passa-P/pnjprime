import { useState } from 'react';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import styles from './ProfileExternalInfoForm.module.css';

export default function ProfileExternalInfoForm({ profileData }) {
  const [formData, setFormData] = useState({
    userType: profileData?.userType || 'Individual',
    identityNumber: profileData?.identityNumber || '224221123',
    address: profileData?.address || 'Jl.Keramat',
    npwpNumber: profileData?.npwpNumber || '224221123',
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
    console.log('Update Informasi Eksternal Data:', formData);
  };

  return (
    <Card variant="noBorder" className={styles.cardContainer}>
      <h2 className={styles.sectionTitle}>Informasi Eksternal</h2>

      <form onSubmit={handleSubmit} className={styles.formGroup}>
        <div className={styles.gridTwoCols}>
          <Input
            label="Tipe User"
            name="userType"
            value={formData.userType}
            disabled
            hint="Tidak dapat diubah"
          />
          <Input
            label="Nomor KTP / Pasport"
            name="identityNumber"
            value={formData.identityNumber}
            onChange={handleNumericChange}
          />
        </div>

        <div className={styles.fullWidth}>
          <Textarea
            label="Alamat Pribadi"
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
        </div>

        <div className={styles.fullWidth}>
          <Input
            label="Nomor NPWP"
            name="npwpNumber"
            value={formData.npwpNumber}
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
