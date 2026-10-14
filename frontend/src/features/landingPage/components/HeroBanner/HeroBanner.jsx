import { useState, useEffect } from 'react';
import Button from '@/components/ui/Button/Button';
import styles from './HeroBanner.module.css';

const bannerImages = [
  '/src/assets/images/banner1.png',
  '/src/assets/images/banner2.png',
];

export default function HeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bannerImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleExplore = () => {
    document.getElementById('popular-catalog')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <section className={styles.bannerContainer}>
      {/* Background Images */}
      <div className={styles.bannerOverlay} />
      {bannerImages.map((image, index) => (
        <div
          key={index}
          className={`${styles.bannerBg} ${index === currentIndex ? styles.active : ''}`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}

      {/* Content */}
      <div className={styles.contentWrapper}>
        <div className={styles.textContent}>
          <h1 className={styles.title}>
            Products, Research, Innovation, and Market Excellence
          </h1>
          <p className={styles.description}>
            Penyedia Layanan Marketplace Produk, Layanan, Fasilitas, dan Inovasi
            Unggulan PNJ
          </p>
          <div>
            <Button variant="circleHover" onClick={handleExplore}>
              Jelajahi Sekarang
            </Button>
          </div>
        </div>

        {/* Indicators */}
        <div className={styles.indicatorWrapper}>
          {bannerImages.map((_, index) => (
            <button
              key={index}
              className={`${styles.indicator} ${index === currentIndex ? styles.active : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
