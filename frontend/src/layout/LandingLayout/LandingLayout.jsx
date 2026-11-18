import { Outlet, useOutletContext } from 'react-router-dom';

import Header from '@/components/layout/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import styles from './LandingLayout.module.css';

export default function LandingLayout() {
  return (
    <div className={styles.layoutWrapper}>
      <Header />
      <main className={styles.content}>
        <Outlet context={useOutletContext()} />
      </main>
      <Footer />
    </div>
  );
}
