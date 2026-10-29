import { useMemo, useState } from 'react';
import styles from './ActivityLogs.module.css';

import UserFilterBar from '@/features/user/components/UserFilterBar/UserFilterBar';
import UserActivityLogTable from '@/features/user/components/UserActivityLogTable/UserActivityLogTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';

import { MOCK_ACTIVITY_LOGS } from './activityLogData';

const INITIAL_FILTERS = {
  search: '',
  activity: 'all',
  module: 'all',
  startDate: '',
};

export default function ActivityLogs() {
  const [logs] = useState(MOCK_ACTIVITY_LOGS);
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const filteredLogs = useMemo(() => {
    const keyword = filters.search.trim().toLowerCase();

    return logs.filter((log) => {
      const userName = String(
        log.userName ?? log.namaPengguna ?? log.name ?? ''
      ).toLowerCase();

      const userEmail = String(
        log.userEmail ?? log.emailPengguna ?? log.email ?? ''
      ).toLowerCase();

      const activity = String(
        log.activity ?? log.aktivitas ?? ''
      ).toLowerCase();

      const module = String(
        log.module ?? log.modul ?? ''
      ).toLowerCase();

      const logDate = String(
        log.startDate ?? log.date ?? log.tanggal ?? ''
      ).slice(0, 10);

      const matchesSearch =
        userName.includes(keyword) || userEmail.includes(keyword);

      const matchesActivity =
        filters.activity === 'all' ||
        activity === filters.activity.toLowerCase();

      const matchesModule =
        filters.module === 'all' ||
        module === filters.module.toLowerCase();

      const matchesStartDate =
        !filters.startDate || logDate >= filters.startDate;

      return (
        matchesSearch &&
        matchesActivity &&
        matchesModule &&
        matchesStartDate
      );
    });
  }, [logs, filters]);

  const {
    paginatedData,
    currentPage,
    totalPages,
    totalItems,
    setCurrentPage,
  } = usePagination(filteredLogs, 10);

  const handleFilterChange = (key, value) => {
    setFilters((previousFilters) => ({
      ...previousFilters,
      [key]: value,
    }));

    setCurrentPage(1);
  };

  const handleReset = () => {
    setFilters({ ...INITIAL_FILTERS });
    setCurrentPage(1);
  };

  const handleViewDetail = (log) => {
    console.log('Detail log aktivitas:', log);
  };

  return (
    <main className={styles.pageWrapper}>
      <section className={styles.mainCard}>
        <UserFilterBar
          title="Daftar Log Aktivitas"
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
          totalUsers={filteredLogs.length}
          showCreateButton={false}
          filterType="activityLog"
        />

        <UserActivityLogTable
          logs={paginatedData}
          onViewDetail={handleViewDetail}
        />
      </section>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={10}
        onPageChange={setCurrentPage}
      />
    </main>
  );
}