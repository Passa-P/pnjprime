import { useState } from 'react';
import {
  Package,
  Building2,
  Bookmark,
  PackageCheck,
  TriangleAlert,
  XCircle,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Frown,
  Bell,
} from 'lucide-react';

import StatCard from '@/components/ui/StatCard/StatCard';
import Card from '@/components/ui/Card/Card';
import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import ProductCard from '@/features/product/components/shared/ProductCard/ProductCard';
import RoomCard from '@/features/room/components/shared/RoomCard/RoomCard';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';

import bookingProducts from '@/features/product/data/bookingProducts';
import mockRooms from '@/features/room/data/mockRooms';
import mockServices from '@/features/service/data/mockServices';
import styles from './AdminRTPUDashboard.module.css';
import ServiceCard from '@/features/service/components/ServiceCard/ServiceCard';

const offerTypeOptions = [
  {
    value: 'product',
    title: 'Produk',
    subtitle: 'Semua Produk Dijual, Disewakan',
    icon: Package,
  },
  {
    value: 'room',
    title: 'Ruangan',
    subtitle: 'Semua Ruangan',
    icon: Building2,
  },
  {
    value: 'service',
    title: 'Layanan Jasa',
    subtitle: 'Semua Layanan Jasa',
    icon: Bookmark,
  },
];

export default function AdminRTPUDashboard() {
  const [selectedOfferType, setSelectedOfferType] = useState('product');

  const catalogData = {
    product: bookingProducts,
    room: mockRooms,
    service: mockServices,
  };

  const selectedData = catalogData[selectedOfferType] ?? [];

  const [filters, setFilters] = useState({
    search: '',
    orderStatus: 'all',
    paymentStatus: 'all',
    status: 'all',
  });

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(selectedData, 6);

  return (
    <div className={styles.container}>
      <div className={styles.statGrid}>
        <StatCard
          title="Total Produk Terdaftar"
          count={200}
          subtext={
            <span className={styles.subtextRow}>
              <TrendingUp size={14} /> +15 Produk baru bulan ini
            </span>
          }
          icon={Package}
        />
        <StatCard
          title="Produk Siap Jual"
          count={101}
          subtext={
            <span className={styles.subtextRow}>
              <CheckCircle2 size={14} /> Produk Siap
            </span>
          }
          icon={PackageCheck}
        />
        <StatCard
          title="Stok Menipis"
          count={10}
          subtext={
            <span className={styles.subtextRow}>
              <AlertCircle size={14} color="var(--color-red-badge-text)" />{' '}
              Perlu restok
            </span>
          }
          icon={TriangleAlert}
        />
        <StatCard
          title="Produk Habis"
          count={20}
          subtext={
            <span className={styles.subtextRow}>
              <Frown size={14} /> Yah abis
            </span>
          }
          icon={XCircle}
        />
      </div>

      <Card variant="blueTinted" className={styles.noticeCard}>
        <Bell size={18} className={styles.noticeIcon} />
        <span className={styles.noticeText}>
          <strong>Perhatian :</strong> 10 Produk dengan stok menipis (segera
          restok Produk)
        </span>
      </Card>

      <div className={styles.cardContainer}>
        <OrderFilterBar
          showCreateButton={true}
          createButtonLabel="Tambah Produk Baru"
          showRadioCards={true}
          radioOptions={offerTypeOptions}
          selectedRadioValue={selectedOfferType}
          onRadioChange={setSelectedOfferType}
          showDropdowns={true}
          variant="catalog"
          onCreateClick={() => alert('Tambah Produk Baru')}
          onFilterChange={setFilters}
        />

        <div className={styles.productGrid}>
          {paginatedData.map((item) =>
            selectedOfferType === 'room' ? (
              <RoomCard
                key={item.id}
                item={item}
                isAdmin={true}
                onEdit={(prod) => console.log('Edit', prod)}
                onDelete={(prod) => console.log('Delete', prod)}
              />
            ) : selectedOfferType === 'service' ? (
              <ServiceCard
                key={item.id}
                item={item}
                isAdmin={true}
                onEdit={(prod) => console.log('Edit', prod)}
                onDelete={(prod) => console.log('Delete', prod)}
              />
            ) : (
              <ProductCard
                key={item.id}
                item={item}
                isAdmin={true}
                onEdit={(prod) => console.log('Edit', prod)}
                onDelete={(prod) => console.log('Delete', prod)}
              />
            )
          )}
        </div>
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={6}
          onPageChange={onPageChange}
          className={styles.paginationWrapper}
        />
      )}
    </div>
  );
}
