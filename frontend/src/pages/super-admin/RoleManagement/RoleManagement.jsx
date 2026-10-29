import { useMemo, useState } from 'react';
import styles from './RoleManagement.module.css';

import RoleTable from '@/features/role/components/RoleTable/RoleTable';
import AccessConfigTable from '@/features/role/components/AccessConfigTable/AccessConfigTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';

import {
  MOCK_ROLES,
  ACCESS_MODULES,
  INITIAL_ROLE_PERMISSIONS,
} from './roleData';

export default function RoleManagement() {
  const [roles, setRoles] = useState(MOCK_ROLES);

  const {
    paginatedData,
    currentPage,
    totalPages,
    totalItems,
    setCurrentPage,
  } = usePagination(roles, 5);

  const paginationProps = {
    currentPage,
    totalPages,
    totalItems,
    itemsPerPage: 5,
    onPageChange: setCurrentPage,
  };

  const handleEdit = (role) => {
    console.log('Edit role:', role);
  };

  const handleToggleStatus = (selectedRole) => {
    setRoles((previousRoles) =>
      previousRoles.map((role) =>
        role.id === selectedRole.id
          ? { ...role, isActive: !role.isActive }
          : role
      )
    );
  };

  const handleSavePermissions = (permissions) => {
    console.log('Simpan konfigurasi permission:', permissions);
  };

  return (
    <main className={styles.pageWrapper}>
      <section className={styles.mainCard}>
        <div className={styles.cardHeader}>
          <div>
            <h2>Daftar Role</h2>
            <p>
              Kelola level akses dan otorisasi pengguna sistem.
            </p>
          </div>

          <button
            type="button"
            onClick={() => console.log('Tambah role')}
          >
            Tambah Role
          </button>
        </div>

        <RoleTable
          roles={paginatedData}
          onEdit={handleEdit}
          onToggleStatus={handleToggleStatus}
          paginationProps={paginationProps}
        />
      </section>

      <section className={styles.mainCard}>
        <AccessConfigTable
          roles={roles}
          modules={ACCESS_MODULES}
          initialPermissions={INITIAL_ROLE_PERMISSIONS}
          onSave={handleSavePermissions}
        />
      </section>
    </main>
  );
}