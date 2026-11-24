import { useEffect, useState } from 'react';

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
  const isSubmission = variant === 'submission';

  const [animatedPercentage, setAnimatedPercentage] = useState(0);

  useEffect(() => {
    if (isMonitoring || isSubmission) return;

    const targetPercentage = Math.min(100, Math.max(0, completionPercentage));

    const delay = 300;
    const duration = 1200;

    let animationFrame;
    let startTime;

    const timeout = setTimeout(() => {
      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;

        const progress = Math.min((timestamp - startTime) / duration, 1);

        setAnimatedPercentage(Math.round(targetPercentage * progress));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);
    }, delay);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(animationFrame);
    };
  }, [completionPercentage, isMonitoring, isSubmission]);

  // Calculate circumference SVG ring progress (r = 32)
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (animatedPercentage / 100) * circumference;

  return (
    <div className={styles.heroOuter}>
      <div className={styles.heroBanner}>
        <div className={styles.contentLeft}>
          <span className={styles.dateText}>{dateText}</span>
          <h1 className={styles.title}>Selamat datang, {userName}</h1>
          <p className={styles.description}>
            {isSubmission
              ? 'Ada beberapa pengajuan produk yang perlu kamu verifikasi!'
              : isMonitoring
                ? 'Pantau semua aktivitas yang tersedia.'
                : 'Mulai cari dari kebutuhan Anda. Pesan ruangan, ajukan pengujian laboratorium, atau jelajahi layanan PNJ PRIME.'}
          </p>

          {isMonitoring || isSubmission ? (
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
                  {animatedPercentage}%
                </span>
              </div>

              <div className={styles.statusInfo}>
                <span className={styles.statusLabel}>STATUS AKUN</span>
                <span className={styles.statusValue}>{accountStatus}</span>
              </div>
            </div>
          )}
        </div>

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
