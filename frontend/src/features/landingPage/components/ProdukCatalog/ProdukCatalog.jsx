import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import ProdukCard from '@/features/produk/components/view/ProdukCard/ProdukCard';
import Button from '@/components/ui/Button/Button';
import useCatalogList from '@/features/catalog/hooks/useCatalogList';
import { getProductsApi } from '@/features/catalog/services/catalogService';
import styles from './ProdukCatalog.module.css';

const JUMLAH_TAMPIL = 6;

export default function ProdukCatalog() {
  const navigate = useNavigate();
  const { items: produk, loading, error } = useCatalogList(getProductsApi);

  const trackRef = useRef(null);
  const firstGroupRef = useRef(null);
  const viewportRef = useRef(null);

  const positionRef = useRef(0);
  const cycleWidthRef = useRef(0);
  const isPausedRef = useRef(false);

  const resumeTimerRef = useRef(null);
  const transitionTimerRef = useRef(null);

  const speed = 35;

  const limitedProduk = produk.slice(0, JUMLAH_TAMPIL);

  // Mengukur lebar satu kelompok produk dan menentukan posisi awal.
  useEffect(() => {
    if (loading || !limitedProduk.length) return;

    const track = trackRef.current;
    const firstGroup = firstGroupRef.current;

    if (!track || !firstGroup) return;

    const measureSlider = () => {
      cycleWidthRef.current = firstGroup.scrollWidth;
      positionRef.current = -cycleWidthRef.current;
      track.style.transition = 'none';
      track.style.transform = `translateX(${positionRef.current}px)`;
    }; 

    measureSlider();
    window.addEventListener('resize', measureSlider);

    return () => {
      window.removeEventListener('resize', measureSlider);
    };
  }, [loading, produk]);

  // Menggerakkan carousel secara kontinu.
  useEffect(() => {
    if (loading || !limitedProduk.length) return;

    const track = trackRef.current;
    if (!track) return;

    let lastTimestamp = 0;
    let animationFrame;

    const animate = (timestamp) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const deltaTime = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
      lastTimestamp = timestamp;

      if (!isPausedRef.current && cycleWidthRef.current > 0) {
        positionRef.current -= speed * deltaTime;

        if (positionRef.current <= -2 * cycleWidthRef.current) {
          positionRef.current += cycleWidthRef.current;
        }

        track.style.transform = `translateX(${positionRef.current}px)`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [loading, produk]);

  // Tombol navigasi menggeser carousel.
  const handleManualSlide = (direction) => {
    const track = trackRef.current;
    const firstGroup = firstGroupRef.current;
    const viewport = viewportRef.current;

    if (!track || !firstGroup || !viewport) return;

    const firstCard = firstGroup.querySelector('[data-carousel-card]');
    if (!firstCard) return;

    isPausedRef.current = true;
    clearTimeout(resumeTimerRef.current);
    clearTimeout(transitionTimerRef.current);

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = 24;
    const cardStep = cardWidth + gap;
    const viewportWidth = viewport.clientWidth - 32;
    const visibleCards = Math.max(
      1,
      Math.floor((viewportWidth + gap) / cardStep)
    );

    const currentCardIndex = Math.round(
      Math.abs(positionRef.current + cycleWidthRef.current) / cardStep
    );

    const targetCardIndex = currentCardIndex - direction * visibleCards;

    positionRef.current = -cycleWidthRef.current - targetCardIndex * cardStep;

    track.style.transition = 'transform 600ms ease-in-out';
    track.style.transform = `translateX(${positionRef.current}px)`;

    transitionTimerRef.current = setTimeout(() => {
      const cycleWidth = cycleWidthRef.current;
      if (cycleWidth <= 0) return;

      while (positionRef.current > -cycleWidth) {
        positionRef.current -= cycleWidth;
      }

      while (positionRef.current <= -2 * cycleWidth) {
        positionRef.current += cycleWidth;
      }

      track.style.transition = 'none';
      track.style.transform = `translateX(${positionRef.current}px)`;

      resumeTimerRef.current = setTimeout(() => {
        isPausedRef.current = false;
      }, 2000);
    }, 650);
  };

  useEffect(() => {
    return () => {
      clearTimeout(resumeTimerRef.current);
      clearTimeout(transitionTimerRef.current);
    };
  }, []);

  if (error && !produk.length) {
    return (
      <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>
        {error}
      </p>
    );
  }

  if (!loading && !produk.length) {
    return (
      <p style={{ padding: '2rem', textAlign: 'center' }}>Belum ada produk.</p>
    );
  }

  return (
    <section className={styles.fullSection}>
      <div className={`${styles.ambientCircle} ${styles.circleTopRight}`} />
      <div className={`${styles.ambientCircle} ${styles.circleBottomLeft}`} />

      <div className={styles.contentContainer}>
        <div className={styles.headerGroup}>
          <h2 className={styles.mainTitle}>
            Produk Unggulan &<br />
            <span className={styles.highlightText}>Pengujian PNJ</span>
          </h2>
        </div>

        <div className={styles.sliderWrapper}>
          <button
            onClick={() => handleManualSlide(1)}
            className={`${styles.navButton} ${styles.prevButton}`}
            aria-label="Previous Products"
            disabled={loading}
          >
            <ChevronLeft size={24} color="#ffffff" />
          </button>

          <div className={styles.sliderViewport} ref={viewportRef}>
            <div className={styles.sliderTrack} ref={trackRef}>
              {[0, 1, 2].map((groupIndex) => (
                <div
                  className={styles.sliderGroup}
                  key={groupIndex}
                  ref={groupIndex === 0 ? firstGroupRef : null}
                >
                  {loading
                    ? Array.from({ length: JUMLAH_TAMPIL }).map((_, index) => (
                        <div
                          className={styles.sliderItem}
                          key={`skeleton-${groupIndex}-${index}`}
                        >
                          <div className={styles.skeletonCard}>
                            <div className={styles.skeletonImage} />
                            <div className={styles.skeletonContent}>
                              <div className={styles.skeletonTitle} />
                              <div className={styles.skeletonLine} />
                              <div className={styles.skeletonLineShort} />
                              <div className={styles.skeletonFooter}>
                                <div className={styles.skeletonButton} />
                                <div className={styles.skeletonPrice} />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    : limitedProduk.map((item) => (
                        <div
                          className={styles.sliderItem}
                          data-carousel-card
                          key={`${groupIndex}-${item.id}`}
                        >
                          <ProdukCard item={item} />
                        </div>
                      ))}
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => handleManualSlide(-1)}
            className={`${styles.navButton} ${styles.nextButton}`}
            aria-label="Next Products"
            disabled={loading}
          >
            <ChevronRight size={24} color="#ffffff" />
          </button>
        </div>

        <div className={styles.actionGroup}>
          <Button
            variant="green"
            onClick={() => navigate(ROUTES.PRODUK_CATALOG)}
          >
            Jelajahi Produk Unggulan
          </Button>

          <Button
            variant="darkYellow"
            onClick={() => navigate(ROUTES.PRODUK_BOOKING_CATALOG)}
          >
            Jelajahi Produk Pengujian
          </Button>
        </div>
      </div>
    </section>
  );
}
