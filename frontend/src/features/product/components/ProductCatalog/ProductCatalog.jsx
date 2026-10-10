import { useEffect, useState } from 'react';

import ProductCard from '../ProductCard/ProductCard';
import ProductFilterBar from '../ProductFilterBar/ProductFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

import styles from './ProductCatalog.module.css';

const mockProducts = [
  {
    id: 1,
    offeringsType: 'purchase',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
  {
    id: 2,
    offeringsType: 'booking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
  {
    id: 3,
    offeringsType: 'purchase',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
  {
    id: 4,
    offeringsType: 'booking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
  {
    id: 5,
    offeringsType: 'purchase',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
  {
    id: 6,
    offeringsType: 'booking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
  {
    id: 7,
    offeringsType: 'purchase',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
  {
    id: 8,
    offeringsType: 'booking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
  {
    id: 9,
    offeringsType: 'purchase',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
  {
    id: 10,
    offeringsType: 'purchase',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
];

export default function ProductCatalog() {
  const [selectedFilters, setSelectedFilters] = useState([]);

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(mockProducts, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <section className={styles.catalogContainer}>
      <ProductFilterBar
        totalProducts={totalItems}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
      />

      <div className={styles.productGrid}>
        {paginatedData.map((item) => (
          <ProductCard key={item.id} item={item} />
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
