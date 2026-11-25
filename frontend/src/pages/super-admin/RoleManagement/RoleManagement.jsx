import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import useInView from '@/hooks/useInView';
import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';
import RoleTable from '@/features/role/components/RoleTable/RoleTable';
import RoleTableSkeleton from '@/features/role/components/RoleTable/RoleTableSkeleton';
import AccessConfigTable from '@/features/role/components/AccessConfigTable/AccessConfigTable';
import AccessConfigTableSkeleton from '@/features/role/components/AccessConfigTable/AccessConfigTableSkeleton';
import usePagination from '@/hooks/usePagination';
import useAuth from '@/features/auth/hooks/useAuth';
import {
  getRolesPermissionsApi,
  updatePermissionsMatrixApi,
  deleteRoleApi,
} from '@/features/role/services/roleService';

import styles from './RoleManagement.module.css';

export default function RoleManagement() {
  const navigate = useNavigate();
  const location = useLocation();
  const accessConfigRef = useRef(null);
  const { ref, isInView } = useInView();
  const { fetchUserProfile } = useAuth();

  const [roles, setRoles] = useState([]);
  const [modules, setModules] = useState([]);
  const [permissionsMatrix, setPermissionsMatrix] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(roles, 5);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await getRolesPermissionsApi();
      const payload = res.data || {};

      setRoles(payload.roles || []);
      setModules(payload.modules || []);
      setPermissionsMatrix(payload.permissions || {});
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Gagal memuat konfigurasi role dan hak akses.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (!successMsg) return;
    const timer = setTimeout(() => setSuccessMsg(''), 4000);
    return () => clearTimeout(timer);
  }, [successMsg]);

  useEffect(() => {
    if (isLoading || !location.state?.scrollToAccess) return;

    requestAnimationFrame(() => {
      accessConfigRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });

    navigate(location.pathname, {
      replace: true,
      state: null,
    });
  }, [isLoading, location.state, location.pathname, navigate]);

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

  const handleSavePermissions = async (updatedMatrix) => {
    setIsSaving(true);
    setError('');
    try {
      const res = await updatePermissionsMatrixApi(updatedMatrix);
      setSuccessMsg(res.message || 'Konfigurasi hak akses berhasil disimpan.');

      // Refresh permissions matrix dan jumlah permission di tabel
      await fetchData();

      // Perbarui profile user yang sedang login agar izin baru langsung aktif
      try {
        await fetchUserProfile();
      } catch {
        // ignore
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal menyimpan konfigurasi hak akses.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteRole = async (targetRole) => {
    if (
      !window.confirm(
        `Apakah Anda yakin ingin menghapus role "${targetRole.roleName}"?`
      )
    ) {
      return;
    }

    try {
      await deleteRoleApi(targetRole.id);
      setSuccessMsg(`Role "${targetRole.roleName}" berhasil dihapus.`);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menghapus role.');
    }
  };

  return (
    <div ref={ref} className={styles.pageWrapper}>
      {error && <Alert type="error">{error}</Alert>}
      {successMsg && <Alert type="success">{successMsg}</Alert>}

      {/* Card 1: Tabel Daftar Role */}
      <div
        className={`${styles.mainCard} ${styles.animationItem} ${
          isInView ? 'slide-down' : ''
        }`}
        style={{ animationDelay: '0s' }}
      >
        <div className={styles.headerRow}>
          <div className={styles.titleGroup}>
            <h2 className={styles.title}>Daftar Role</h2>
            <p className={styles.subtitle}>
              Kelola level akses dan otorisasi pengguna sistem.
            </p>
          </div>

          <Button
            variant="blue"
            className={styles.addBtn}
            onClick={() => navigate(ROUTES.ROLE_CREATE)}
          >
            <Plus size={18} />
            Tambah Role
          </Button>
        </div>

        {isLoading ? (
          <RoleTableSkeleton />
        ) : (
          <RoleTable
            roles={paginatedData}
            onEdit={(role) =>
              navigate(ROUTES.ROLE_EDIT.replace(':id', role.id))
            }
            onToggleStatus={handleToggleStatus}
            onDelete={handleDeleteRole}
            paginationProps={{
              currentPage,
              totalPages,
              totalItems,
              onPageChange,
            }}
            isInView={isInView}
          />
        )}
      </div>

      {/* Card 2: Tabel Konfigurasi Hak Akses */}
      <div
        ref={accessConfigRef}
        className={`${styles.mainCard} ${styles.animationItem} ${
          isInView ? 'slide-down' : ''
        }`}
        style={{ animationDelay: '0.15s' }}
      >
        {isLoading ? (
          <AccessConfigTableSkeleton />
        ) : (
          <AccessConfigTable
            roles={roles}
            modules={modules}
            initialPermissions={permissionsMatrix}
            isSaving={isSaving}
            onSave={handleSavePermissions}
            isInView={isInView}
            animationDelay={0.8}
          />
        )}
      </div>
    </div>
  );
}
