import RadioCard from '@/components/ui/RadioCard/RadioCard';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import styles from './RoleAccessBaseForm.module.css';

const ACCESS_BASIS_OPTIONS = [
  {
    value: 'copy',
    title: 'Salin dari Role Lain',
    subtitle: 'Gunakan konfigurasi yang sudah ada sebagai template.',
  },
  {
    value: 'empty',
    title: 'Role Kosong',
    subtitle: 'Mulai dari awal tanpa permission apapun.',
  },
];

export default function RoleAccessBaseForm({
  formData,
  roleOptions = [],
  permissionsMap = {},
  onFormChange,
  variant = 'default',
}) {
  const isEdit = variant === 'edit';
  const roleDropdownOptions = roleOptions.map((role) => {
    const isSuper = role.roleName?.toLowerCase() === 'super admin';
    const permissionCount =
      isSuper
        ? 'Full Access'
        : `${(permissionsMap[role.id] || []).length} permission`;

    return {
      value: String(role.id),
      label: `${role.roleName} (${permissionCount})`,
    };
  });

  const selectedRoleId = formData.sourceRoleId;
  const selectedRole = roleOptions.find((r) => String(r.id) === String(selectedRoleId));
  const isSelectedSuper = selectedRole?.roleName?.toLowerCase() === 'super admin';
  const permissionCount =
    isSelectedSuper
      ? 'Semua'
      : (permissionsMap[selectedRoleId] || []).length;

  return (
    <div className={styles.card}>
      <div className={styles.headerGroup}>
        <h3 className={styles.title}>Pengaturan Hak Akses Awal</h3>
        <p className={styles.subtitle}>
          Pilih basis konfigurasi permission untuk role ini.
        </p>
      </div>

      <div className={styles.formGroup}>
        <RadioCard
          name="accessBasis"
          options={ACCESS_BASIS_OPTIONS}
          selectedValue={formData.accessBasis}
          variant={variant}
          onChange={(val) => onFormChange('accessBasis', val)}
        />

        {formData.accessBasis === 'copy' && (
          <div className={styles.copySection}>
            <label className={styles.label}>Pilih Sumber Role</label>
            <Dropdown
              value={formData.sourceRoleId}
              options={roleDropdownOptions}
              variant={variant}
              onChange={(val) => onFormChange('sourceRoleId', val)}
            />
            <span className={styles.copyNote}>
              * {permissionCount} permission akan disalin otomatis.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
