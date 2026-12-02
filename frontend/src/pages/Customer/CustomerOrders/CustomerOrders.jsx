import { useEffect, useRef, useState } from 'react';
import { Package, Clock, BadgeCheck, CheckCheck } from 'lucide-react';
import { GoDotFill } from 'react-icons/go';
import { useNavigate } from 'react-router-dom';
import getOrderNavigation from '@/features/order/utils/orderNavigation';
import formatOrderNumber from '@/utils/formatOrderNumber';
import getMediaUrl from '@/utils/getMediaUrl';

import useInView from '@/hooks/useInView';
import CustomerOrdersSkeleton from './CustomerOrdersSkeleton';
import StatCard from '@/components/ui/StatCard/StatCard';
import Pagination from '@/components/ui/Pagination/Pagination';
import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import OrderTable from '@/components/table/OrderTable/OrderTable';

import { getMyOrdersApi } from '@/features/order/services/orderService';
import ruanganImg from '@/assets/images/ruangan-image.png';
import produkImg from '@/assets/images/produk-image.png';
import jasaImg from '@/assets/images/jasa-image.png';

import styles from './CustomerOrders.module.css';

const formatRupiah = (value) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`;

// Ambil YYYY-MM-DD saja agar tidak bergeser karena zona waktu
const formatDate = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(`${String(dateString).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

// Jual/sewa HANYA dari kolom tipe_transaksi
const getProdukLayananType = (produk) =>
  String(produk?.tipe_transaksi ?? '').toLowerCase() === 'sewa'
    ? 'produkBooking'
    : 'produkOrder';

// Pre-order custom: harga ditentukan admin, jadi belum ada tagihan
const isCustomProduk = (produk) =>
  /custom/i.test(String(produk?.status_ketersediaan ?? ''));

const mapOrder = (item) => {
  const isProduk = item.jenis_pengajuan === 'Produk';
  const isRuangan = item.jenis_pengajuan === 'Ruangan';
  const isJasa = item.jenis_pengajuan === 'Jasa';

  let title = 'Pesanan Kustom';
  let image = produkImg;
  let location = '-';
  let schedule = `Dipesan ${formatDate(item.created_at)}`;
  let originalLayananId = item.id_pengajuan;
  let layananType = 'produkOrder';

  if (isProduk && item.detail_produks?.length > 0) {
    const detail = item.detail_produks[0];
    title = detail.produk?.nama_produk || 'Produk';
    image = getMediaUrl(detail.produk?.medias?.[0]) || produkImg;
    originalLayananId = detail.id_produk;
    layananType = getProdukLayananType(detail.produk);
  } else if (isRuangan && item.detail_ruangans?.length > 0) {
    const detail = item.detail_ruangans[0];
    title = detail.ruangan?.nama_ruangan || 'Ruangan';
    location = detail.ruangan?.lokasi || '-';
    image = getMediaUrl(detail.ruangan?.medias?.[0]) || ruanganImg;
    schedule = `${formatDate(detail.tanggal_mulai)} - ${formatDate(detail.tanggal_selesai)}`;
    originalLayananId = detail.id_ruangan;
    layananType = 'ruanganBooking';
  } else if (isJasa && item.detail_jasas?.length > 0) {
    const detail = item.detail_jasas[0];
    title = `Konsultasi: ${detail.jasa?.nama_jasa || 'Jasa'}`;
    image = getMediaUrl(detail.jasa?.medias?.[0]) || jasaImg;
    originalLayananId = detail.id_jasa;
    layananType = 'jasa';
  }

  let orderStatus = 'pending';
  const isCustomOrder =
    isProduk &&
    item.detail_produks?.some((d) => isCustomProduk(d.produk));
  if (
    item.status_pengajuan === 'Disetujui' ||
    item.status_pengajuan === 'Diproses'
  )
    orderStatus = 'approved';
  if (item.status_pengajuan === 'Menunggu Verifikasi Pembayaran')
    orderStatus = 'verifying';
  if (item.status_pengajuan === 'Pembayaran Ditolak')
    orderStatus = 'rejected_payment';
  if (item.status_pengajuan === 'Selesai') orderStatus = 'completed';
  if (
    item.status_pengajuan === 'Dibatalkan' ||
    item.status_pengajuan === 'Ditolak'
  )
    orderStatus = 'cancelled';

  // Pesanan tanpa tagihan (konsultasi jasa) tidak punya pembayaran.
  // Pre-order custom baru punya tagihan setelah admin mengirim invoice.
  const hasPayment =
    Boolean(item.pembayaran) &&
    (!isCustomOrder || Boolean(item.invoice_dikirim_at));

  let paymentStatus = hasPayment ? 'waiting' : 'none';
  const statusBayar = item.pembayaran?.status_verifikasi;
  if (
    statusBayar === 'Lunas' ||
    statusBayar === 'Terverifikasi' ||
    statusBayar === 'Disetujui'
  ) {
    paymentStatus = 'paid';
  } else if (statusBayar === 'Dibatalkan') {
    paymentStatus = 'failed';
  } else if (statusBayar === 'Menunggu Verifikasi') {
    paymentStatus = 'verifying';
  } else if (statusBayar === 'Ditolak') {
    paymentStatus = 'waiting';
  }

  return {
    id: item.id_pengajuan,
    created_at: item.created_at, // dipakai filter tanggal
    layananType,
    layananId: originalLayananId,
    bookingNo:
      item.nomor_booking ||
      formatOrderNumber(item.id_pengajuan, item.created_at),
    title,
    location,
    image,
    schedule,
    totalPrice: hasPayment ? formatRupiah(item.pembayaran.jumlah_bayar) : '-',
    orderStatus,
    paymentStatus,
    bankName: hasPayment
      ? item.pembayaran?.metode_pembayaran?.nama_metode || 'Transfer Bank'
      : '',
    accountNo: hasPayment
      ? item.pembayaran?.va_number ||
        item.pembayaran?.metode_pembayaran?.nomor_rekening ||
        '-'
      : '',
    canViewDetail: true,
    canPay: paymentStatus === 'waiting',
    canDownload: hasPayment && layananType !== 'jasa',
  };
};

export default function CustomerOrders() {
  const navigate = useNavigate();
  const tableRef = useRef(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasChangedPage, setHasChangedPage] = useState(false);

  const [filters, setFilters] = useState({
    search: '',
    orderStatus: 'all',
    paymentStatus: 'all',
    startDate: '',
    endDate: '',
  });

  const [currentPage, setCurrentPage] = useState(1);
  const { ref: sectionRef, isInView } = useInView();

  useEffect(() => {
    getMyOrdersApi()
      .then((data) => {
        const safeData = Array.isArray(data) ? data : [];
        setOrders(safeData.map(mapOrder));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Gagal memuat pesanan');
        setLoading(false);
      });
  }, []);

  // --- Filtering ---
  let filteredOrders = orders;

  if (filters.search && filters.search.trim() !== '') {
    const q = filters.search.toLowerCase();
    filteredOrders = filteredOrders.filter(
      (o) =>
        o.title.toLowerCase().includes(q) ||
        String(o.bookingNo).toLowerCase().includes(q)
    );
  }

  if (filters.orderStatus && filters.orderStatus !== 'all') {
    filteredOrders = filteredOrders.filter(
      (o) => o.orderStatus === filters.orderStatus
    );
  }

  if (filters.paymentStatus && filters.paymentStatus !== 'all') {
    filteredOrders = filteredOrders.filter(
      (o) => o.paymentStatus === filters.paymentStatus
    );
  }

  if (filters.startDate) {
    const start = new Date(filters.startDate).setHours(0, 0, 0, 0);
    filteredOrders = filteredOrders.filter(
      (o) => new Date(o.created_at).setHours(0, 0, 0, 0) >= start
    );
  }

  if (filters.endDate) {
    const end = new Date(filters.endDate).setHours(23, 59, 59, 999);
    filteredOrders = filteredOrders.filter(
      (o) => new Date(o.created_at).getTime() <= end
    );
  }

  // --- Statistik ---
  const totalCount = orders.length;
  const pendingCount = orders.filter((o) => o.orderStatus === 'pending').length;
  const approvedCount = orders.filter(
    (o) => o.orderStatus === 'approved'
  ).length;
  const completedCount = orders.filter(
    (o) => o.orderStatus === 'completed'
  ).length;

  // --- Paginasi ---
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages, currentPage]);

  const paginatedData = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleViewDetail = (row) => {
    const destination = getOrderNavigation(row);
    if (!destination) return;

    navigate(destination.pathname, {
      state: {
        ...destination.state,
        orderId: row.id,
      },
    });
  };

  const handleCreateOrder = () => {
    navigate('/ruangan');
  };

  if (loading) return <CustomerOrdersSkeleton />;
  if (error)
    return (
      <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>
        {error}
      </p>
    );

  return (
    <div className={styles.container}>
      <div ref={sectionRef} className={styles.statGrid}>
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.1s' }}
        >
          <StatCard
            variant="primary"
            title="Total Pesanan"
            count={totalCount}
            subtext="Semua Pesanan"
            icon={Package}
            animationDelay={0.1}
          />
        </div>

        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.3s' }}
        >
          <StatCard
            title="Menunggu"
            count={pendingCount}
            subtext="Perlu konfirmasi"
            icon={Clock}
            iconVariant="orange"
            animationDelay={0.3}
          />
        </div>

        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.5s' }}
        >
          <StatCard
            title="Disetujui"
            count={approvedCount}
            subtext="Pesanan aktif"
            icon={BadgeCheck}
            iconVariant="blue"
            subtextRightIcon={GoDotFill}
            subtextIconColor="#1B7EFF"
            animationDelay={0.5}
          />
        </div>

        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.7s' }}
        >
          <StatCard
            title="Selesai"
            count={completedCount}
            subtext="Telah selesai"
            icon={CheckCheck}
            iconVariant="green"
            animationDelay={0.7}
          />
        </div>
      </div>

      <div className={styles.cardContainer}>
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.3s' }}
        >
          <OrderFilterBar
            showCreateButton={true}
            showDropdowns={true}
            onCreateClick={handleCreateOrder}
            onFilterChange={(newFilters) => {
              setFilters(newFilters);
              setCurrentPage(1);
            }}
          />
        </div>

        {paginatedData.length > 0 ? (
          <div
            ref={tableRef}
            className={`${styles.animationItem} ${styles.tableWrapper} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{ animationDelay: '0.5s' }}
          >
            <OrderTable
              data={paginatedData}
              onViewDetail={handleViewDetail}
              isInView={isInView}
              animationDelay={hasChangedPage ? 0 : 0.7}
            />
          </div>
        ) : (
          <p
            className={`${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{
              animationDelay: '0.5s',
              padding: '2rem',
              textAlign: 'center',
              color: '#666',
            }}
          >
            {orders.length === 0
              ? 'Belum ada pesanan.'
              : 'Tidak ada pesanan yang cocok dengan filter.'}
          </p>
        )}
      </div>

      {totalPages > 1 && (
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.7s' }}
        >
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredOrders.length}
            itemsPerPage={itemsPerPage}
            onPageChange={(page) => {
              setHasChangedPage(true);
              setCurrentPage(page);

              requestAnimationFrame(() => {
                tableRef.current?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                });
              });
            }}
            className={styles.paginationWrapper}
          />
        </div>
      )}
    </div>
  );
}
