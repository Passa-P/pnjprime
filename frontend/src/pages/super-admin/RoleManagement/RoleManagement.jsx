import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus, Trash2, Power, Save } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import useInView from '@/hooks/useInView';
import ActionModal from '@/components/ui/ActionModal/ActionModal';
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
  const [actionModal, setActionModal] = useState(null);
  const [isActionLoading, setIsActionLoading] = useState(false);

  const [roles, setRoles] = useState([]);
  const [modules, setModules] = useState([]);
  const [permissionsMatrix, setPermissionsMatrix] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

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
    const isActive = targetRole.status === 'active';
    const action = isActive ? 'menonaktifkan' : 'mengaktifkan';

    setActionModal({
      type: 'confirmation',
      variant: isActive ? 'danger' : 'success',
      icon: Power,
      title: `${isActive ? 'Nonaktifkan' : 'Aktifkan'} Role?`,
      message: `Apakah Anda yakin ingin ${action} role "${targetRole.roleName}"?`,
      confirmText: isActive ? 'Nonaktifkan' : 'Aktifkan',
      action: async () => {
        setRoles((prev) =>
          prev.map((role) =>
            role.id === targetRole.id
              ? {
                  ...role,
                  status: isActive ? 'inactive' : 'active',
                }
              : role
          )
        );

        setActionModal({
          type: 'feedback',
          variant: 'success',
          title: 'Status Role Berhasil Diperbarui',
          message: `Role "${targetRole.roleName}" berhasil ${isActive ? 'dinonaktifkan' : 'diaktifkan'}.`,
        });
      },
    });
  };

  const handleSavePermissions = (updatedMatrix) => {
    setError('');

    setActionModal({
      type: 'confirmation',
      variant: 'success',
      icon: Save,
      title: 'Simpan Perubahan Hak Akses?',
      message: 'Apakah Anda yakin ingin menyimpan perubahan konfigurasi hak akses?',
      confirmText: 'Simpan Perubahan',
      action: async () => {
        setIsSaving(true);
        setError('');

        try {
          await updatePermissionsMatrixApi(updatedMatrix);

          // Refresh permissions matrix dan jumlah permission di tabel
          await fetchData();

          // Perbarui profile user agar izin baru langsung aktif
          try {
            await fetchUserProfile();
          } catch {
            // ignore
          }

          // Tutup modal tanpa feedback atau navigasi
          setActionModal(null);
        } catch (err) {
          console.error(
            'Gagal menyimpan konfigurasi hak akses:',
            err.response?.data || err.message,
          );

          setActionModal(null);
          setError(
            err.response?.data?.message ||
              'Gagal menyimpan konfigurasi hak akses.',
          );
        } finally {
          setIsSaving(false);
        }
      },
    });
  };

  const handleDeleteRole = (targetRole) => {
    setActionModal({
      type: 'confirmation',
      variant: 'danger',
      icon: Trash2,
      title: 'Hapus Role?',
      message: `Apakah Anda yakin ingin menghapus role "${targetRole.roleName}"?`,
      confirmText: 'Hapus',
      action: async () => {
        await deleteRoleApi(targetRole.id);
        await fetchData();

        setActionModal({
          type: 'feedback',
          variant: 'success',
          title: 'Role Berhasil Dihapus',
          message: `Role "${targetRole.roleName}" berhasil dihapus.`,
        });
      },
    });
  };

  const handleModalConfirm = async () => {
    if (!actionModal?.action) return;

    setIsActionLoading(true);

    try {
      await actionModal.action();
    } catch (err) {
      setActionModal({
        type: 'feedback',
        variant: 'danger',
        title: 'Gagal Memproses',
        message:
          err.response?.data?.message ||
          'Terjadi kesalahan. Silakan coba lagi.',
      });
    } finally {
      setIsActionLoading(false);
    }
  };

  return (
    <>
      <div ref={ref} className={styles.pageWrapper}>
        {error && <Alert type="error">{error}</Alert>}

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

      <ActionModal
        open={!!actionModal}
        type={actionModal?.type}
        variant={actionModal?.variant}
        icon={actionModal?.icon}
        title={actionModal?.title}
        message={actionModal?.message}
        confirmText={actionModal?.confirmText}
        actions={actionModal?.actions}
        onConfirm={handleModalConfirm}
        onClose={() => {
          if (!isActionLoading) setActionModal(null);
        }}
        isLoading={isActionLoading}
      />
    </>
  );
}
