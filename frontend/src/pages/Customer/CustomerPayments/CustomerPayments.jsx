import { useEffect, useRef, useState } from 'react';
import { Clock, Check, X, CheckCheck } from 'lucide-react';
import { PiMoneyWavy } from 'react-icons/pi';
import { useNavigate } from 'react-router-dom';
import getOrderNavigation from '@/features/order/utils/orderNavigation';

import useInView from '@/hooks/useInView';
import CustomerPaymentsSkeleton from './CustomerPaymentsSkeleton';
import StatCard from '@/components/ui/StatCard/StatCard';
import Pagination from '@/components/ui/Pagination/Pagination';
import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import OrderTable from '@/components/table/OrderTable/OrderTable';

import { getMyOrdersApi } from '@/features/order/services/orderService';
import ruanganImg from '@/assets/images/ruangan-image.png';
import produkImg from '@/assets/images/produk-image.png';

import styles from './CustomerPayments.module.css';

const formatRupiah = (value) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`;

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
};

export default function CustomerPayments() {
  const navigate = useNavigate();
  const tableRef = useRef(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasChangedPage, setHasChangedPage] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState({ search: '' });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { ref: sectionRef, isInView } = useInView();

  useEffect(() => {
    setCurrentPage(1);
    setHasChangedPage(false);
  }, [searchQuery]);

  useEffect(() => {
    getMyOrdersApi()
      .then((data) => {
        const mappedPayments = data.map((item) => {
          const isProduk = item.jenis_pengajuan === 'Produk';
          const isRuangan = item.jenis_pengajuan === 'Ruangan';
          
          let title = 'Pesanan Kustom';
          let image = produkImg;
          let location = '-';
          let schedule = '';
          
          // 👇 TAMBAHAN: Ambil ID Asli untuk Navigasi 👇
          let originalLayananId = item.id_pengajuan;

          if (isProduk && item.detail_produks?.length > 0) {
            title = item.detail_produks[0].produk?.nama_produk || 'Produk';
            schedule = `Dipesan ${formatDate(item.created_at)}`;
            image = item.detail_produks[0].produk?.gambar || produkImg; // Ambil gambar asli
            originalLayananId = item.detail_produks[0].id_produk;
          } else if (isRuangan && item.detail_ruangans?.length > 0) {
            title = item.detail_ruangans[0].ruangan?.nama_ruangan || 'Ruangan';
            location = item.detail_ruangans[0].ruangan?.lokasi || '-';
            image = ruanganImg;
            schedule = `${formatDate(item.detail_ruangans[0].tanggal_mulai)} - ${formatDate(item.detail_ruangans[0].tanggal_selesai)}`;
            originalLayananId = item.detail_ruangans[0].id_ruangan;
          }

          let orderStatus = 'pending';
          if (item.status_pengajuan === 'Disetujui' || item.status_pengajuan === 'Diproses') orderStatus = 'approved';
          if (item.status_pengajuan === 'Selesai') orderStatus = 'completed';
          if (item.status_pengajuan === 'Dibatalkan' || item.status_pengajuan === 'Ditolak') orderStatus = 'cancelled';

          // Tentukan status pembayaran
          let paymentStatus = 'waiting';
          if (item.pembayaran?.status_verifikasi === 'Lunas' || item.pembayaran?.status_verifikasi === 'Terverifikasi') {
            paymentStatus = 'paid';
          } else if (item.pembayaran?.status_verifikasi === 'Menunggu Verifikasi') {
            paymentStatus = 'verifying';
          }

          return {
            id: item.id_pengajuan,
            layananType: isProduk ? 'produkOrder' : 'ruanganBooking', // 👈 Kirim tipe layanan
            layananId: originalLayananId, // 👈 Kirim ID produk asli
            bookingNo: `PRJ-${item.id_pengajuan}`,
            title,
            location,
            image,
            schedule,
            totalPrice: formatRupiah(item.pembayaran?.jumlah_bayar || 0),
            orderStatus,
            paymentStatus,
            bankName: item.pembayaran?.metode_pembayaran?.nama_metode || 'Transfer Bank',
            accountNo: item.pembayaran?.metode_pembayaran?.nomor_rekening || '-',
            canPay: item.pembayaran?.status_verifikasi === 'Menunggu Pembayaran', // 👈 Hanya bisa bayar jika statusnya menunggu
            canViewDetail: true,
            
          };
        });

        setPayments(mappedPayments);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Gagal memuat data pembayaran');
        setLoading(false);
      });
  }, []);

  const waitingCount = payments.filter(p => p.paymentStatus === 'waiting').length;
  const verifyingCount = payments.filter(p => p.paymentStatus === 'verifying').length;
  const pendingCount = payments.filter((p) => p.orderStatus === 'pending').length; // BARU
  const successCount = payments.filter(p => p.paymentStatus === 'paid').length;

  const filteredPayments = payments.filter((payment) => {
    const matchesCategory =
      activeCategory === 'all' ||
      (activeCategory === 'produk' && payment.layananType === 'produkOrder') ||
      (activeCategory === 'ruangan' && payment.layananType === 'ruanganBooking');

    const keyword = (searchQuery.search || '').toLowerCase().trim();

    const matchesSearch =
      !keyword ||
      payment.bookingNo.toLowerCase().includes(keyword) ||
      payment.title.toLowerCase().includes(keyword) ||
      payment.location.toLowerCase().includes(keyword);

    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filteredPayments.length / itemsPerPage);
  const paginatedData = filteredPayments.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleViewDetail = (row) => {
    const destination = getOrderNavigation(row);
    if (!destination) return;
    
    // 👇 Kirim state lengkap 👇
    navigate(destination.pathname, { 
      state: { 
        ...destination.state,
        orderId: row.id, // ID Pengajuan
      } 
    });
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
    setHasChangedPage(false);
  };

  if (loading) return <CustomerPaymentsSkeleton />;
  if (error) return <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</p>;

  return (
    <div className={styles.container}>
      <div ref={sectionRef} className={styles.statGrid}>
        <div
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: '0.1s' }}
        >
          <StatCard
            variant="primary"
            title="Menunggu Pembayaran"
            count={waitingCount}
            subtext="Perlu segera dilunasi"
            icon={Clock}
            iconVariant="orange"
            animationDelay={0.1}
          />
        </div>

        <div
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: '0.3s' }}
        >
          <StatCard
            title="Menunggu"
            // count={verifyingCount}
            count={pendingCount}
            subtext="Perlu Konfirmasi"
            icon={Clock}
            iconVariant="orange"
            animationDelay={0.3}
          />
        </div>

        <div
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: '0.5s' }}
        >
          <StatCard
            title="Pembayaran Berhasil"
            count={successCount}
            subtext="Berhasil"
            icon={CheckCheck}
            iconVariant="green"
            animationDelay={0.5}
          />
        </div>

        <div
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: '0.7s' }}
        >
          <StatCard
            title="Total Transaksi"
            count={payments.length}
            subtext="Pesanan Aktif"
            icon={PiMoneyWavy}
            iconVariant="blue"
            animationDelay={0.7}
          />
        </div>
      </div>

      <div className={styles.cardContainer}>
        <div
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: '0.3s' }}
        >
          <OrderFilterBar
            showCreateButton={false}
            showDropdowns={false}
            showCategories={true}
            showSearch={true}
            totalCatalog={filteredPayments.length}
            onCategoryChange={handleCategoryChange}
            onFilterChange={setSearchQuery}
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
            Tidak ada tagihan tertunda.
          </p>
        )}
      </div>

      {totalPages > 1 && (
        <div
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: '0.7s' }}
        >
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredPayments.length}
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