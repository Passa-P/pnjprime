import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import { AlertCircle, Megaphone } from 'lucide-react';

import useAuth from '@/features/auth/hooks/useAuth';
import useInView from '@/hooks/useInView';

import Card from '@/components/ui/Card/Card';
import DashboardHero from '@/features/dashboard/components/DashboardHero/DashboardHero';
import LayananShortcut from '@/features/dashboard/components/LayananShortcut/LayananShortcut';

import styles from './CustomerDashboard.module.css';

// Contoh hasil: "Senin, 16 November 2026"
const formatTanggalHariIni = () =>
  new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [dateText, setDateText] = useState(formatTanggalHariIni);

  const { ref: sectionRef, isInView } = useInView();

  // Cek tiap menit supaya tanggal berganti otomatis saat lewat tengah malam
  useEffect(() => {
    const timer = setInterval(() => {
      setDateText(formatTanggalHariIni());
    }, 60 * 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div ref={sectionRef} className={styles.dashboardWrapper}>
      <div
        className={`${styles.dashboardItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '0.1s' }}
      >
        <DashboardHero
          userName={user?.name ?? 'Customer PNJ'}
          dateText={dateText}
          completionPercentage={80}
          accountStatus="Terverifikasi"
        />
      </div>

      <div
        className={`${styles.dashboardItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '0.3s' }}
      >
        <Card variant="greenTinted" className={styles.noticeCardGreen}>
          <div className={styles.noticeHeader}>
            <AlertCircle size={18} className={styles.iconGreen} />
            <h3 className={styles.noticeTitle}>
              Informasi Penting Terkait Pajak
            </h3>
            <span className={styles.badgeYellow}>PENTING</span>
          </div>
          <p className={styles.noticeText}>
            Harap diperhatikan bahwa UKK STP memiliki Surat Keterangan Bebas
            (SKB) PPh 23 yang berlaku hingga 31 Desember 2026. Oleh karena itu,
            seluruh transaksi dengan UKK STP tidak dikenakan pemotongan PPh 23.
          </p>
        </Card>
      </div>

      <div
        className={`${styles.dashboardItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '0.5s' }}
      >
        <Card variant="blueTinted" className={styles.noticeCardBlue}>
          <div className={styles.noticeHeader}>
            <Megaphone size={18} />
            <h3 className={styles.noticeTitleBlue}>Informasi</h3>
          </div>
          <p className={styles.noticeTextBlue}>Diterbitkan 9 September 2026</p>
        </Card>
      </div>

      <div
        className={`${styles.dashboardItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '0.7s' }}
      >
        <LayananShortcut />
      </div>
    </div>
  );
}
