import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button/Button';
import { ROUTES } from '@/constants/routes.constants';
import styles from './HeroSection.module.css';

const bannerImages = [
  '/src/assets/images/landing-page-hero-1.png',
  '/src/assets/images/landing-page-hero-2.png',
  '/src/assets/images/landing-page-hero-3.png',
];

const catalogShortcuts = [
  {
    id: 1,
    title: 'Pinjaman Ruangan',
    targetValue: 12,
    path: ROUTES.RUANGAN,
  },
  {
    id: 2,
    title: 'Produk Unggulan',
    targetValue: 26,
    path: ROUTES.PRODUK_CATALOG,
  },
  {
    id: 3,
    title: 'Produk Pengujian',
    targetValue: 18,
    path: ROUTES.PRODUK_BOOKING_CATALOG,
  },
  {
    id: 4,
    title: 'Pelayanan Jasa',
    targetValue: 7,
    path: ROUTES.JASA,
  },
];

// Custom Hook untuk animasi count-up
function useCountUp(target, duration = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing out quad agar animasi melambat secara halus di akhir
      const easeProgress = 1 - (1 - progress) * (1 - progress);
      setCount(Math.floor(easeProgress * target));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [target, duration]);

  return count;
}

// Sub-komponen Counter Item
function StatItem({ title, targetValue, path }) {
  const count = useCountUp(targetValue, 1500);

  return (
    <div className={styles.statCard}>
      <div className={styles.statHeader}>
        <span className={styles.statTitle}>{title}</span>
        <Link to={path} className={styles.statLink}>
          Telusuri &gt;
        </Link>
      </div>
      <div className={styles.statValue}>{count}</div>
    </div>
  );
}

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bannerImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const handleExplore = () => {
    document.getElementById('popular-catalog')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <section className={styles.heroContainer}>
      {/* Background Images Slider */}
      {bannerImages.map((image, index) => (
        <div
          key={index}
          className={`${styles.bannerBg} ${index === currentIndex ? styles.active : ''}`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}

      {/* Overlay Linear Gradient Vertikal */}
      <div className={styles.bannerOverlay} />

      {/* Content Wrapper */}
      <div className={styles.contentWrapper}>
        <div className={styles.textContent}>
          <h1 className={styles.title}>
            Products, Research, Innovation,<br />
            <span className={styles.highlightText}>and Market Excellence</span>
          </h1>
          <p className={styles.description}>
            Penyedia Layanan Marketplace Produk, Layanan, Fasilitas, dan Inovasi Unggulan PNJ
          </p>
          <div>
            <Button variant="circleHover" onClick={handleExplore}>
              Jelajahi Sekarang
            </Button>
          </div>
        </div>

        {/* Bar Shortcut Katalog & Counter Angka */}
        <div className={styles.shortcutGrid}>
          {catalogShortcuts.map((item) => (
            <StatItem
              key={item.id}
              title={item.title}
              targetValue={item.targetValue}
              path={item.path}
            />
          ))}
        </div>
      </div>
    </section>
  );
}