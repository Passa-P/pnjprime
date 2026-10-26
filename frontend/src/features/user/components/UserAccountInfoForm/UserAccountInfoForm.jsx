import { Info } from 'lucide-react';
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
}) {
  const roleDropdownOptions = USER_ROLE_OPTIONS.filter(
    (item) => item.value !== 'all'
  );

  return (
    <div className={styles.card}>
      <h3 className={styles.sectionTitle}>Informasi Akun</h3>

      <hr className={styles.divider} />

      {/* Role Selector */}
      <div className={styles.fullRow}>
        <Dropdown
          label="Role"
          required
          value={formData.role}
          options={roleDropdownOptions}
          hint="Menentukan role akan mengatur hak akses modul secara otomatis."
          hintIcon={Info}
          hintColor="#0F9D96"
          onChange={(val) => onFormChange('role', val)}
        />
      </div>

      {/* Password & Confirm Password */}
      <div className={styles.gridTwo}>
        <Input
          label="Password Awal"
          type="password"
          required
          placeholder="Password123"
          value={formData.password}
          onChange={(e) => onFormChange('password', e.target.value)}
        />
        <Input
          label="Konfirmasi Password"
          type="password"
          required
          placeholder="Password123"
          value={formData.confirmPassword}
          error={errors.confirmPassword}
          onChange={(e) => onFormChange('confirmPassword', e.target.value)}
        />
      </div>

      {/* Status Akun Switch & Checkbox Email */}
      <div className={styles.optionsSection}>
        <div className={styles.switchGroup}>
          <Switch
            label="Status Akun (Aktif / Nonaktif)"
            checked={formData.isActive}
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
