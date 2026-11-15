import { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';

import Button from '@/components/ui/Button/Button';
import { ROUTES } from '@/constants/routes.constants';
import useCountUp from '@/hooks/useCountUp';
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

// Sub-komponen Counter Item
function StatItem({ title, targetValue, path, isLandingVisible, index }) {
  const [shouldCount, setShouldCount] = useState(false);
  const count = useCountUp(shouldCount ? targetValue : 0, 1500);

  return (
    <div
      className={`${styles.statCard} ${isLandingVisible ? 'slide-down' : ''}`}
      style={{ animationDelay: `${0.9 + index * 0.2}s` }}
      onAnimationStart={() => setShouldCount(true)}
    >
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
  const { isLandingVisible } = useOutletContext();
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
          <h1
            className={`${styles.title} ${isLandingVisible ? 'slide-down' : ''}`}
            style={{ animationDelay: '0.2s' }}
          >
            Products, Research, Innovation,
            <br />
            <span className={styles.highlightText}>and Market Excellence</span>
          </h1>

          <p
            className={`${styles.description} ${isLandingVisible ? 'slide-down' : ''}`}
            style={{ animationDelay: '0.4s' }}
          >
            Penyedia Layanan Marketplace Produk, Layanan, Fasilitas, dan Inovasi
            Unggulan PNJ
          </p>

          <div
            className={isLandingVisible ? 'slide-down' : ''}
            style={{ animationDelay: '0.6s' }}
          >
            <Button variant="circleHover" onClick={handleExplore}>
              Jelajahi Sekarang
            </Button>
          </div>
        </div>

        {/* Bar Shortcut Katalog & Counter Angka */}
        <div className={styles.shortcutGrid}>
          {catalogShortcuts.map((item, index) => (
            <StatItem
              key={item.id}
              title={item.title}
              targetValue={item.targetValue}
              path={item.path}
              isLandingVisible={isLandingVisible}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
