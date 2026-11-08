import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import Sidebar from '@/components/layout/Sidebar/Sidebar';
import PortalHeader from '@/components/layout/PortalHeader/PortalHeader';
import styles from './PortalLayout.module.css';

export default function PortalLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className={styles.layoutWrapper}>
      <div className={styles.bgDecorContainer}>
        <div className={styles.topPattern} />
        <div className={styles.ellipseTop} />
        <div className={styles.ellipseBottom} />
      </div>

      <Sidebar isMobileMenuOpen={isMobileMenuOpen} onClose={closeMobileMenu} />

      {isMobileMenuOpen && (
        <div className={styles.mobileOverlay} onClick={closeMobileMenu} />
      )}

      <div className={styles.mainWrapper}>
        <div id="portal-scroll-container" className={styles.portalContainer}>
          <PortalHeader
            isMobileMenuOpen={isMobileMenuOpen}
            onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
          />
          <main className={styles.content}>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
