import { useEffect, useState } from 'react';

import ServiceCard from '../ServiceCard/ServiceCard';
import ServiceFilterBar from '../ServiceFilterBar/ServiceFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

import styles from './ServiceCatalog.module.css';

const mockServices = [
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
  {
    id: 7,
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
    id: 8,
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
    id: 9,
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
    id: 10,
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
  const [selectedFilters, setSelectedFilters] = useState([]);

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(mockServices, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <section className={styles.catalogContainer}>
      <ServiceFilterBar
        totalServices={totalItems}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
      />

      <div className={styles.serviceGrid}>
        {paginatedData.map((item) => (
          <ServiceCard key={item.id} item={item} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className={styles.paginationWrapper}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={9}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </section>
  );
}
