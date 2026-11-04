import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import ProdukCard from '@/features/produk/components/view/ProdukCard/ProdukCard';
import Button from '@/components/ui/Button/Button';
import styles from './ProdukCatalog.module.css';

const produkList = [
  {
    id: 1,
    layananType: 'produkOrder',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 2,
    layananType: 'produkBooking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-pengujian-image.png',
  },
  {
    id: 3,
    layananType: 'produkOrder',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 4,
    layananType: 'produkBooking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk 4',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-pengujian-image.png',
  },
  {
    id: 5,
    layananType: 'produkOrder',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk 5',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 6,
    layananType: 'produkBooking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk 6',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-pengujian-image.png',
  },
  {
    id: 7,
    layananType: 'produkOrder',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk 7',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 8,
    layananType: 'produkBooking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk 8',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-pengujian-image.png',
  },
  {
    id: 9,
    layananType: 'produkOrder',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk 9',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
];

export default function ProdukCatalog() {
  const navigate = useNavigate();

  const trackRef = useRef(null);
  const firstGroupRef = useRef(null);
  const viewportRef = useRef(null);

  const positionRef = useRef(0);
  const cycleWidthRef = useRef(0);
  const isPausedRef = useRef(false);

  const resumeTimerRef = useRef(null);
  const transitionTimerRef = useRef(null);

  const speed = 35;

  // Mengukur lebar satu kelompok produk dan menentukan posisi awal.
  useEffect(() => {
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
  }, []);

  // Menggerakkan carousel secara kontinu.
  useEffect(() => {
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

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  // Tombol navigasi menggeser.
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

    // Menyelaraskan posisi sekarang ke batas kartu terdekat.
    const currentCardIndex = Math.round(
      Math.abs(positionRef.current + cycleWidthRef.current) / cardStep
    );

    // Menghitung posisi kartu tujuan.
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

  // Membersihkan timer ketika komponen dilepas.
  useEffect(() => {
    return () => {
      clearTimeout(resumeTimerRef.current);
      clearTimeout(transitionTimerRef.current);
    };
  }, []);

  return (
    <section className={styles.fullSection}>
      <div className={`${styles.ambientCircle} ${styles.circleTopRight}`} />
      <div className={`${styles.ambientCircle} ${styles.circleBottomLeft}`} />

      <div className={styles.contentContainer}>
        <div className={styles.headerGroup}>
          <h2 className={styles.mainTitle}>
            Produk Unggulan &<br />
            <span className={styles.highlightText}>Pengujian PNJ.</span>
          </h2>
        </div>

        <div className={styles.sliderWrapper}>
          <button
            onClick={() => handleManualSlide(1)}
            className={`${styles.navButton} ${styles.prevButton}`}
            aria-label="Previous Products"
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
                  {produkList.map((item) => (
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
