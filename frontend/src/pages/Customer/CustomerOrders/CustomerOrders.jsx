import { Package, Clock, BadgeCheck, CheckCheck, Check, X } from 'lucide-react';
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

import styles from './CustomerOrders.module.css';

const DUMMY_ORDERS = [
  {
    id: 1,
    offeringsType: 'purchase',
    offeringId: 1,
    bookingNo: 'BKG-2026-0081',
    title: 'Flipper Zero',
    location: 'Gedung PUT 301',
    image: productImg,
    schedule: 'Estimasi Tiba 23 - 24 Sep 2026',
    totalPrice: 'Rp 550.000',
    orderStatus: 'approved',
    statusVariant: 'success',
    statusText: 'Disetujui / Proses',
    statusIcon: VscCircleFilled,
    paymentStatusCode: 'paid',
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
    bookingNo: 'BKG-2026-0083',
    title: 'Nama Ruangan',
    location: 'Gedung PUT 213 - Lt2',
    image: roomImg,
    schedule: 'Jumat, 11 September 2026 - Full Day (07.00 - 15.00)',
    totalPrice: 'Rp 1.300.000',
    statusVariant: 'muted',
    statusText: 'Selesai',
    statusIcon: Check,
    paymentVariant: 'muted',
    paymentStatus: 'Kadaluarsa',
    bankName: 'Bank Mandiri :',
    accountNo: '8819-0812-3652',
    canDownload: true,
    canReorder: true,
  },
  {
    id: 4,
    bookingNo: 'BKG-2026-0084',
    title: 'Flipper Zero',
    location: 'Gedung PUT 301',
    image: productImg,
    schedule: 'Estimasi Tiba 23 - 24 Sep 2026',
    totalPrice: 'Rp 550.000',
    statusVariant: 'danger',
    statusText: 'Dibatalkan',
    statusIcon: X,
    paymentVariant: 'danger',
    paymentStatus: 'Gagal',
    bankName: 'Bank Mandiri :',
    accountNo: '8819-0812-3654',
    canReorder: true,
  },
  {
    id: 5,
    bookingNo: 'BKG-2026-0084',
    title: 'Flipper Zero',
    location: 'Gedung PUT 301',
    image: productImg,
    schedule: 'Estimasi Tiba 23 - 24 Sep 2026',
    totalPrice: 'Rp 550.000',
    statusVariant: 'danger',
    statusText: 'Dibatalkan',
    statusIcon: X,
    paymentVariant: 'danger',
    paymentStatus: 'Gagal',
    bankName: 'Bank Mandiri :',
    accountNo: '8819-0812-3654',
    canReorder: true,
  },
  {
    id: 6,
    bookingNo: 'BKG-2026-0084',
    title: 'Flipper Zero',
    location: 'Gedung PUT 301',
    image: productImg,
    schedule: 'Estimasi Tiba 23 - 24 Sep 2026',
    totalPrice: 'Rp 550.000',
    statusVariant: 'danger',
    statusText: 'Dibatalkan',
    statusIcon: X,
    paymentVariant: 'danger',
    paymentStatus: 'Gagal',
    bankName: 'Bank Mandiri :',
    accountNo: '8819-0812-3654',
    canReorder: true,
  },
  {
    id: 7,
    bookingNo: 'BKG-2026-0084',
    title: 'Flipper Zero',
    location: 'Gedung PUT 301',
    image: productImg,
    schedule: 'Estimasi Tiba 23 - 24 Sep 2026',
    totalPrice: 'Rp 550.000',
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

export default function CustomerOrders() {
  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(DUMMY_ORDERS, 5);

  const navigate = useNavigate();

  const handleViewDetail = (row) => {
    const destination = getOrderNavigation(row);
    if (!destination) return;

    navigate(destination.pathname, {
      state: destination.state,
    });
  };

  const handleCreateOrder = () => {
    navigate('/ruangan');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Pesanan Saya & Riwayat Pesanan</h2>
        <p>Lihat dan kelola semua pesanan yang telah anda buat</p>
      </div>

      <div className={styles.statGrid}>
        <StatCard
          title="Total Pesanan"
          count={4}
          subtext="Semua Pesanan"
          icon={Package}
        />
        <StatCard
          title="Menunggu"
          count={1}
          subtext="Perlu konfirmasi"
          icon={Clock}
        />
        <StatCard
          title="Disetujui"
          count={1}
          subtext="Pesanan aktif"
          icon={BadgeCheck}
        />
        <StatCard
          title="Selesai"
          count={2}
          subtext="Telah selesai"
          icon={CheckCheck}
        />
      </div>

      <div className={styles.cardContainer}>
        <OrderFilterBar
          showCreateButton={true}
          showDropdowns={true}
          onCreateClick={handleCreateOrder}
        />
        <OrderTable data={paginatedData} onViewDetail={handleViewDetail} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={5}
          onPageChange={onPageChange}
          className={styles.paginationWrapper}
        />
      </div>
    </div>
  );
}
