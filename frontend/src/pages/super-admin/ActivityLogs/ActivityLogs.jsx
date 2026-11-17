import { useState, useEffect, useCallback } from 'react';
import UserFilterBar from '@/features/user/components/UserFilterBar/UserFilterBar';
import UserActivityLogTable from '@/features/user/components/UserActivityLogTable/UserActivityLogTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import Alert from '@/components/ui/Alert/Alert';
import { getActivityLogsApi } from '@/features/user/services/activityLogService';
import { ACTIVITY_TYPE_OPTIONS } from './activityLogData';
import styles from './ActivityLogs.module.css';

const initialFilters = {
  search: '',
  activity: 'all',
  startDate: '',
  endDate: '',
};

export default function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [activityOptions, setActivityOptions] = useState(ACTIVITY_TYPE_OPTIONS);
  const [filters, setFilters] = useState(initialFilters);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchLogs = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const params = {
        page: currentPage,
        per_page: 10,
        search: filters.search || undefined,
        activity: filters.activity !== 'all' ? filters.activity : undefined,
        startDate: filters.startDate || undefined,
        endDate: filters.endDate || undefined,
      };

      const res = await getActivityLogsApi(params);
      if (res?.data) {
        setLogs(res.data.logs || []);
        if (res.data.activity_options?.length > 0) {
          setActivityOptions(res.data.activity_options);
        }
        if (res.data.pagination) {
          setTotalPages(res.data.pagination.last_page || 1);
          setTotalItems(res.data.pagination.total || 0);
        }
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal memuat log aktivitas sistem.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, filters]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset ke halaman 1 saat filter berubah
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
    setCurrentPage(1);
  };

  return (
    <div className={styles.pageWrapper}>
      {error && <Alert type="error">{error}</Alert>}

      <div className={styles.mainCard}>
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

        {isLoading ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
            Memuat data log aktivitas...
          </div>
        ) : (
          <UserActivityLogTable
            logs={logs}
            onViewDetail={(log) => console.log('Detail Log:', log)}
          />
        )}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={10}
        onPageChange={(page) => setCurrentPage(page)}
        className={styles.pagination}
      />
    </div>
  );
}
