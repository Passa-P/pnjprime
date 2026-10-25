import StatCard from '@/components/ui/StatCard/StatCard';
import RoleDistributionChart from '@/features/dashboard/components/RoleDistributionChart/RoleDistributionChart';
import SuperAdminShortcut from '@/features/dashboard/components/SuperAdminShortcut/SuperAdminShortcut';
import RecentUsersTable from '@/features/dashboard/components/RecentUsersTable/RecentUsersTable';
import RecentActivityFeed from '@/features/dashboard/components/RecentActivityFeed/RecentActivityFeed';

import {
  SUPER_ADMIN_STATS,
  ROLE_DISTRIBUTION_DATA,
  SUPER_ADMIN_SHORTCUTS,
  RECENT_USERS,
  RECENT_ACTIVITIES,
} from './superAdminDashboardData';

import styles from './SuperAdminDashboard.module.css';

export default function SuperAdminDashboard() {
  return (
    <div className={styles.container}>
      {/* Stat Cards */}
      <div className={styles.statGrid}>
        {SUPER_ADMIN_STATS.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>

      {/* Donut Chart & Shortcuts */}
      <div className={styles.middleGrid}>
        <RoleDistributionChart data={ROLE_DISTRIBUTION_DATA} />
        <SuperAdminShortcut shortcuts={SUPER_ADMIN_SHORTCUTS} />
      </div>

      {/* Recent Users Table & Recent Activity Feed */}
      <div className={styles.bottomGrid}>
        <RecentUsersTable users={RECENT_USERS} />
        <RecentActivityFeed activities={RECENT_ACTIVITIES} />
      </div>
    </div>
  );
}
