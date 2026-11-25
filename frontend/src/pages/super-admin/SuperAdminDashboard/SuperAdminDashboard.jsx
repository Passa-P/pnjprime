import { useState, useEffect, useMemo, useCallback } from 'react';
import { Users, UserCheck, UserX, TrendingUp } from 'lucide-react';
import { FaShieldAlt } from 'react-icons/fa';
import { GoDotFill } from 'react-icons/go';

import useInView from '@/hooks/useInView';
import StatCard from '@/components/ui/StatCard/StatCard';
import Alert from '@/components/ui/Alert/Alert';
import RoleDistributionChart from '@/features/dashboard/components/RoleDistributionChart/RoleDistributionChart';
import SuperAdminShortcut from '@/features/dashboard/components/SuperAdminShortcut/SuperAdminShortcut';
import RecentUsersTable from '@/features/dashboard/components/RecentUsersTable/RecentUsersTable';
import RecentActivityFeed from '@/features/dashboard/components/RecentActivityFeed/RecentActivityFeed';
import { getSuperAdminDashboardApi } from '@/features/dashboard/services/dashboardService';

import { SUPER_ADMIN_SHORTCUTS } from './superAdminDashboardData';

import styles from './SuperAdminDashboard.module.css';

export default function SuperAdminDashboard() {
  const [dashboardData, setDashboardData] = useState({
    stats: {
      total_users: 0,
      new_users_month: 0,
      active_users: 0,
      inactive_users: 0,
      total_roles: 0,
    },
    role_distribution: [],
    recent_users: [],
    recent_activities: [],
  });

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const { ref: sectionRef, isInView } = useInView();

  const statsDelay = 0.1;
  const chartDelay = 0.25;
  const shortcutDelay = 0.7;
  const usersDelay = 1.1;
  const activityDelay = 1.16;

  const fetchDashboardData = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await getSuperAdminDashboardApi();
      if (res?.data) {
        setDashboardData(res.data);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal memuat ringkasan data dashboard.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Transform dynamic stats ke format StatCard
  const statCards = useMemo(() => {
    const s = dashboardData.stats || {};
    return [
      {
        id: 1,
        title: 'TOTAL PENGGUNA',
        count: String(s.total_users ?? 0),
        subtext: `+${s.new_users_month ?? 0} Pengguna baru bulan ini`,
        icon: Users,
        variant: 'primary',
        subtextLeftIcon: TrendingUp,
      },
      {
        id: 2,
        title: 'PENGGUNA AKTIF',
        count: String(s.active_users ?? 0),
        subtext: 'Akun aktif',
        icon: UserCheck,
        iconVariant: 'green',
        subtextLeftIcon: GoDotFill,
        subtextIconColor: '#00FF3B',
      },
      {
        id: 3,
        title: 'PENGGUNA NONAKTIF',
        count: String(s.inactive_users ?? 0),
        subtext:
          (s.inactive_users ?? 0) > 0
            ? 'Perlu peninjauan akun'
            : 'Tidak ada akun nonaktif',
        icon: UserX,
        iconVariant: 'red',
        subtextLeftIcon: GoDotFill,
        subtextIconColor: '#FF0000',
      },
      {
        id: 4,
        title: 'TOTAL ROLE',
        count: String(s.total_roles ?? 0),
        subtext: 'Hak akses terkonfigurasi',
        icon: FaShieldAlt,
        iconVariant: 'cyan',
      },
    ];
  }, [dashboardData.stats]);

  return (
    <div className={styles.container}>
      {error && <Alert type="error">{error}</Alert>}

      {/* Stat Cards */}
      <div className={styles.statGrid} ref={sectionRef}>
        {statCards.map((stat, index) => (
          <div
            key={stat.id}
            className={`${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{
              animationDelay: `${statsDelay + index * 0.15}s`,
            }}
          >
            <StatCard {...stat} animationDelay={statsDelay + index * 0.15} />
          </div>
        ))}
      </div>

      {/* Donut Chart & Shortcuts */}
      <div className={styles.middleGrid}>
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: `${chartDelay}s` }}
        >
          <RoleDistributionChart
            data={dashboardData.role_distribution}
            loading={isLoading}
          />
        </div>

        <SuperAdminShortcut
          shortcuts={SUPER_ADMIN_SHORTCUTS}
          isInView={isInView}
          animationDelay={shortcutDelay}
        />
      </div>

      {/* Recent Users Table & Recent Activity Feed */}
      <div className={styles.bottomGrid}>
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: `${usersDelay}s` }}
        >
          <RecentUsersTable
            users={dashboardData.recent_users}
            loading={isLoading}
            isInView={isInView}
            animationDelay={0}
          />
        </div>

        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: `${activityDelay}s` }}
        >
          <RecentActivityFeed
            activities={dashboardData.recent_activities}
            loading={isLoading}
            isInView={isInView}
            animationDelay={0}
          />
        </div>
      </div>
    </div>
  );
}
