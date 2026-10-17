import { useEffect, useState } from 'react';

import RoomCard from '../RoomCard/RoomCard';
import RoomFilterBar from '../RoomFilterBar/RoomFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

import styles from './RoomCatalog.module.css';

const mockRoom = [
  {
    id: 1,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 2,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 3,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 4,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 5,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 6,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 7,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 8,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 9,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 10,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
];

export default function RoomCatalog() {
  const [selectedFilters, setSelectedFilters] = useState([]);

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(mockRoom, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <section className={styles.catalogContainer}>
      <RoomFilterBar
        totalRooms={totalItems}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
      />

      <div className={styles.roomGrid}>
        {paginatedData.map((item) => (
          <RoomCard key={item.id} item={item} />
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
