import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Switch from '@/components/ui/Switch/Switch';
import styles from './RoleInfoForm.module.css';

export default function RoleInfoForm({
  formData,
  onFormChange,
  variant = 'default',
}) {
  const isEdit = variant === 'edit';
  return (
    <div className={styles.card}>
      <div className={styles.headerGroup}>
        <h3 className={styles.title}>Informasi Role</h3>
        <p className={styles.subtitle}>
          Detail dasar identitas role dalam sistem.
        </p>
      </div>

      <div className={styles.formGroup}>
        <Input
          label="Nama Role"
          required
          placeholder="Contoh: Manager Operasional"
          value={formData.roleName}
          variant={variant}
          onChange={(e) =>
            onFormChange(
              'roleName',
              e.target.value.replace(/[^a-zA-Z0-9\s_.()&/-]/g, '')
            )
          }
        />

        <Input label="Kode Role (Auto)" value={formData.roleCode} disabled />

        <div>
          <Textarea
            label="Deskripsi Role"
            placeholder="Jelaskan cakupan akses role ini..."
            value={formData.description}
            variant={variant}
            onChange={(e) => onFormChange('description', e.target.value)}
          />
        </div>

        <div className={styles.switchWrapper}>
          <Switch
            label="Status Role (Aktif / Nonaktif)"
            checked={formData.isActive}
            variant={variant}
            onChange={(checked) => onFormChange('isActive', checked)}
          />
        </div>
      </div>
    </div>
  );
}
