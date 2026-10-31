import { useState } from 'react';
import { Plus } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import RoleTable from '@/features/role/components/RoleTable/RoleTable';
import AccessConfigTable from '@/features/role/components/AccessConfigTable/AccessConfigTable';
import usePagination from '@/hooks/usePagination';

import {
  MOCK_ROLES,
  ACCESS_MODULES,
  INITIAL_ROLE_PERMISSIONS,
} from './roleData';
import styles from './RoleManagement.module.css';

export default function RoleManagement() {
  const [roles, setRoles] = useState(MOCK_ROLES);

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(roles, 5);

  const handleToggleStatus = (targetRole) => {
    setRoles((prev) =>
      prev.map((role) =>
        role.id === targetRole.id
          ? {
              ...role,
              status: role.status === 'active' ? 'inactive' : 'active',
            }
          : role
      )
    );
  };

  const handleSavePermissions = (updatedMatrix) => {
    console.log('Saved Permissions Matrix:', updatedMatrix);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Card 1: Tabel Daftar Role */}
      <div className={styles.mainCard}>
        <div className={styles.headerRow}>
          <div className={styles.titleGroup}>
            <h2 className={styles.title}>Daftar Role</h2>
            <p className={styles.subtitle}>
              Kelola level akses dan otorisasi pengguna sistem.
            </p>
          </div>

          <Button variant="blue" className={styles.addBtn}>
            <Plus size={18} />
            Tambah Role
          </Button>
        </div>

        <RoleTable
          roles={paginatedData}
          onEdit={(role) => console.log('Edit role:', role)}
          onToggleStatus={handleToggleStatus}
          paginationProps={{
            currentPage,
            totalPages,
            totalItems,
            onPageChange,
          }}
        />
      </div>

      {/* Card 2: Tabel Konfigurasi Hak Akses */}
      <div className={styles.mainCard}>
        <AccessConfigTable
          roles={roles}
          modules={ACCESS_MODULES}
          initialPermissions={INITIAL_ROLE_PERMISSIONS}
          onSave={handleSavePermissions}
        />
      </div>
    </div>
  );
}