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
import ServiceCard from '@/features/service/components/shared/ServiceCard/ServiceCard';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';
import EditProductModal from '@/features/product/components/management/EditProductModal/EditProductModal';
import EditRoomModal from '@/features/room/components/management/EditRoomModal/EditRoomModal';
import EditServiceModal from '@/features/service/components/management/EditServiceModal/EditServiceModal';

import bookingProducts from '@/features/product/data/bookingProducts';
import mockRooms from '@/features/room/data/mockRooms';
import mockServices from '@/features/service/data/mockServices';
import styles from './AdminRTPUDashboard.module.css';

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
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingRoom, setEditingRoom] = useState(null);
  const [editingService, setEditingService] = useState(null);

  const catalogData = {
    product: bookingProducts,
    room: mockRooms,
    service: mockServices,
  };

  const selectedData = catalogData[selectedOfferType] ?? [];

  const handleSaveProduct = (updatedProduct) => {
    console.log('Product Updated:', updatedProduct);
  };

  const handleSaveRoom = (updatedRoom) => {
    console.log('Room Updated:', updatedRoom);
  };

  const handleSaveService = (updatedService) => {
    console.log('Service Updated:', updatedService);
  };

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
          variant="primary"
          title="Total Produk Terdaftar"
          count={200}
          subtext="+15 Produk baru bulan ini"
          icon={Package}
          subtextLeftIcon={TrendingUp}
        />
        <StatCard
          title="Produk Siap Jual"
          count={101}
          subtext="Produk Siap"
          icon={PackageCheck}
          iconVariant="green"
          subtextLeftIcon={CheckCircle2}
        />
        <StatCard
          title="Stok Menipis"
          count={10}
          subtext="Perlu restok"
          icon={TriangleAlert}
          iconVariant="orange"
          subtextLeftIcon={AlertCircle}
          subtextIconColor="#FF0000"
        />
        <StatCard
          title="Produk Habis"
          count={20}
          subtext="Yah abis"
          icon={XCircle}
          iconVariant="red"
          subtextLeftIcon={Frown}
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
                onEdit={(room) => setEditingRoom(room)}
                onDelete={(prod) => console.log('Delete Room', prod)}
              />
            ) : selectedOfferType === 'service' ? (
              <ServiceCard
                key={item.id}
                item={item}
                isAdmin={true}
                onEdit={(service) => setEditingService(service)}
                onDelete={(prod) => console.log('Delete Service', prod)}
              />
            ) : (
              <ProductCard
                key={item.id}
                item={item}
                isAdmin={true}
                onEdit={(prod) => setEditingProduct(prod)}
                onDelete={(prod) => console.log('Delete Product', prod)}
              />
            )
          )}
        </div>
      </div>

      {editingProduct && (
        <EditProductModal
          onClose={() => setEditingProduct(null)}
          onSave={handleSaveProduct}
        />
      )}

      {editingRoom && (
        <EditRoomModal
          onClose={() => setEditingRoom(null)}
          onSave={handleSaveRoom}
        />
      )}

      {editingService && (
        <EditServiceModal
          onClose={() => setEditingService(null)}
          onSave={handleSaveService}
        />
      )}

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
