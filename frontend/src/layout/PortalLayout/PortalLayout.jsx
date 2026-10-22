import { Outlet } from 'react-router-dom';

import Sidebar from '@/components/layout/Sidebar/Sidebar';
import PortalHeader from '@/components/layout/PortalHeader/PortalHeader';
import styles from './PortalLayout.module.css';

export default function PortalLayout() {
  return (
    <div className={styles.layoutWrapper}>
      {/* Decorative Background */}
      <div className={styles.bgDecorContainer}>
        <div className={styles.topPattern} />
        <div className={styles.ellipseTop} />
        <div className={styles.ellipseBottom} />
      </div>

      <Sidebar />

      {/* Right Main Area */}
      <div className={styles.mainWrapper}>
        <div id="portal-scroll-container" className={styles.portalContainer}>
          <PortalHeader />
          <main className={styles.content}>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
