import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import usePagination from '@/hooks/usePagination';
import useAuth from '@/features/auth/hooks/useAuth';
import getOrderNavigation from '@/features/order/utils/orderNavigation';

import { ROLES } from '@/features/auth/constants/roles.constants';

import DashboardHero from '@/features/dashboard/components/DashboardHero/DashboardHero';
import StatCard from '@/components/ui/StatCard/StatCard';
import ChartCard from '@/components/ui/ChartCard/ChartCard';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import OrderTable from '@/components/table/OrderTable/OrderTable';
import Pagination from '@/components/ui/Pagination/Pagination';

import {
  MONITORING_STATS,
  OVERVIEW_CHARTS,
  MONITORING_TRANSACTIONS,
  MONITORING_CHIPS,
} from './monitoringData';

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
  const navigate = useNavigate();
  const [dateText, setDateText] = useState(formatTanggalHariIni);

  // Cek tiap menit supaya tanggal berganti otomatis saat lewat tengah malam
  useEffect(() => {
    const timer = setInterval(() => {
      setDateText(formatTanggalHariIni());
    }, 60 * 1000);

    return () => clearInterval(timer);
  }, []);

  const isPimpinanRTPU = user?.role === ROLES.PIMPINAN_RTPU;

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(MONITORING_TRANSACTIONS, 5);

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
          <DashboardHero
            userName={user?.name ?? 'Direktur PNJ'}
            dateText={dateText}
            monitoringChips={MONITORING_CHIPS}
            variant="monitoring"
          />

          <div className={styles.statGrid}>
            {MONITORING_STATS.map((stat) => (
              <StatCard key={stat.id} {...stat} />
            ))}
          </div>

          <div className={styles.overviewContainer}>
            <div className={styles.overviewHeader}>
              <div>
                <h2>Management Overview</h2>
                <p>Laporan Penghasilan Bulanan (Januari - Juni 2026)</p>
              </div>

              <div className={styles.dropdownWrapper}>
                <Dropdown options={durationOptions} value="6months" />
              </div>
            </div>

            <div className={styles.chartGrid}>
              {OVERVIEW_CHARTS.map((chart) => (
                <ChartCard
                  key={chart.id}
                  {...chart}
                  isRuangan={chart.id === 'ruangan-rent'}
                />
              ))}
            </div>
          </div>
        </>
      )}

      <div className={styles.tableCardContainer}>
        <OrderFilterBar
          showSearch={true}
          showCreateButton={false}
          showDropdowns={true}
        />

        <OrderTable data={paginatedData} onViewDetail={handleViewDetail} />
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={5}
        onPageChange={onPageChange}
        className={styles.paginationWrapper}
      />
    </div>
  );
}