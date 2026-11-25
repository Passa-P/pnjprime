import { useState, useEffect, useRef } from 'react';

import useInView from '@/hooks/useInView';

import UserFilterBar from '@/features/user/components/UserFilterBar/UserFilterBar';
import UserActivityLogTable from '@/features/user/components/UserActivityLogTable/UserActivityLogTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import Alert from '@/components/ui/Alert/Alert';

import { getActivityLogsApi } from '@/features/user/services/activityLogService';
import { ACTIVITY_TYPE_OPTIONS } from './activityLogData';

import styles from './ActivityLogs.module.css';

const ITEMS_PER_PAGE = 10;
const FETCH_PER_PAGE = 100;

const INITIAL_FILTERS = {
  search: '',
  activity: 'all',
  startDate: '',
  endDate: '',
};

const normalize = (value) =>
  String(value ?? '')
    .toLowerCase()
    .trim()
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ');

const getSearchableText = (value) => {
  if (value === null || value === undefined) return '';

  if (typeof value === 'object') {
    return Object.values(value).map(getSearchableText).join(' ');
  }

  return String(value);
};

const getActivityType = (log) =>
  log.activity_type ?? log.activity ?? log.action ?? log.type ?? log.aksi ?? '';

const getLogDate = (log) => {
  const value =
    log.created_at ?? log.timestamp ?? log.date ?? log.tanggal ?? '';

  if (!value) return '';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '';

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export default function ActivityLogs() {
  const { ref: sectionRef, isInView } = useInView();
  const [tableAnimationKey, setTableAnimationKey] = useState(0);

  const [allLogs, setAllLogs] = useState([]);
  const [activityOptions, setActivityOptions] = useState(ACTIVITY_TYPE_OPTIONS);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const tableRef = useRef(null);

  const filterDelay = 0.1;
  const tableDelay = filterDelay + 0.2;
  const paginationDelay = tableDelay + 0.4;

  // Fetch seluruh halaman log aktivitas.
  const fetchAllLogs = async () => {
    setIsLoading(true);
    setError('');

    try {
      const firstResponse = await getActivityLogsApi({
        page: 1,
        per_page: FETCH_PER_PAGE,
      });

      const firstPage = firstResponse.data || {};

      let logs = firstPage.logs || firstPage.data || [];

      const lastPage =
        firstPage.pagination?.last_page || firstPage.last_page || 1;

      if (firstPage.activity_options?.length > 0) {
        setActivityOptions(firstPage.activity_options);
      }

      for (let page = 2; page <= lastPage; page++) {
        const response = await getActivityLogsApi({
          page,
          per_page: FETCH_PER_PAGE,
        });

        const pageData = response.data || {};

        logs = logs.concat(pageData.logs || pageData.data || []);
      }

      setAllLogs(logs);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal memuat log aktivitas sistem.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllLogs();
  }, []);

  // Filtering frontend.
  const filteredLogs = allLogs.filter((log) => {
    const searchText = normalize(getSearchableText(log));

    const matchesSearch =
      !filters.search || searchText.includes(normalize(filters.search));

    const matchesActivity =
      filters.activity === 'all' ||
      normalize(getActivityType(log)) === normalize(filters.activity);

    const logDate = getLogDate(log);

    const matchesStartDate =
      !filters.startDate || (logDate && logDate >= filters.startDate);

    const matchesEndDate =
      !filters.endDate || (logDate && logDate <= filters.endDate);

    return (
      matchesSearch && matchesActivity && matchesStartDate && matchesEndDate
    );
  });

  // Pagination frontend.
  const totalItems = filteredLogs.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Scroll ke bagian atas tabel.
  const scrollToTable = () => {
    requestAnimationFrame(() => {
      tableRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  // Filter handlers.
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));

    setCurrentPage(1);

    // Search tidak memicu ulang animasi.
    if (key !== 'search') {
      setTableAnimationKey((prev) => prev + 1);
    }
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setCurrentPage(1);
    setTableAnimationKey((prev) => prev + 1);
  };

  // Pagination handler.
  const handlePageChange = (page) => {
    setCurrentPage(page);
    setTableAnimationKey((prev) => prev + 1);
    scrollToTable();
  };

  // Pastikan halaman tetap valid setelah filter berubah.
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <div className={styles.pageWrapper}>
      {error && <Alert type="error">{error}</Alert>}

      <div ref={sectionRef} className={styles.mainCard}>
        {/* Filter Bar */}
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: `${filterDelay}s` }}
        >
          <UserFilterBar
            title="Daftar Log Aktivitas"
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
            totalUsers={totalItems}
            showCreateButton={false}
            filterType="activityLog"
            activityOptions={activityOptions}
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
          <UserActivityLogTable
            key={tableAnimationKey}
            logs={paginatedLogs}
            isLoading={isLoading}
            isInView={isInView}
            animationDelay={0}
            onViewDetail={(log) => console.log('Detail Log:', log)}
          />
        </div>
      </div>

      {/* Pagination */}
      {!isLoading && totalPages > 1 && (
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
  );
}
