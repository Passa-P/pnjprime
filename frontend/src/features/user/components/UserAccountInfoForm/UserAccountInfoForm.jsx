import { Info, SquarePen } from 'lucide-react';
import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Switch from '@/components/ui/Switch/Switch';
import Checkbox from '@/components/ui/Checkbox/Checkbox';
import { USER_ROLE_OPTIONS } from '@/pages/super-admin/UserManagement/userData';
import styles from './UserAccountInfoForm.module.css';

export default function UserAccountInfoForm({
  formData,
  errors,
  onFormChange,
  variant = 'default',
}) {
  const isEdit = variant === 'edit';
  const roleDropdownOptions = USER_ROLE_OPTIONS.filter(
    (item) => item.value !== 'all'
  );

  return (
    <div className={`${styles.card} ${isEdit ? styles.editVariant : ''}`}>
      <div className={styles.titleRow}>
        <h3 className={styles.sectionTitle}>Informasi Akun</h3>
        {isEdit && <SquarePen size={18} className={styles.editIcon} />}
      </div>

      <hr className={styles.divider} />

      <div className={styles.fullRow}>
        <Dropdown
          label="Role"
          required
          value={formData.role}
          options={roleDropdownOptions}
          variant={variant}
          hint="Menentukan role akan mengatur hak akses modul secara otomatis."
          hintIcon={Info}
          hintColor="#0F9D96"
          onChange={(val) => onFormChange('role', val)}
        />
      </div>

      <div className={styles.gridTwo}>
        <Input
          label="Password Awal"
          type="password"
          required
          placeholder="Password123"
          value={formData.password}
          variant={variant}
          onChange={(e) => onFormChange('password', e.target.value)}
        />
        <Input
          label="Konfirmasi Password"
          type="password"
          required
          placeholder="Password123"
          value={formData.confirmPassword}
          error={errors.confirmPassword}
          variant={variant}
          onChange={(e) => onFormChange('confirmPassword', e.target.value)}
        />
      </div>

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

        <div className={styles.checkboxGroup}>
          <Checkbox
            id="sendActivationEmail"
            label="Kirim instruksi aktivasi melalui email"
            checked={formData.sendActivationEmail}
            onChange={(e) =>
              onFormChange('sendActivationEmail', e.target.checked)
            }
          />
        </div>
      </div>
    </div>
  );
}
