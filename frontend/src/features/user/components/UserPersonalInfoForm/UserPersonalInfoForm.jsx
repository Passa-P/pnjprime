import { SquarePen } from 'lucide-react';
import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import styles from './UserPersonalInfoForm.module.css';

export default function UserPersonalInfoForm({
  formData,
  errors,
  onFormChange,
  onBlur,
  isInView = false,
  animationDelay = 0,
  variant = 'default',
  isEdit = false,
}) {
  const editMode = variant === 'edit' || isEdit;

  // Hanya huruf, spasi, titik, apostrof, dan tanda hubung.
  const handleNameChange = (e) => {
    const value = e.target.value.replace(/[^\p{L}\s.'-]/gu, '');
    onFormChange('nama_user', value);
  };

  // Angka saja.
  const handleNumericChange = (field, value) => {
    onFormChange(field, value.replace(/\D/g, ''));
  };

  // Huruf, angka, spasi, dan simbol alamat yang umum.
  const handleAddressChange = (e) => {
    const value = e.target.value.replace(/[^\p{L}0-9\s.,/()-]/gu, '');
    onFormChange('alamat', value);
  };

  const getAnimationProps = (index) => ({
    className: isInView ? `${styles.animationItem} slide-down` : '',
    style: isInView
      ? { animationDelay: `${animationDelay + index * 0.15}s` }
      : {},
  });

  return (
    <div className={`${styles.card} ${editMode ? styles.editVariant : ''}`}>
      <div className={styles.titleRow}>
        <h3 className={styles.sectionTitle}>Informasi Personal</h3>
        {editMode && <SquarePen size={18} className={styles.editIcon} />}
      </div>

      <hr className={styles.divider} />

      <div {...getAnimationProps(0)}>
        <div className={styles.gridTwo}>
          <Input
            label="Nama Lengkap"
            required
            placeholder="Masukkan nama lengkap"
            value={formData.nama_user}
            error={errors?.nama_user}
            variant={variant}
            onChange={handleNameChange}
          />

          {editMode && (
            <Input
              label="ID Pengguna (Auto)"
              value={formData.id_user || '-'}
              disabled
            />
          )}
        </div>
      </div>

      <div {...getAnimationProps(1)}>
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
            onChange={(e) => handleNumericChange('no_telp', e.target.value)}
          />
        </div>
      </div>

      <div {...getAnimationProps(2)}>
        <div className={styles.gridTwo}>
          <Input
            label="No. KTP"
            placeholder="Masukkan nomor KTP"
            value={formData.no_ktp}
            error={errors?.no_ktp}
            variant={variant}
            onChange={(e) => handleNumericChange('no_ktp', e.target.value)}
            onBlur={() => onBlur?.('no_ktp')}
          />

          <Input
            label="No. NPWP"
            placeholder="Masukkan nomor NPWP"
            value={formData.no_npwp}
            error={errors?.no_npwp}
            variant={variant}
            onChange={(e) => handleNumericChange('no_npwp', e.target.value)}
            onBlur={() => onBlur?.('no_npwp')}
          />
        </div>
      </div>

      <div {...getAnimationProps(3)}>
        <div className={styles.fullRow}>
          <Textarea
            label="Alamat"
            placeholder="Masukkan alamat lengkap"
            value={formData.alamat}
            variant={variant}
            onChange={handleAddressChange}
          />
        </div>
      </div>
    </div>
  );
}
