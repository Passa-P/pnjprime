import { Info, SquarePen } from 'lucide-react';
import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Switch from '@/components/ui/Switch/Switch';
import styles from './UserAccountInfoForm.module.css';

export default function UserAccountInfoForm({
  formData,
  errors,
  onFormChange,
  roleOptions = [],
  passwordSectionRef,
  isInView = false,
  animationDelay = 0,
  variant = 'default',
  isEdit = false,
}) {
  const editMode = variant === 'edit' || isEdit;

  const getAnimationProps = (index) => ({
    className: isInView ? `${styles.animationItem} slide-down` : '',
    style: isInView
      ? { animationDelay: `${animationDelay + index * 0.15}s` }
      : {},
  });

  return (
    <div className={`${styles.card} ${editMode ? styles.editVariant : ''}`}>
      <div className={styles.titleRow}>
        <h3 className={styles.sectionTitle}>Informasi Akun</h3>
        {editMode && <SquarePen size={18} className={styles.editIcon} />}
      </div>

      <hr className={styles.divider} />

      <div {...getAnimationProps(0)}>
        <div className={styles.fullRow}>
          <Dropdown
            label="Role"
            required
            value={formData.id_role}
            options={roleOptions}
            variant={variant}
            placeholder="Pilih Role"
            hint="Menentukan role akan mengatur hak akses modul secara otomatis."
            hintIcon={Info}
            hintColor="#0F9D96"
            error={errors?.id_role}
            onChange={(val) => onFormChange('id_role', val)}
          />
        </div>
      </div>

      <div
        ref={passwordSectionRef}
        className={styles.passwordScrollTarget}
        {...getAnimationProps(1)}
      >
        <div className={styles.gridTwo}>
          <Input
            label={editMode ? 'Password Baru (opsional)' : 'Password Awal'}
            type="password"
            required={!editMode}
            placeholder="Min. 8 karakter, huruf besar, kecil, dan angka"
            value={formData.password}
            error={errors?.password}
            variant={variant}
            onChange={(e) => onFormChange('password', e.target.value)}
          />

          <Input
            label="Konfirmasi Password"
            type="password"
            required={!editMode}
            placeholder="Ulangi password"
            value={formData.confirmPassword}
            error={errors?.confirmPassword}
            variant={variant}
            onChange={(e) => onFormChange('confirmPassword', e.target.value)}
          />
        </div>
      </div>

      <div {...getAnimationProps(2)}>
        <div className={styles.optionsSection}>
          <div className={styles.switchGroup}>
            <Switch
              label="Status Akun (Aktif / Nonaktif)"
              checked={formData.isActive}
              variant={variant}
              className={styles.switchWrapper}
              onChange={(checked) => onFormChange('isActive', checked)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
