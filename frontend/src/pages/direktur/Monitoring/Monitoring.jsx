import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import usePagination from '@/hooks/usePagination';
import useAuth from '@/features/auth/hooks/useAuth';
import getOrderNavigation from '@/features/order/utils/orderNavigation';

import { ROLES } from '@/features/auth/constants/roles.constants';

import useInView from '@/hooks/useInView';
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
  const { ref: sectionRef, isInView } = useInView();
  const navigate = useNavigate();
  const [dateText, setDateText] = useState(formatTanggalHariIni);
  const [hasChangedPage, setHasChangedPage] = useState(false);

  // Cek tiap menit supaya tanggal berganti otomatis saat lewat tengah malam
  useEffect(() => {
    const timer = setInterval(() => {
      setDateText(formatTanggalHariIni());
    }, 60 * 1000);

    return () => clearInterval(timer);
  }, []);

  const isPimpinanRTPU = user?.role === ROLES.PIMPINAN_RTPU;

  const heroDelay = 0.1;
  const statsDelay = 0.3;
  const overviewDelay = 0.5;
  const chartsDelay = 0.7;

  const filterDelay = isPimpinanRTPU
    ? 0.1
    : 0.9;

  const tableDelay = filterDelay + 0.2;
  const paginationDelay = tableDelay + 0.4;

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
              monitoringChips={MONITORING_CHIPS}
              variant="monitoring"
            />
          </div>

          <div className={styles.statGrid}>
            {MONITORING_STATS.map((stat, index) => (
              <div
                key={stat.id}
                className={`${styles.animationItem} ${
                  isInView ? 'slide-down' : ''
                }`}
                style={{
                  animationDelay: `${statsDelay + index * 0.15}s`,
                }}
              >
                <StatCard {...stat} />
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
                  <p>Laporan Penghasilan Bulanan (Januari - Juni 2026)</p>
                </div>

                <div className={styles.dropdownWrapper}>
                  <Dropdown options={durationOptions} value="6months" />
                </div>
              </div>
            </div>

            <div className={styles.chartGrid}>
              {OVERVIEW_CHARTS.map((chart, index) => (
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
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: `${filterDelay}s` }}
        >
          <OrderFilterBar
            showSearch={true}
            showCreateButton={false}
            showDropdowns={true}
          />
        </div>

        <div
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: `${tableDelay}s` }}
        >
          <OrderTable
            data={paginatedData}
            onViewDetail={handleViewDetail}
            isInView={isInView}
            animationDelay={hasChangedPage ? 0 : tableDelay + 0.3}
          />
        </div>
      </div>

      <div
        className={`${styles.animationItem} ${
          isInView ? 'slide-down' : ''
        }`}
        style={{ animationDelay: `${paginationDelay}s` }}
      >
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={5}
          onPageChange={(page) => {
            setHasChangedPage(true);
            onPageChange(page);
          }}
          className={styles.paginationWrapper}
        />
      </div>
    </div>
  );
}