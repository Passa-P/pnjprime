import { Clock, Check, X, CheckCheck } from 'lucide-react';
import { VscCircleFilled } from 'react-icons/vsc';
import { useNavigate } from 'react-router-dom';
import getOrderNavigation from '@/features/order/utils/orderNavigation';

import StatCard from '@/components/ui/StatCard/StatCard';
import Pagination from '@/components/ui/Pagination/Pagination';
import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import OrderTable from '@/components/table/OrderTable/OrderTable';
import usePagination from '@/hooks/usePagination';

import roomImg from '@/assets/images/room-image.png';
import productImg from '@/assets/images/product-image.png';

import styles from './CustomerPayments.module.css';

const DUMMY_PAYMENTS = [
  {
    id: 1,
    offeringsType: 'room',
    offeringId: 1,
    bookingNo: 'BKG-2026-0081',
    title: 'Nama Ruangan',
    location: 'Gedung PUT 213 - Lt2',
    image: roomImg,
    schedule: 'Kamis, 10 September 2026 - 11 September 2026 (07.00 - 15.00)',
    totalPrice: 'Rp 2.600.000',
    statusVariant: 'success',
    statusText: 'Disetujui / Proses',
    statusIcon: VscCircleFilled,
    paymentVariant: 'success',
    paymentStatus: 'Lunas',
    paymentIcon: Check,
    bankName: 'Bank Mandiri :',
    accountNo: '8819-0812-3646',
    canDownload: true,
    canViewDetail: true,
  },
  {
    id: 2,
    offeringsType: 'room',
    offeringId: 2,
    bookingNo: 'BKG-2026-0082',
    title: 'Nama Ruangan',
    location: 'Gedung PUT 213 - Lt2',
    image: roomImg,
    schedule: 'Jumat, 11 September 2026 - Full Day (07.00 - 15.00)',
    totalPrice: 'Rp 1.300.000',
    orderStatus: 'approved',
    statusVariant: 'warning',
    statusText: 'Menunggu Persetujuan',
    statusIcon: Clock,
    statusIconColor: '#E17100',
    paymentStatusCode: 'waiting',
    paymentVariant: 'warning',
    paymentStatus: 'Menunggu Bayar',
    paymentIcon: Clock,
    paymentIconColor: '#E17100',
    bankName: 'Bank Mandiri :',
    accountNo: '8819-0812-3649',
    canPay: true,
    canViewDetail: true,
  },
  {
    id: 3,
    offeringsType: 'purchase',
    offeringId: 1,
    bookingNo: 'BKG-2026-0083',
    title: 'Flipper Zero',
    location: 'Gedung PUT 301',
    image: productImg,
    schedule: 'Estimasi Tiba 23 - 24 Sep 2026',
    totalPrice: 'Rp 1.300.000',
    orderStatus: 'pending',
    statusVariant: 'warning',
    statusText: 'Menunggu Persetujuan',
    statusIcon: Clock,
    statusIconColor: '#E17100',
    paymentStatusCode: 'paid',
    paymentVariant: 'success',
    paymentStatus: 'Lunas',
    paymentIcon: Check,
    bankName: 'Bank Mandiri :',
    accountNo: '8819-0812-3652',
    canViewDetail: true,
  },
  {
    id: 4,
    offeringsType: 'room',
    offeringId: 3,
    bookingNo: 'BKG-2026-0083',
    title: 'Nama Ruangan',
    location: 'Gedung PUT 213 - Lt2',
    image: roomImg,
    schedule: 'Jumat, 11 September 2026 - Full Day (07.00 - 15.00)',
    totalPrice: 'Rp 1.300.000',
    statusVariant: 'danger',
    statusText: 'Dibatalkan',
    statusIcon: X,
    paymentVariant: 'danger',
    paymentStatus: 'Gagal',
    bankName: 'Bank Mandiri :',
    accountNo: '8819-0812-3654',
    canReorder: true,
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
      <div className={styles.header}>
        <h2>Pembayaran & Tagihan</h2>
        <p>Kelola dan selesaikan semua tagihan pembayaran</p>
      </div>

      <div className={styles.statGrid}>
        <StatCard
          title="Menunggu Pembayaran"
          count={1}
          subtext="Perlu segera dilunasi"
          icon={Clock}
        />
        <StatCard
          title="Sedang Diverifikasi"
          count={1}
          subtext="Konfirmasi Host to Host"
          icon={Clock}
        />
        <StatCard
          title="Pembayaran Berhasil"
          count={2}
          subtext="Berhasil e-Faktur terbit"
          icon={CheckCheck}
        />
        <StatCard
          title="Total Transaksi"
          count="Rp 1.300.000"
          subtext="Total yang perlu dilunasi"
          countVariant="currency"
        />
      </div>

      <div className={styles.cardContainer}>
        <OrderFilterBar
          showCreateButton={false}
          showDropdowns={false}
          showCategories={true}
        />
        <OrderTable data={paginatedData} onViewDetail={handleViewDetail} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={9}
          onPageChange={onPageChange}
          className={styles.paginationWrapper}
        />
      </div>
    </div>
  );
}
