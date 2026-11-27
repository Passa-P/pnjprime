import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '@/features/auth/hooks/useAuth';
import getOrderNavigation from '@/features/order/utils/orderNavigation';

import { ROLES } from '@/features/auth/constants/roles.constants';

import usePagination from '@/hooks/usePagination';
import useInView from '@/hooks/useInView';
import DashboardHero from '@/features/dashboard/components/DashboardHero/DashboardHero';
import StatCard from '@/components/ui/StatCard/StatCard';
import ChartCard from '@/components/ui/ChartCard/ChartCard';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import OrderTable from '@/components/table/OrderTable/OrderTable';
import Pagination from '@/components/ui/Pagination/Pagination';

import { MONITORING_STATS, MONITORING_CHIPS } from './monitoringData';
import {
  getMonitoringTransactionsApi,
  getMonitoringSummaryApi,
} from './monitoringService';

import styles from './Monitoring.module.css';

const durationOptions = [
  { value: '6months', label: 'Last 6 Months' },
  { value: '1year', label: 'Last 1 Year' },
];

// Contoh hasil: "Senin, 16 November 2026"
const formatTanggalHariIni = () =>
  new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

export default function Monitoring() {
  const { user } = useAuth();
  const { ref: sectionRef, isInView } = useInView();
  const navigate = useNavigate();
  const [dateText, setDateText] = useState(formatTanggalHariIni);
  const [selectedDuration, setSelectedDuration] = useState('6months');
  const [hasChangedPage, setHasChangedPage] = useState(false);
  const [hasChangedFilter, setHasChangedFilter] = useState(false);
  const tableRef = useRef(null);

  const [filters, setFilters] = useState({
    search: '',
    orderStatus: 'all',
    paymentStatus: 'all',
    startDate: '',
    endDate: '',
  });

  // Cek tiap menit supaya tanggal berganti otomatis saat lewat tengah malam
  useEffect(() => {
    const timer = setInterval(() => {
      setDateText(formatTanggalHariIni());
    }, 60 * 1000);

    return () => clearInterval(timer);
  }, []);

  const isPimpinanRTPU = user?.role === ROLES.PIMPINAN_RTPU;
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    getMonitoringTransactionsApi()
      .then(setTransactions)
      .catch((err) =>
        console.error('Gagal ambil transaksi:', err.response?.data || err.message)
      )
      .finally(() => setLoading(false));
  }, []);

  // Statistik, chip, dan grafik hanya tampil untuk Direktur
  useEffect(() => {
    if (isPimpinanRTPU) return;

    getMonitoringSummaryApi(selectedDuration)
      .then(setSummary)
      .catch((err) =>
        console.error('Gagal ambil ringkasan:', err.response?.data || err.message)
      );
  }, [selectedDuration, isPimpinanRTPU]);

  // Ikon dan warna tetap dari monitoringData; angka dan label dari API
  const stats = MONITORING_STATS.map((s) => {
    const api = summary?.stats?.find((x) => x.id === s.id);
    return { ...s, count: api?.count ?? '-', subtext: api?.subtext ?? s.subtext };
  });

  const chips = (summary?.chips ?? []).map((c) => ({
    ...MONITORING_CHIPS.find((m) => m.id === c.id),
    ...c,
  }));

  const charts = summary?.charts ?? [];

  const heroDelay = 0.1;
  const statsDelay = 0.3;
  const overviewDelay = 0.5;
  const chartsDelay = 0.7;

  const filterDelay = isPimpinanRTPU ? 0.1 : 0.9;

  const tableDelay = filterDelay + 0.2;
  const paginationDelay = tableDelay + 0.4;

  // --- Filtering ---
  let filteredTransactions = transactions;

  if (filters.search && filters.search.trim() !== '') {
    const q = filters.search.toLowerCase();

    filteredTransactions = filteredTransactions.filter(
      (item) =>
        String(item.title ?? '')
          .toLowerCase()
          .includes(q) ||
        String(item.bookingNo ?? '')
          .toLowerCase()
          .includes(q)
    );
  }

  if (filters.orderStatus && filters.orderStatus !== 'all') {
    filteredTransactions = filteredTransactions.filter(
      (item) => item.orderStatus === filters.orderStatus
    );
  }

  if (filters.paymentStatus && filters.paymentStatus !== 'all') {
    filteredTransactions = filteredTransactions.filter(
      (item) => item.paymentStatus === filters.paymentStatus
    );
  }

  if (filters.startDate) {
    const start = new Date(filters.startDate).setHours(0, 0, 0, 0);

    filteredTransactions = filteredTransactions.filter(
      (item) => new Date(item.created_at).setHours(0, 0, 0, 0) >= start
    );
  }

  if (filters.endDate) {
    const end = new Date(filters.endDate).setHours(23, 59, 59, 999);

    filteredTransactions = filteredTransactions.filter(
      (item) => new Date(item.created_at).getTime() <= end
    );
  }

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(filteredTransactions, 10);

  const scrollToTable = () => {
    requestAnimationFrame(() => {
      tableRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    onPageChange(1);
    setHasChangedFilter(true);
    scrollToTable();
  };

  const handleViewDetail = (row) => {
    const destination = getOrderNavigation(row);
    if (!destination) return;

    navigate(destination.pathname, {
      state: {
        ...destination.state,
        isDirektur: true,
      },
    });
  };

  return (
    <div className={styles.container}>
      {!isPimpinanRTPU && (
        <>
          <div
            ref={sectionRef}
            className={`${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{ animationDelay: `${heroDelay}s` }}
          >
            <DashboardHero
              userName={user?.name ?? 'Direktur PNJ'}
              dateText={dateText}
              monitoringChips={chips}
              variant="monitoring"
            />
          </div>

          <div className={styles.statGrid}>
            {stats.map((stat, index) => (
              <div
                key={stat.id}
                className={`${styles.animationItem} ${
                  isInView ? 'slide-down' : ''
                }`}
                style={{
                  animationDelay: `${statsDelay + index * 0.15}s`,
                }}
              >
                <StatCard
                  {...stat}
                  animationDelay={statsDelay + index * 0.15}
                />
              </div>
            ))}
          </div>

          <div className={styles.overviewContainer}>
            <div
              className={`${styles.animationItem} ${
                isInView ? 'slide-down' : ''
              }`}
              style={{ animationDelay: `${overviewDelay}s` }}
            >
              <div className={styles.overviewHeader}>
                <div>
                  <h2>Management Overview</h2>
                  <p>Laporan Penghasilan Bulanan{summary?.periode ? ` (${summary.periode})` : ''}</p>
                </div>

                <div className={styles.dropdownWrapper}>
                  <Dropdown
                    options={durationOptions}
                    value={selectedDuration}
                    onChange={setSelectedDuration}
                  />
                </div>
              </div>
            </div>

            <div className={styles.chartGrid}>
              {charts.map((chart, index) => (
                <div
                  key={chart.id}
                  className={`${styles.animationItem} ${
                    isInView ? 'slide-down' : ''
                  }`}
                  style={{
                    animationDelay: `${chartsDelay + index * 0.15}s`,
                  }}
                >
                  <ChartCard
                    {...chart}
                    isRuangan={chart.id === 'ruangan-rent'}
                    animationDelay={chartsDelay + index * 0.15}
                  />
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      <div
        ref={isPimpinanRTPU ? sectionRef : undefined}
        className={styles.tableCardContainer}
      >
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: `${filterDelay}s` }}
        >
          <OrderFilterBar
            showSearch={true}
            showCreateButton={false}
            showDropdowns={true}
            onFilterChange={handleFilterChange}
          />
        </div>

        <div
          ref={tableRef}
          className={`${styles.animationItem} ${styles.tableWrapper} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: `${tableDelay}s` }}
        >
          {paginatedData.length > 0 ? (
            <OrderTable
              data={paginatedData}
              onViewDetail={handleViewDetail}
              isInView={isInView}
              animationDelay={
                hasChangedPage || hasChangedFilter ? 0 : tableDelay + 0.3
              }
            />
          ) : (
            <p style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
              {loading
                ? 'Memuat data...'
                : transactions.length === 0
                  ? 'Belum ada transaksi.'
                  : 'Tidak ada transaksi yang cocok dengan filter.'}
            </p>
          )}
        </div>
      </div>

      {totalPages > 1 && (
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: `${paginationDelay}s` }}
        >
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={10}
            onPageChange={(page) => {
              setHasChangedPage(true);
              onPageChange(page);
              scrollToTable();
            }}
            className={styles.paginationWrapper}
          />
        </div>
      )}
    </div>
  );
}
