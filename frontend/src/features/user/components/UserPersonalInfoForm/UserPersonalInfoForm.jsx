import { SquarePen } from 'lucide-react';
import Input from '@/components/ui/Input/Input';
import styles from './UserPersonalInfoForm.module.css';

export default function UserPersonalInfoForm({
  formData,
  onFormChange,
  variant = 'default',
}) {
  const isEdit = variant === 'edit';

  const handlePhoneChange = (e) => {
    const onlyNums = e.target.value.replace(/[^0-9]/g, '');
    onFormChange('phone', onlyNums);
  };

  return (
    <div className={`${styles.card} ${isEdit ? styles.editVariant : ''}`}>
      <div className={styles.titleRow}>
        <h3 className={styles.sectionTitle}>Informasi Personal</h3>
        {isEdit && <SquarePen size={18} className={styles.editIcon} />}
      </div>

      <hr className={styles.divider} />

      <div className={styles.gridTwo}>
        <Input
          label="Nama Lengkap"
          required
          placeholder="Masukkan nama lengkap"
          value={formData.name}
          variant={variant}
          onChange={(e) => onFormChange('name', e.target.value)}
        />
        <Input
          label="ID Pengguna (Auto)"
          value={formData.userId || formData.id}
          disabled
        />
      </div>

      <div className={styles.gridTwo}>
        <Input
          label="Email"
          type="email"
          required
          placeholder="andini.putri@pnj.ac.id"
          value={formData.email}
          variant={variant}
          onChange={(e) => onFormChange('email', e.target.value)}
        />
        <Input
          label="Nomor Telepon"
          type="text"
          required
          placeholder="08213232423"
          value={formData.phone}
          variant={variant}
          onChange={handlePhoneChange}
        />
      </div>

      <div className={styles.fullRow}>
        <Input
          label="Identitas Tambahan (NIM/NIP)"
          placeholder="Masukkan NIM atau NIP"
          value={formData.identityNumber || formData.nipNim || ''}
          variant={variant}
          onChange={(e) => onFormChange('identityNumber', e.target.value)}
        />
      </div>
    </div>
  );
}
