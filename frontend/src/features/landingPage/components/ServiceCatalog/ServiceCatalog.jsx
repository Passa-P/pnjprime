import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import { ChevronRight } from 'lucide-react';
import ServiceCard from '@/features/service/components/shared/ServiceCard/ServiceCard';
import styles from './ServiceCatalog.module.css';

const services = [
  {
    id: 1,
    offeringsType: 'service',
    type: 'Jenis Jasa',
    status: 'Aktif',
    name: 'Nama Jasa',
    category: 'Jenis Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/service-image.png',
  },
  {
    id: 2,
    offeringsType: 'service',
    type: 'Jenis Jasa',
    status: 'Aktif',
    name: 'Nama Jasa',
    category: 'Jenis Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/service-image.png',
  },
  {
    id: 3,
    offeringsType: 'service',
    type: 'Jenis Jasa',
    status: 'Aktif',
    name: 'Nama Jasa',
    category: 'Jenis Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/service-image.png',
  },
  {
    id: 4,
    offeringsType: 'service',
    type: 'Jenis Jasa',
    status: 'Aktif',
    name: 'Nama Jasa',
    category: 'Jenis Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/service-image.png',
  },
  {
    id: 5,
    offeringsType: 'service',
    type: 'Jenis Jasa',
    status: 'Aktif',
    name: 'Nama Jasa',
    category: 'Jenis Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/service-image.png',
  },
  {
    id: 6,
    offeringsType: 'service',
    type: 'Jenis Jasa',
    status: 'Aktif',
    name: 'Nama Jasa',
    category: 'Jenis Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/service-image.png',
  },
];

export default function ServiceCatalog() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.headerGroup}>
        <h2>Pelayanan Jasa</h2>
        <p>Produk Unggulan dan Produk Disewakan</p>
      </div>

      <div className={styles.serviceGrid}>
        {services.map((item) => (
          <ServiceCard key={item.id} item={item} />
        ))}
      </div>
      <Link to={ROUTES.SERVICE} className={styles.linkText}>
        <span>Lihat lebih banyak</span>
        <ChevronRight size={16} strokeWidth={2} />
      </Link>
    </section>
  );
}
