import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FaSave } from "react-icons/fa";

import Button from '@/components/ui/Button/Button';
import RoleInfoForm from '@/features/role/components/RoleInfoForm/RoleInfoForm';
import RoleAccessBaseForm from '@/features/role/components/RoleAccessBaseForm/RoleAccessBaseForm';
import RolePermissionSummaryCard from '@/features/role/components/RolePermissionSummaryCard/RolePermissionSummaryCard';

import { generateRoleCode } from '@/utils/generators/generateCode';
import { ROUTES } from '@/constants/routes.constants';
import {
  MOCK_ROLES,
  ACCESS_MODULES,
  INITIAL_ROLE_PERMISSIONS,
} from '../RoleManagement/roleData';

import styles from './RoleCreate.module.css';

export default function RoleCreate() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    roleName: '',
    roleCode: '',
    description: '',
    isActive: true,
    accessBasis: 'copy', // 'copy' | 'empty'
    sourceRoleId: 'ROLE-003', // Default Admin RTPU
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      roleCode: generateRoleCode(),
    }));
  }, []);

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
    console.log('Simpan Role Baru:', formData);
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

          <Button type="submit" variant="blue">
            <FaSave size={16} />
            Simpan Role
          </Button>
        </div>
      </div>

      <div className={styles.twoColumnGrid}>
        <RoleInfoForm formData={formData} onFormChange={handleFormChange} />

        <RoleAccessBaseForm
          formData={formData}
          roleOptions={MOCK_ROLES}
          permissionsMap={INITIAL_ROLE_PERMISSIONS}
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
