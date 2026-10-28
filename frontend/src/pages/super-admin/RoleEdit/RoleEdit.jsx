import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FaSave } from 'react-icons/fa';

import Button from '@/components/ui/Button/Button';
import RoleInfoForm from '@/features/role/components/RoleInfoForm/RoleInfoForm';
import RoleAccessBaseForm from '@/features/role/components/RoleAccessBaseForm/RoleAccessBaseForm';
import RolePermissionSummaryCard from '@/features/role/components/RolePermissionSummaryCard/RolePermissionSummaryCard';

import { ROUTES } from '@/constants/routes.constants';
import {
  MOCK_ROLES,
  ACCESS_MODULES,
  INITIAL_ROLE_PERMISSIONS,
} from '../RoleManagement/roleData';

import styles from './RoleEdit.module.css';

export default function RoleEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const existingRole = MOCK_ROLES.find((role) => role.id === id);

  const [formData, setFormData] = useState(() => ({
    roleName: existingRole?.roleName || '',
    roleCode: existingRole?.roleCode || '',
    description: existingRole?.description || '',
    isActive: existingRole?.status === 'active',
    accessBasis: 'copy',
    sourceRoleId: id,
  }));

  if (!existingRole) {
    return <div>Role tidak ditemukan.</div>;
  }

  const handleFormChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  // Ringkasan Permission per Kategori
  const calculateSummary = () => {
    const isCopy = formData.accessBasis === 'copy';
    const activePermissions = isCopy
      ? INITIAL_ROLE_PERMISSIONS[formData.sourceRoleId] || []
      : [];

    return ACCESS_MODULES.map((module) => {
      const totalCount = module.features.length;
      const selectedCount = isCopy
        ? module.features.filter((f) => activePermissions.includes(f.id)).length
        : 0;

      return {
        category: module.category,
        totalCount,
        selectedCount,
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Update Role:', formData);
    navigate(ROUTES.ROLE_MANAGEMENT);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.container}>
      <div className={styles.topBar}>
        <div className={styles.actionGroup}>
          <Button
            type="button"
            variant="outlineYellowDarkText"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={16} />
            Batal
          </Button>

          <Button type="submit" variant="purple">
            <FaSave size={16} />
            Simpan Perubahan
          </Button>
        </div>
      </div>

      <div className={styles.twoColumnGrid}>
        <RoleInfoForm
          formData={formData}
          variant="edit"
          onFormChange={handleFormChange}
        />

        <RoleAccessBaseForm
          formData={formData}
          roleOptions={MOCK_ROLES}
          permissionsMap={INITIAL_ROLE_PERMISSIONS}
          variant="edit"
          onFormChange={handleFormChange}
        />
      </div>

      <RolePermissionSummaryCard
        summaryData={calculateSummary()}
        onConfigureAccess={() =>
          navigate(ROUTES.ROLE_MANAGEMENT, { state: { scrollToConfig: true } })
        }
      />
    </form>
  );
}
