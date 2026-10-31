import { useState } from 'react';
import UserFilterBar from '@/features/user/components/UserFilterBar/UserFilterBar';
import UserActivityLogTable from '@/features/user/components/UserActivityLogTable/UserActivityLogTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';

import { MOCK_ACTIVITY_LOGS } from './activityLogData';
import styles from './ActivityLogs.module.css';

const initialFilters = {
  search: '',
  activity: 'all',
  module: 'all',
  startDate: '',
};

export default function ActivityLogs() {
  const [logs] = useState(MOCK_ACTIVITY_LOGS);
  const [filters, setFilters] = useState(initialFilters);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  // Logic Filter Log
  const filteredLogs = logs.filter((item) => {
    const matchSearch =
      item.user.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.user.email.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.action.toLowerCase().includes(filters.search.toLowerCase());

    const matchActivity =
      filters.activity === 'all' || item.action === filters.activity;
    const matchModule =
      filters.module === 'all' || item.module === filters.module;

    return matchSearch && matchActivity && matchModule;
  });

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(filteredLogs, 10);

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.mainCard}>
        <UserFilterBar
          title="Daftar Log Aktivitas"
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
          totalUsers={filteredLogs.length}
          showCreateButton={false}
          filterType="activityLog"
        />

        <UserActivityLogTable
          logs={paginatedData}
          onViewDetail={(log) => console.log('Detail Log:', log)}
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