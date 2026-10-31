import { useState, useEffect } from 'react';

import ProdukCard from '@/features/produk/components/shared/ProdukCard/ProdukCard';
import RuanganCard from '@/features/ruangan/components/shared/RuanganCard/RuanganCard';
import styles from './PopularCatalog.module.css';

const produk = [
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
    layananType: 'ruanganBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/ruangan-image.png',
  },
  {
    id: 3,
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
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 4,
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
    id: 5,
    layananType: 'ruanganBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/ruangan-image.png',
  },
  {
    id: 6,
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
    image: '/src/assets/images/produk-image.png',
  },
];

const buyerAvatars = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
];

export default function PopularCatalog() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <section id="popular-catalog" className={styles.sectionContainer}>
      <div
        className={`${styles.cShapeWrapper} ${animate ? styles.slideIn : ''}`}
      >
        <svg
          className={styles.svgBg}
          viewBox="0 0 1000 500"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F9D96" />
              <stop offset="100%" stopColor="#4EC1BC" />
            </linearGradient>
          </defs>
          <path
            d="
              M 40,0
              L 1000,0
              Q 1000,26 960,30
              L 250,30
              A 40,40 0 0,0 210,70
              L 210,430
              A 40,40 0 0,0 250,470
              L 960,470
              Q 1000,474 1000,500
              L 40,500
              A 40,40 0 0,1 0,460
              L 0,40
              A 40,40 0 0,1 40,0
              Z
            "
            fill="url(#greenGradient)"
          />
        </svg>

        <div className={styles.leftSidebar}>
          <h2 className={styles.title}>
            Paling Sering
            <br />
            <span className={styles.highlightText}>Dipesan.</span>
          </h2>

          <div className={styles.avatarGroup}>
            <div className={styles.avatarStack}>
              {buyerAvatars.map((url, idx) => (
                <img
                  key={idx}
                  src={url}
                  alt={`Pembeli ${idx + 1}`}
                  className={styles.avatarImg}
                />
              ))}
              <div className={styles.avatarMore}>+2</div>
            </div>
          </div>
        </div>

        <div
          className={`${styles.cardContainer} ${animate ? styles.slideInContent : ''}`}
        >
          <div className={styles.produkGrid}>
            {produk.map((item) =>
              item.layananType === 'produkOrder' ||
              item.layananType === 'produkBooking' ? (
                <ProdukCard key={item.id} item={item} />
              ) : (
                <RuanganCard key={item.id} item={item} />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
