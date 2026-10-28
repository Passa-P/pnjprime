import { useNavigate } from 'react-router-dom';
import usePagination from '@/hooks/usePagination';
import getOrderNavigation from '@/features/order/utils/orderNavigation';

import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import LayananVerificationTable from '@/components/table/LayananVerificationTable/LayananVerificationTable';
import Pagination from '@/components/ui/Pagination/Pagination';

import ruanganImg from '@/assets/images/ruangan-image.png';
import produkImg from '@/assets/images/produk-image.png';

import styles from './LayananVerificationHistory.module.css';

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
    verificationStatus: 'verified',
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
    verificationStatus: 'rejected',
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
    verificationStatus: 'verified',
    canDownload: true,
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
    verificationStatus: 'verified',
    canDownload: true,
    canViewDetail: true,
  },
];

export default function LayananVerificationHistory() {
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
          variant="adminVerificationHistory"
          categories={adminCategories}
          totalSubmission={totalItems}
        />

        <LayananVerificationTable
          data={paginatedData}
          onViewDetail={handleViewDetail}
          showDelete={true}
          onDelete={(item) => console.log('Delete Clicked:', item)}
        />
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
