import { TrendingUp, PackageCheck, ShieldCheck } from 'lucide-react';

import styles from './DashboardHero.module.css';
import heroIllustration from '@/assets/images/dashboard-hero-illustration.png';

export default function DashboardHero({
  userName = 'User',
  dateText = '',
  completionPercentage = 0,
  accountStatus = 'Terverifikasi',
  monitoringChips = [],
  variant = 'default',
}) {
  const isMonitoring = variant === 'monitoring';

  // Calculate circumference SVG ring progress (r = 32)
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (completionPercentage / 100) * circumference;

  return (
    <div className={styles.heroOuter}>
      <div className={styles.heroBanner}>
        <div className={styles.contentLeft}>
          <span className={styles.dateText}>{dateText}</span>
          <h1 className={styles.title}>Selamat datang, {userName}</h1>
          <p className={styles.description}>
            {isMonitoring
              ? 'Pantau semua aktivitas yang tersedia.'
              : 'Mulai cari dari kebutuhan Anda. Pesan ruangan, ajukan pengujian laboratorium, atau jelajahi layanan PNJ PRIME.'}
          </p>

          {isMonitoring ? (
            <div className={styles.chipsRow}>
              {monitoringChips.map((chip) => {
                const Icon = chip.icon;

                return (
                  <div key={chip.id} className={styles.pillChip}>
                    <Icon size={14} />
                    <span>{chip.label}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={styles.statusWrapper}>
              {/* Circular Progress Account Status */}
              <div className={styles.statusWrapper}>
                <div className={styles.progressContainer}>
                  <svg
                    className={styles.svgRing}
                    width="72"
                    height="72"
                    viewBox="0 0 72 72"
                  >
                    <circle
                      className={styles.bgCircle}
                      cx="36"
                      cy="36"
                      r={radius}
                      strokeWidth="5"
                    />
                    <circle
                      className={styles.activeCircle}
                      cx="36"
                      cy="36"
                      r={radius}
                      strokeWidth="5"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                    />
                  </svg>
                  <span className={styles.percentageText}>
                    {completionPercentage}%
                  </span>
                </div>

                <div className={styles.statusInfo}>
                  <span className={styles.statusLabel}>STATUS AKUN</span>
                  <span className={styles.statusValue}>{accountStatus}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Gambar Ilustrasi Mengambang */}
        <div className={styles.illustrationWrapper}>
          <img
            src={heroIllustration}
            alt="Dashboard Hero Illustration"
            className={styles.illustration}
          />
        </div>
      </div>
    </div>
  );
}
