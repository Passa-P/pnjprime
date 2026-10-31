import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import ProdukCard from '@/features/produk/components/shared/ProdukCard/ProdukCard';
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
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;

  const pages = Array.from(
    { length: Math.ceil(produkList.length / itemsPerPage) },
    (_, index) =>
      produkList.slice(index * itemsPerPage, (index + 1) * itemsPerPage)
  );

  const handlePrev = () => {
    setCurrentPage((prev) => (prev === 0 ? pages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev === pages.length - 1 ? 0 : prev + 1));
  };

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

        {/* Slider Section */}
        <div className={styles.sliderWrapper}>
          <button
            onClick={handlePrev}
            className={`${styles.navButton} ${styles.prevButton}`}
            aria-label="Previous Products"
          >
            <ChevronLeft size={24} color="#ffffff" />
          </button>

          <div className={styles.sliderViewport}>
            <div
              className={styles.sliderTrack}
              style={{
                width: `${pages.length * 100}%`,
                transform: `translateX(-${(currentPage * 100) / pages.length}%)`,
              }}
            >
              {pages.map((page, index) => (
                <div
                  className={styles.sliderPage}
                  key={index}
                  style={{ width: `${100 / pages.length}%` }}
                >
                  {page.map((item) => (
                    <ProdukCard key={item.id} item={item} />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleNext}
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
