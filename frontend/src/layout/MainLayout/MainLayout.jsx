import { Outlet } from 'react-router-dom';
import Header from '@/components/layout/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import styles from './MainLayout.module.css';

export default function MainLayout() {
  return (
    <div className={styles.layoutWrapper}>
      {/* Decorative Background */}
      <div className={styles.bgDecorContainer}>
        <div className={styles.topPattern} />
        <div className={styles.ellipseLeft} />
        <div className={styles.ellipseRight} />
      </div>

      {/* Content Layout */}
      <Header />

      <main className={styles.content}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
