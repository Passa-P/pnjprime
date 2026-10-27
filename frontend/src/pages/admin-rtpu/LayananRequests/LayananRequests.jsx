import { useNavigate } from 'react-router-dom';
import usePagination from '@/hooks/usePagination';
import getOrderNavigation from '@/features/order/utils/orderNavigation';

import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import OrderTable from '@/components/table/OrderTable/OrderTable';
import Pagination from '@/components/ui/Pagination/Pagination';

import ruanganImg from '@/assets/images/ruangan-image.png';
import produkImg from '@/assets/images/produk-image.png';

import styles from './LayananRequests.module.css';

const adminCategories = [
  { id: 'all', label: 'Semua' },
  { id: 'ruangan', label: 'Ruangan' },
  { id: 'produk', label: 'Produk' },
  { id: 'testing', label: 'Produk Pengujian' },
];

const DUMMY_REQUESTS = [
  {
    id: 1,
    layananType: 'produkOrder',
    layananId: 1,
    bookingNo: 'BKG-2026-0081',
    title: 'Flipper Zero',
    location: 'Gedung PUT 301',
    image: produkImg,
    schedule: 'Dipesan 20 September 2026',
    totalPrice: 'Rp 2.600.000',
    orderStatus: 'approved',
    paymentStatus: 'paid',
    bankName: 'Transfer Bank',
    accountNo: '8819-0812-3646',
    canDownload: true,
    canViewDetail: true,
  },
  {
    id: 2,
    layananType: 'produkOrder',
    layananId: 2,
    bookingNo: 'BKG-2026-0081',
    title: 'Flipper Zero',
    location: 'Gedung PUT 301',
    image: produkImg,
    schedule: 'Dipesan 20 September 2026',
    totalPrice: 'Rp 2.600.000',
    orderStatus: 'pending',
    paymentStatus: 'waiting',
    bankName: 'Transfer Bank',
    accountNo: '8819-0812-3646',
    canViewDetail: true,
  },
  {
    id: 3,
    layananType: 'produkOrder',
    layananId: 3,
    bookingNo: 'BKG-2026-0083',
    title: 'Flipper Zero',
    location: 'Gedung PUT 301',
    image: produkImg,
    schedule: 'Dipesan 20 September 2026',
    totalPrice: 'Rp 1.300.000',
    orderStatus: 'pending',
    paymentStatus: 'paid',
    bankName: 'E-Wallet',
    accountNo: '8819-0812-3652',
    canViewDetail: true,
  },
  {
    id: 4,
    layananType: 'ruanganBooking',
    layananId: 4,
    bookingNo: 'BKG-2026-0083',
    title: 'Nama Ruangan',
    location: 'Gedung PUT 213 - Lt2',
    image: ruanganImg,
    schedule: 'Jumat, 11 September 2026 - Full Day (07.00 - 15.00)',
    totalPrice: 'Rp 1.300.000',
    orderStatus: 'cancelled',
    paymentStatus: 'expired',
    bankName: 'COD (Bayar Ditempat)',
    accountNo: '8819-0812-3654',
    canViewDetail: true,
  },
];

export default function LayananRequests() {
  const navigate = useNavigate();
  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(DUMMY_REQUESTS, 5);

  const handleViewDetail = (row) => {
    const destination = getOrderNavigation(row);
    if (!destination) return;

    navigate(destination.pathname, {
      state: {
        ...destination.state,
        isAdmin: true,
      },
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.cardContainer}>
        <OrderFilterBar
          variant="adminVerification"
          categories={adminCategories}
          totalSubmission={totalItems}
        />

        <OrderTable data={paginatedData} onViewDetail={handleViewDetail} />
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={5}
        onPageChange={onPageChange}
        className={styles.paginationWrapper}
      />
    </div>
  );
}
