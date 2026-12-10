import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Power } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import useInView from '@/hooks/useInView';

import ActionModal from '@/components/ui/ActionModal/ActionModal';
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
const FETCH_PER_PAGE = 100;

const INITIAL_FILTERS = {
  search: '',
  role: 'all',
  status: 'all',
  createdDate: '',
};

const normalize = (value) =>
  String(value ?? '')
    .toLowerCase()
    .trim()
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ');

const getRoleName = (user) =>
  user.nama_role ??
  user.role?.nama_role ??
  user.role?.name ??
  (typeof user.role === 'string' ? user.role : '') ??
  '';

const isCreatedOnDate = (user, selectedDate) => {
  if (!selectedDate || !user.created_at) return !selectedDate;

  const date = new Date(user.created_at);

  if (Number.isNaN(date.getTime())) return false;

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}` === selectedDate;
};

export default function UserManagement() {
  const navigate = useNavigate();
  const { ref: sectionRef, isInView } = useInView();

  const { hasPermission } = usePermissions();

  const canCreate = hasPermission('USER_CREATE', 'tambah');
  const canEdit = hasPermission('USER_EDIT', 'ubah');
  const canDelete = hasPermission('USER_DELETE', 'hapus');
  
  const [actionModal, setActionModal] = useState(null);
  const [isActionLoading, setIsActionLoading] = useState(false);

  const [allUsers, setAllUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [roleOptions, setRoleOptions] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [tableAnimationKey, setTableAnimationKey] = useState(0);

  const tableRef = useRef(null);

  const filterDelay = 0.1;
  const tableDelay = filterDelay + 0.2;
  const paginationDelay = tableDelay + 0.4;

  // Fetch seluruh halaman pengguna
  const fetchAllUsers = async (showLoading = true) => {
    if (showLoading) setIsLoading(true);
    setError('');

    try {
      const firstResponse = await getUsersApi({
        page: 1,
        per_page: FETCH_PER_PAGE,
      });

      const firstPage = firstResponse.data;
      let users = firstPage.data || [];

      for (let page = 2; page <= (firstPage.last_page || 1); page++) {
        const response = await getUsersApi({
          page,
          per_page: FETCH_PER_PAGE,
        });

        users = users.concat(response.data.data || []);
      }

      setAllUsers(users);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memuat data pengguna.');
    } finally {
      if (showLoading) setIsLoading(false);
    }
  };

  // Fetch awal
  useEffect(() => {
    fetchAllUsers();

    getRolesApi()
      .then((res) => {
        setRoleOptions([
          { value: 'all', label: 'Semua Role' },
          ...(res.data || []).map((role) => ({
            value: role.nama_role,
            label: role.nama_role,
          })),
        ]);
      })
      .catch(() => {});
  }, []);

  // Filtering frontend
  const filteredUsers = allUsers.filter((user) => {
    const search = normalize(filters.search);
    const role = normalize(getRoleName(user));
    const status = normalize(user.status);

    const matchesSearch = [
      user.nama_user,
      user.email,
      user.id_user,
      getRoleName(user),
    ].some((value) => normalize(value).includes(search));

    const matchesRole =
      filters.role === 'all' || role === normalize(filters.role);

    const matchesStatus =
      filters.status === 'all' ||
      (normalize(filters.status) === 'active'
        ? ['aktif', 'active'].includes(status)
        : normalize(filters.status) === 'inactive'
          ? ['nonaktif', 'non aktif', 'inactive'].includes(status)
          : status === normalize(filters.status));

    const matchesDate = isCreatedOnDate(user, filters.createdDate);

    return (
      (!search || matchesSearch) && matchesRole && matchesStatus && matchesDate
    );
  });

  // Pagination frontend
  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Scroll ke table
  const scrollToTable = () => {
    requestAnimationFrame(() => {
      tableRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  // Filter handlers
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));

    setCurrentPage(1);

    // Search tidak memicu remount atau animasi ulang.
    // Filter lainnya memicu animasi ulang pada baris.
    if (key !== 'search') {
      setTableAnimationKey((prev) => prev + 1);
    }
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setCurrentPage(1);
    setTableAnimationKey((prev) => prev + 1);
  };

  // Pagination handler
  const handlePageChange = (page) => {
    setCurrentPage(page);
    setTableAnimationKey((prev) => prev + 1);
    scrollToTable();
  };

  // Hapus pengguna
  const handleDelete = (userId) => {
    setActionModal({
      type: 'confirmation',
      variant: 'danger',
      icon: Trash2,
      title: 'Hapus Pengguna?',
      message: 'Pengguna ini akan dihapus secara permanen dari sistem.',
      confirmText: 'Hapus',
      action: async () => {
        await deleteUserApi(userId);
        await fetchAllUsers(false);

        setActionModal({
          type: 'feedback',
          variant: 'success',
          title: 'Pengguna Berhasil Dihapus',
          message: 'Pengguna berhasil dihapus dari sistem.',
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

  // Ubah status pengguna
  const handleToggleStatus = (user) => {
    const status = normalize(user.status);
    const isActive = ['aktif', 'active'].includes(status);

    const action = isActive ? 'menonaktifkan' : 'mengaktifkan';

    setActionModal({
      type: 'confirmation',
      variant: isActive ? 'danger' : 'success',
      icon: Power,
      title: `${isActive ? 'Nonaktifkan' : 'Aktifkan'} Pengguna?`,
      message: `Apakah Anda yakin ingin ${action} pengguna "${user.nama_user}"?`,
      confirmText: isActive ? 'Nonaktifkan' : 'Aktifkan',
      action: async () => {
        const res = await toggleUserStatusApi(user.id_user);
        await fetchAllUsers(false);

        setActionModal({
          type: 'feedback',
          variant: 'success',
          title: 'Status Berhasil Diperbarui',
          message: res.message || 'Status pengguna berhasil diperbarui.',
        });
      },
    });
  };

  // Success message timeout
  useEffect(() => {
    if (!successMsg) return;

    const timer = setTimeout(() => setSuccessMsg(''), 4000);
    return () => clearTimeout(timer);
  }, [successMsg]);

  // Pastikan halaman tetap valid
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <>
      <div className={styles.pageWrapper}>
        {error && <Alert type="error">{error}</Alert>}
        {successMsg && <Alert type="success">{successMsg}</Alert>}

        <div ref={sectionRef} className={styles.mainCard}>
          {/* Filter Bar */}
          <div
            className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
            style={{ animationDelay: `${filterDelay}s` }}
          >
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
          </div>

          {/* Table */}
          <div
            ref={tableRef}
            className={`${styles.animationItem} ${styles.tableWrapper} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{ animationDelay: `${tableDelay}s` }}
          >
            <UserTable
              key={tableAnimationKey}
              users={paginatedUsers}
              isLoading={isLoading}
              canEdit={canEdit}
              canDelete={canDelete}
              onToggleStatus={handleToggleStatus}
              onDelete={handleDelete}
              isInView={isInView}
              animationDelay={tableAnimationKey > 0 ? 0 : tableDelay + 0.3}
            />
          </div>
        </div>

        {totalPages > 1 && (
          <div
            className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
            style={{ animationDelay: `${paginationDelay}s` }}
          >
            <Pagination
              className={styles.pagination}
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={ITEMS_PER_PAGE}
              onPageChange={handlePageChange}
            />
          </div>
        )}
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
