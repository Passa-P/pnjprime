import { useEffect, useState } from 'react';
import { Package, Clock, BadgeCheck, CheckCheck } from 'lucide-react';
import { GoDotFill } from 'react-icons/go';
import { useNavigate } from 'react-router-dom';
import getOrderNavigation from '@/features/order/utils/orderNavigation';
import formatOrderNumber from '@/utils/formatOrderNumber';
import getMediaUrl from '@/utils/getMediaUrl'; // 👈 BARU

import StatCard from '@/components/ui/StatCard/StatCard';
import Pagination from '@/components/ui/Pagination/Pagination';
import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import OrderTable from '@/components/table/OrderTable/OrderTable';

import { getMyOrdersApi } from '@/features/order/services/orderService';
import ruanganImg from '@/assets/images/ruangan-image.png';
import produkImg from '@/assets/images/produk-image.png';

import styles from './CustomerOrders.module.css';

// Format Rupiah
const formatRupiah = (value) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`;

// Format Tanggal
const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
};

export default function CustomerOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Tarik data dari API
  useEffect(() => {
    getMyOrdersApi()
      .then((data) => {
        const mappedOrders = data.map((item) => {
          const isProduk = item.jenis_pengajuan === 'Produk';
          const isRuangan = item.jenis_pengajuan === 'Ruangan';
          
          let title = 'Pesanan Kustom';
          let image = produkImg;
          let location = '-';
          let schedule = '';
          
          let originalLayananId = item.id_pengajuan; 

          if (isProduk && item.detail_produks?.length > 0) {
            title = item.detail_produks[0].produk?.nama_produk || 'Produk';
            schedule = `Dipesan ${formatDate(item.created_at)}`;
            // 👈 DIUBAH: gambar dari tabel media milik produk
            image = getMediaUrl(item.detail_produks[0].produk?.medias?.[0]) || produkImg;
            originalLayananId = item.detail_produks[0].id_produk;
          } else if (isRuangan && item.detail_ruangans?.length > 0) {
            title = item.detail_ruangans[0].ruangan?.nama_ruangan || 'Ruangan';
            location = item.detail_ruangans[0].ruangan?.lokasi || '-';
            // 👈 DIUBAH: gambar dari tabel media milik ruangan
            image = getMediaUrl(item.detail_ruangans[0].ruangan?.medias?.[0]) || ruanganImg;
            schedule = `${formatDate(item.detail_ruangans[0].tanggal_mulai)} - ${formatDate(item.detail_ruangans[0].tanggal_selesai)}`;
            originalLayananId = item.detail_ruangans[0].id_ruangan;
          }

          // Mapping Status UI
          let orderStatus = 'pending';
          if (item.status_pengajuan === 'Disetujui' || item.status_pengajuan === 'Diproses') orderStatus = 'approved';
          if (item.status_pengajuan === 'Selesai') orderStatus = 'completed';
          if (item.status_pengajuan === 'Dibatalkan' || item.status_pengajuan === 'Ditolak') orderStatus = 'cancelled';

          let paymentStatus = 'waiting';
          if (item.pembayaran?.status_verifikasi === 'Lunas' || item.pembayaran?.status_verifikasi === 'Terverifikasi' || item.pembayaran?.status_verifikasi === 'Disetujui') {
            paymentStatus = 'paid';
          } else if (item.pembayaran?.status_verifikasi === 'Dibatalkan') {
            paymentStatus = 'failed';
          }

          // 👇 AMBIL METODE & NOMOR VA DARI DATABASE
          const metode = item.pembayaran?.metodePembayaran;
          const vaNumber = item.pembayaran?.va_number;
          
          return {
            id: item.id_pengajuan,
            layananType: isProduk ? 'produkOrder' : 'ruanganBooking',
            layananId: originalLayananId,
            bookingNo: formatOrderNumber(item.id_pengajuan, item.created_at),
            title,
            location,
            image,
            schedule,
            totalPrice: formatRupiah(item.pembayaran?.jumlah_bayar || 0),
            orderStatus,
            paymentStatus,
            bankName: item.pembayaran?.metode_pembayaran?.nama_metode || 'Transfer Bank',
            accountNo: item.pembayaran?.va_number || item.pembayaran?.metode_pembayaran?.nomor_rekening || '-',
            canViewDetail: true,
            canPay: paymentStatus === 'waiting',
          };
        });
        setOrders(mappedOrders);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Gagal memuat pesanan');
        setLoading(false);
      });
  }, []);

  // Hitung statistik secara dinamis
  const totalCount = orders.length;
  const pendingCount = orders.filter(o => o.orderStatus === 'pending').length;
  const approvedCount = orders.filter(o => o.orderStatus === 'approved').length;
  const completedCount = orders.filter(o => o.orderStatus === 'completed').length;

  // Paginasi manual
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(orders.length / itemsPerPage);
  const paginatedData = orders.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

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

  if (loading) return <p style={{ padding: '2rem', textAlign: 'center' }}>Memuat pesanan...</p>;
  if (error) return <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</p>;

  return (
    <div className={styles.container}>
      <div className={styles.statGrid}>
        <StatCard variant="primary" title="Total Pesanan" count={totalCount} subtext="Semua Pesanan" icon={Package} />
        <StatCard title="Menunggu" count={pendingCount} subtext="Perlu konfirmasi" icon={Clock} iconVariant="orange" />
        <StatCard title="Disetujui" count={approvedCount} subtext="Pesanan aktif" icon={BadgeCheck} iconVariant="blue" subtextRightIcon={GoDotFill} subtextIconColor="#1B7EFF" />
        <StatCard title="Selesai" count={completedCount} subtext="Telah selesai" icon={CheckCheck} iconVariant="green" />
      </div>

      <div className={styles.cardContainer}>
        <OrderFilterBar showCreateButton={true} showDropdowns={true} onCreateClick={handleCreateOrder} />
        {paginatedData.length > 0 ? (
          <OrderTable data={paginatedData} onViewDetail={handleViewDetail} />
        ) : (
          <p style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>Belum ada pesanan.</p>
        )}
      </div>
      
      {totalPages > 1 && (
        <Pagination currentPage={currentPage} totalPages={totalPages} totalItems={orders.length} itemsPerPage={itemsPerPage} onPageChange={setCurrentPage} className={styles.paginationWrapper} />
      )}
    </div>
  );
}