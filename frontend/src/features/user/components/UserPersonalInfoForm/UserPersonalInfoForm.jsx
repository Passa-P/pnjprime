import { SquarePen } from 'lucide-react';
import Input from '@/components/ui/Input/Input';
import styles from './UserPersonalInfoForm.module.css';

export default function UserPersonalInfoForm({
  formData,
  errors,
  onFormChange,
  variant = 'default',
  isEdit = false,
}) {
  const editMode = variant === 'edit' || isEdit;

  const handlePhoneChange = (e) => {
    const onlyNums = e.target.value.replace(/[^0-9]/g, '');
    onFormChange('no_telp', onlyNums);
  };

  return (
    <div className={`${styles.card} ${editMode ? styles.editVariant : ''}`}>
      <div className={styles.titleRow}>
        <h3 className={styles.sectionTitle}>Informasi Personal</h3>
        {editMode && <SquarePen size={18} className={styles.editIcon} />}
      </div>

      <hr className={styles.divider} />

      <div className={styles.gridTwo}>
        <Input
          label="Nama Lengkap"
          required
          placeholder="Masukkan nama lengkap"
          value={formData.nama_user}
          error={errors?.nama_user}
          variant={variant}
          onChange={(e) => onFormChange('nama_user', e.target.value)}
        />
        {editMode && (
          <Input
            label="ID Pengguna (Auto)"
            value={formData.id_user || '-'}
            disabled
          />
        )}
      </div>

      <div className={styles.gridTwo}>
        <Input
          label="Email"
          type="email"
          required
          placeholder="contoh@pnj.ac.id"
          value={formData.email}
          error={errors?.email}
          variant={variant}
          onChange={(e) => onFormChange('email', e.target.value)}
        />
        <Input
          label="Nomor Telepon"
          type="text"
          placeholder="08xx-xxxx-xxxx"
          value={formData.no_telp}
          error={errors?.no_telp}
          variant={variant}
          onChange={handlePhoneChange}
        />
      </div>

      <div className={styles.gridTwo}>
        <Input
          label="No. KTP"
          placeholder="Masukkan nomor KTP"
          value={formData.no_ktp}
          error={errors?.no_ktp}
          variant={variant}
          onChange={(e) => onFormChange('no_ktp', e.target.value)}
        />
        <Input
          label="No. NPWP"
          placeholder="Masukkan nomor NPWP"
          value={formData.no_npwp}
          error={errors?.no_npwp}
          variant={variant}
          onChange={(e) => onFormChange('no_npwp', e.target.value)}
        />
      </div>

      <div className={styles.fullRow}>
        <Input
          label="Alamat"
          placeholder="Masukkan alamat lengkap"
          value={formData.alamat}
          variant={variant}
          onChange={(e) => onFormChange('alamat', e.target.value)}
        />
      </div>
    </div>
  );
}
