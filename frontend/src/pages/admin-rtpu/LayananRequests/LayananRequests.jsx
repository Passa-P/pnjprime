import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import OrderTable from '@/components/table/OrderTable/OrderTable';
import Pagination from '@/components/ui/Pagination/Pagination';

import getOrderNavigation from '@/features/order/utils/orderNavigation';
import { getAdminPengajuanApi } from '@/features/order/services/orderService';
import ruanganImg from '@/assets/images/ruangan-image.png';
import produkImg from '@/assets/images/produk-image.png';

import styles from './LayananRequests.module.css';

const adminCategories = [
  { id: 'all', label: 'Semua' },
  { id: 'ruangan', label: 'Ruangan' },
  { id: 'produk', label: 'Produk' },
  { id: 'testing', label: 'Produk Pengujian' },
];

const formatRupiah = (value) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`;

const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
};

export default function LayananRequests() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Paginasi manual
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    getAdminPengajuanApi()
      .then((data) => {
        const mappedData = data.map((item) => {
          const isProduk = item.jenis_pengajuan === 'Produk';
          const isRuangan = item.jenis_pengajuan === 'Ruangan';
          
          let title = 'Pesanan Kustom';
          let image = produkImg;
          let location = '-';
          let schedule = '';
          
          // 👇 AMBIL ID PRODUK / RUANGAN ASLI 👇
          let originalLayananId = item.id_pengajuan; 

          if (isProduk && item.detail_produks?.length > 0) {
            title = item.detail_produks[0].produk?.nama_produk || 'Produk';
            schedule = `Dipesan ${formatDate(item.created_at)}`;
            originalLayananId = item.detail_produks[0].id_produk; // Gunakan ID Produk asli
          } else if (isRuangan && item.detail_ruangans?.length > 0) {
            title = item.detail_ruangans[0].ruangan?.nama_ruangan || 'Ruangan';
            location = item.detail_ruangans[0].ruangan?.lokasi || '-';
            image = ruanganImg;
            schedule = `${formatDate(item.detail_ruangans[0].tanggal_mulai)} - ${formatDate(item.detail_ruangans[0].tanggal_selesai)}`;
            originalLayananId = item.detail_ruangans[0].id_ruangan; // Gunakan ID Ruangan asli
          }

          // Mapping Status
          let orderStatus = 'pending';
          if (item.status_pengajuan === 'Disetujui' || item.status_pengajuan === 'Diproses') orderStatus = 'approved';
          if (item.status_pengajuan === 'Selesai') orderStatus = 'completed';
          if (item.status_pengajuan === 'Dibatalkan' || item.status_pengajuan === 'Ditolak') orderStatus = 'cancelled';

          let paymentStatus = 'waiting';
          if (
            item.pembayaran?.status_verifikasi === 'Lunas' || 
            item.pembayaran?.status_verifikasi === 'Terverifikasi' ||
            item.pembayaran?.status_verifikasi === 'Disetujui'
          ) {
            paymentStatus = 'paid';
          } else if (item.pembayaran?.status_verifikasi === 'Dibatalkan') {
            paymentStatus = 'failed';
          }

          return {
            id: item.id_pengajuan, // ID Pengajuan
            layananType: isProduk ? 'produkOrder' : 'ruanganBooking',
            layananId: originalLayananId, // 👈 Kirim ID Produk Asli untuk navigasi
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
            canViewDetail: true,
          };
        });

        setRequests(mappedData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Gagal memuat data pengajuan');
        setLoading(false);
      });
  }, []);

  const totalPages = Math.ceil(requests.length / itemsPerPage);
  const paginatedData = requests.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);


  const handleViewDetail = (row) => {
    const destination = getOrderNavigation(row);
    if (!destination) return;

    // 👇 ADMIN: Mengirim flag isAdmin dan ID Pengajuan 👇
    navigate(destination.pathname, {
      state: {
        ...destination.state,
        isAdmin: true,
        pengajuanId: row.id, // row.id adalah ID Pengajuan (PRJ)
      },
    });
  };

  if (loading) return <p style={{ padding: '2rem', textAlign: 'center' }}>Memuat permohonan...</p>;
  if (error) return <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</p>;

  return (
    <div className={styles.container}>
      <div className={styles.cardContainer}>
        <OrderFilterBar
          variant="adminVerification"
          categories={adminCategories}
          totalSubmission={requests.length}
        />

        {paginatedData.length > 0 ? (
          <OrderTable data={paginatedData} onViewDetail={handleViewDetail} />
        ) : (
          <p style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>Belum ada pengajuan.</p>
        )}
      </div>
      
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={requests.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          className={styles.paginationWrapper}
        />
      )}
    </div>
  );
}