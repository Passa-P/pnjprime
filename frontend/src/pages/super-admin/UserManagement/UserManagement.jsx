import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes.constants';
import UserFilterBar from '@/features/user/components/UserFilterBar/UserFilterBar';
import UserTable from '@/features/user/components/UserTable/UserTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';
import { MOCK_USERS } from './userData';
import styles from './UserManagement.module.css';

const initialFilters = {
  search: '',
  role: 'all',
  status: 'all',
  startDate: '',
};

export default function UserManagement() {
  const navigate = useNavigate();
  const [users, setUsers] = useState(MOCK_USERS);
  const [filters, setFilters] = useState(initialFilters);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  // Filter Logic
  const filteredUsers = users.filter((user) => {
    const matchSearch =
      user.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      user.email.toLowerCase().includes(filters.search.toLowerCase()) ||
      user.id.toLowerCase().includes(filters.search.toLowerCase());

    const matchRole = filters.role === 'all' || user.role === filters.role;
    const matchStatus =
      filters.status === 'all' || user.status === filters.status;

    return matchSearch && matchRole && matchStatus;
  });

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(filteredUsers, 10);

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.mainCard}>
        <UserFilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
          totalUsers={filteredUsers.length}
          onCreateClick={() => navigate(ROUTES.USER_CREATE)}
        />

        <UserTable
          users={paginatedData}
          onViewDetail={(u) => console.log('Detail:', u)}
          onEdit={(u) => console.log('Edit:', u)}
          onToggleStatus={(u) => console.log('Toggle Status:', u)}
          onResetPassword={(u) => console.log('Reset Password:', u)}
        />
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={10}
        onPageChange={onPageChange}
        className={styles.pagination}
      />
    </div>
  );
}
