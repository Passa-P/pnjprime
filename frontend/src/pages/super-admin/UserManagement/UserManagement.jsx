import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes.constants';
import Pagination from '@/components/ui/Pagination/Pagination';
import Alert from '@/components/ui/Alert/Alert';
import UserFilterBar from '@/features/user/components/UserFilterBar/UserFilterBar';
import UserTable from '@/features/user/components/UserTable/UserTable';
import {
  getUsersApi,
  deleteUserApi,
  toggleUserStatusApi,
  getRolesApi,
} from '@/features/user/services/userService';
import usePermissions from '@/features/auth/hooks/usePermissions';

import styles from './UserManagement.module.css';

const ITEMS_PER_PAGE = 10;

const INITIAL_FILTERS = {
  search: '',
  role: 'all',
  status: 'all',
  startDate: '',
  endDate: '',
};

export default function UserManagement() {
  const navigate = useNavigate();
  const { hasPermission } = usePermissions();

  const canCreate = hasPermission('USER_CREATE', 'tambah');
  const canEdit = hasPermission('USER_EDIT', 'ubah');
  const canDelete = hasPermission('USER_DELETE', 'hapus');

  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [roleOptions, setRoleOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Ambil master roles dari API
  useEffect(() => {
    getRolesApi()
      .then((res) => {
        const opts = [
          { value: 'all', label: 'Semua Role' },
          ...(res.data || []).map((r) => ({
            value: r.nama_role,
            label: r.nama_role,
          })),
        ];
        setRoleOptions(opts);
      })
      .catch(() => {});
  }, []);

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const params = {
        page: currentPage,
        per_page: ITEMS_PER_PAGE,
      };

      if (filters.search?.trim()) {
        params.search = filters.search.trim();
      }

      if (filters.role && filters.role !== 'all') {
        params.role = filters.role;
      }

      if (filters.status && filters.status !== 'all') {
        params.status =
          filters.status === 'active'
            ? 'aktif'
            : filters.status === 'inactive'
            ? 'nonaktif'
            : filters.status;
      }

      const res = await getUsersApi(params);
      const paginated = res.data;

      setUsers(paginated.data || []);
      setTotalPages(paginated.last_page || 1);
      setTotalItems(paginated.total || 0);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memuat data pengguna.');
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, filters]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    if (!successMsg) return;
    const timer = setTimeout(() => setSuccessMsg(''), 4000);
    return () => clearTimeout(timer);
  }, [successMsg]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setCurrentPage(1);
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus pengguna ini?')) return;
    try {
      await deleteUserApi(userId);
      setSuccessMsg('Pengguna berhasil dihapus dari sistem.');
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menghapus pengguna.');
    }
  };

  const handleToggleStatus = async (user) => {
    const isCurrentlyActive = String(user.status).toLowerCase() === 'aktif';
    const actionLabel = isCurrentlyActive ? 'menonaktifkan' : 'mengaktifkan';

    if (
      !window.confirm(
        `Apakah Anda yakin ingin ${actionLabel} pengguna "${user.nama_user}"?`
      )
    ) {
      return;
    }

    try {
      const res = await toggleUserStatusApi(user.id_user);
      setSuccessMsg(res.message || 'Status pengguna berhasil diperbarui.');
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal mengubah status pengguna.');
    }
  };

  return (
    <div className={styles.pageWrapper}>
      {error && <Alert type="error">{error}</Alert>}
      {successMsg && <Alert type="success">{successMsg}</Alert>}

      <div className={styles.mainCard}>
        <UserFilterBar
          title="Daftar Pengguna"
          totalUsers={totalItems}
          filters={filters}
          roleOptions={roleOptions.length > 0 ? roleOptions : undefined}
          showCreateButton={canCreate}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
          onCreateClick={() => navigate(ROUTES.USER_CREATE)}
        />

        <UserTable
          users={users}
          isLoading={isLoading}
          canEdit={canEdit}
          canDelete={canDelete}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDelete}
        />
      </div>

      {totalPages > 1 && (
        <Pagination
          className={styles.pagination}
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}
