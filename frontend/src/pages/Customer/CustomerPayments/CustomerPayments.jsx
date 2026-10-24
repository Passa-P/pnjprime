import { Clock, Check, X, CheckCheck } from 'lucide-react';
import { PiMoneyWavy } from 'react-icons/pi';
import { useNavigate } from 'react-router-dom';
import getOrderNavigation from '@/features/order/utils/orderNavigation';

import StatCard from '@/components/ui/StatCard/StatCard';
import Pagination from '@/components/ui/Pagination/Pagination';
import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import OrderTable from '@/components/table/OrderTable/OrderTable';
import usePagination from '@/hooks/usePagination';

import ruanganImg from '@/assets/images/ruangan-image.png';
import produkImg from '@/assets/images/produk-image.png';

import styles from './CustomerPayments.module.css';

const DUMMY_PAYMENTS = [
  {
    id: 1,
    layananType: 'ruanganBooking',
    layananId: 1,
    bookingNo: 'BKG-2026-0081',
    title: 'Nama Ruangan',
    location: 'Gedung PUT 213 - Lt2',
    image: ruanganImg,
    schedule: 'Kamis, 10 September 2026 - 11 September 2026 (07.00 - 15.00)',
    totalPrice: 'Rp 2.600.000',
    orderStatus: 'approved',
    paymentStatus: 'waiting',
    bankName: 'E-Wallet',
    accountNo: '8819-0812-3646',
    canPay: true,
    canViewDetail: true,
  },
  {
    id: 2,
    layananType: 'produkBooking',
    layananId: 2,
    bookingNo: 'BKG-2026-0082',
    title: 'Flipper Zero',
    location: 'Gedung PUT 213 - Lt2',
    image: produkImg,
    schedule: 'Dipesan 20 September 2026',
    totalPrice: 'Rp 1.300.000',
    orderStatus: 'approved',
    paymentStatus: 'waiting',
    bankName: 'Transfer Bank',
    accountNo: '8819-0812-3649',
    canPay: true,
    canViewDetail: true,
  },
  {
    id: 3,
    layananType: 'produkBooking',
    layananId: 1,
    bookingNo: 'BKG-2026-0083',
    title: 'Flipper Zero',
    location: 'Gedung PUT 301',
    image: produkImg,
    schedule: 'Dipesan 20 September 2026',
    totalPrice: 'Rp 1.300.000',
    orderStatus: 'approved',
    paymentStatus: 'waiting',
    bankName: 'Transfer Bank',
    accountNo: '8819-0812-3652',
    canPay: true,
    canViewDetail: true,
  },
  {
    id: 4,
    layananType: 'ruanganBooking',
    layananId: 3,
    bookingNo: 'BKG-2026-0083',
    title: 'Nama Ruangan',
    location: 'Gedung PUT 213 - Lt2',
    image: ruanganImg,
    schedule: 'Jumat, 11 September 2026 - Full Day (07.00 - 15.00)',
    totalPrice: 'Rp 1.300.000',
    orderStatus: 'approved',
    paymentStatus: 'waiting',
    bankName: 'E-Wallet',
    accountNo: '8819-0812-3654',
    canPay: true,
    canViewDetail: true,
  },
];

export default function CustomerPayments() {
  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(DUMMY_PAYMENTS, 5);

  const navigate = useNavigate();

  const handleViewDetail = (row) => {
    const destination = getOrderNavigation(row);
    if (!destination) return;

    navigate(destination.pathname, {
      state: destination.state,
    });
  };

  // const handleCreateOrder = () => {
  //   navigate('/ruangan');
  // };

  return (
    <div className={styles.container}>
      <div className={styles.statGrid}>
        <StatCard
          variant="primary"
          title="Menunggu Pembayaran"
          count={1}
          subtext="Perlu segera dilunasi"
          icon={Clock}
          iconVariant="orange"
        />
        <StatCard
          title="Sedang Diverifikasi"
          count={1}
          subtext="Konfirmasi Host to Host"
          icon={Clock}
          iconVariant="orange"
        />
        <StatCard
          title="Pembayaran Berhasil"
          count={2}
          subtext="Berhasil e-Faktur terbit"
          icon={CheckCheck}
          iconVariant="green"
        />
        <StatCard
          title="Total Transaksi"
          count="Rp 1.300.000"
          subtext="Total yang perlu dilunasi"
          icon={PiMoneyWavy}
          countVariant="currency"
          iconVariant="blue"
        />
      </div>

      <div className={styles.cardContainer}>
        <OrderFilterBar
          showCreateButton={false}
          showDropdowns={false}
          showCategories={true}
        />
        <OrderTable data={paginatedData} onViewDetail={handleViewDetail} />
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={9}
        onPageChange={onPageChange}
        className={styles.paginationWrapper}
      />
    </div>
  );
}
