import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import LayananVerificationTable from '@/components/table/LayananVerificationTable/LayananVerificationTable';
import Pagination from '@/components/ui/Pagination/Pagination';

import { getAdminPengajuanApi } from '@/features/order/services/orderService';
import getOrderNavigation from '@/features/order/utils/orderNavigation';
import formatOrderNumber from '@/utils/formatOrderNumber';
import getMediaUrl from '@/utils/getMediaUrl';
import ruanganImg from '@/assets/images/ruangan-image.png';
import produkImg from '@/assets/images/produk-image.png';

import styles from './LayananVerificationHistory.module.css';

const adminCategories = [
  { id: 'all', label: 'Semua' },
  { id: 'ruangan', label: 'Ruangan' },
  { id: 'produk', label: 'Produk' },
  { id: 'testing', label: 'Produk Pengujian' },
];

const ITEMS_PER_PAGE = 5;

const formatRupiah = (value) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`;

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

const getProdukLayananType = (produk) =>
  String(produk?.tipe_transaksi ?? '').toLowerCase() === 'sewa'
    ? 'produkBooking'
    : 'produkOrder';

const mapRow = (item) => {
  let title = 'Pesanan Kustom';
  let image = produkImg;
  let location = '-';
  let schedule = '';
  let layananId = item.id_pengajuan;
  let layananType = 'produkOrder';

  if (item.jenis_pengajuan === 'Produk' && item.detail_produks?.length > 0) {
    const detail = item.detail_produks[0];
    title = detail.produk?.nama_produk || 'Produk';
    schedule = `Dipesan ${formatDate(item.created_at)}`;
    image = getMediaUrl(detail.produk?.medias?.[0]) || produkImg;
    layananId = detail.id_produk;
    layananType = getProdukLayananType(detail.produk);
  } else if (item.jenis_pengajuan === 'Ruangan' && item.detail_ruangans?.length > 0) {
    const detail = item.detail_ruangans[0];
    title = detail.ruangan?.nama_ruangan || 'Ruangan';
    location = detail.ruangan?.lokasi || '-';
    image = getMediaUrl(detail.ruangan?.medias?.[0]) || ruanganImg;
    schedule = `${formatDate(detail.tanggal_mulai)} - ${formatDate(detail.tanggal_selesai)}`;
    layananId = detail.id_ruangan;
    layananType = 'ruanganBooking';
  }

  let orderStatus = 'pending';
  if (['Disetujui', 'Diproses'].includes(item.status_pengajuan)) orderStatus = 'approved';
  if (item.status_pengajuan === 'Selesai') orderStatus = 'completed';
  if (['Dibatalkan', 'Ditolak'].includes(item.status_pengajuan)) orderStatus = 'cancelled';

  let paymentStatus = 'waiting';
  const statusBayar = item.pembayaran?.status_verifikasi;
  if (['Lunas', 'Terverifikasi', 'Disetujui'].includes(statusBayar)) paymentStatus = 'paid';
  else if (statusBayar === 'Dibatalkan') paymentStatus = 'failed';

  return {
    id: item.id_pengajuan,
    layananType,
    layananId,
    bookingNo: item.nomor_booking || formatOrderNumber(item.id_pengajuan, item.created_at),
    customerName: item.user?.nama_user || '-',
    title,
    location,
    image,
    schedule,
    totalPrice: formatRupiah(item.pembayaran?.jumlah_bayar || 0),
    orderStatus,
    paymentStatus,
    verificationStatus: item.status_pengajuan === 'Ditolak' ? 'rejected' : 'verified',
    canDownload: item.status_pengajuan !== 'Ditolak',
    canViewDetail: true,
  };
};

const filterRows = (rows, { category = 'all', search = '' }) => {
  let result = rows;

  if (category === 'ruangan') result = result.filter((r) => r.layananType === 'ruanganBooking');
  if (category === 'produk') result = result.filter((r) => r.layananType === 'produkOrder');
  if (category === 'testing') result = result.filter((r) => r.layananType === 'produkBooking');

  const q = String(search).trim().toLowerCase();
  if (q) {
    result = result.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        String(r.bookingNo).toLowerCase().includes(q) ||
        r.customerName.toLowerCase().includes(q)
    );
  }
  return result;
};

export default function LayananVerificationHistory() {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ category: 'all', search: '' });
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    getAdminPengajuanApi({ status: 'Disetujui,Diproses,Selesai,Ditolak' })
      .then((data) => setRows(data.map(mapRow)))
      .catch((err) => setError(err.message || 'Gagal memuat riwayat verifikasi'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => filterRows(rows, filters), [rows, filters]);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages, currentPage]);

  const paginatedData = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleViewDetail = (row) => {
    const destination = getOrderNavigation(row);
    if (!destination) return;

    navigate(destination.pathname, {
      state: { ...destination.state, orderId: row.id, isAdmin: true },
    });
  };

  if (loading)
    return <p style={{ padding: '2rem', textAlign: 'center' }}>Memuat riwayat...</p>;
  if (error)
    return <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</p>;

  return (
    <div className={styles.container}>
      <div className={styles.cardContainer}>
        <OrderFilterBar
          variant="adminVerificationHistory"
          categories={adminCategories}
          totalSubmission={filtered.length}
          onFilterChange={(next) => {
            setFilters(next);
            setCurrentPage(1);
          }}
        />

        {paginatedData.length > 0 ? (
          <LayananVerificationTable data={paginatedData} onViewDetail={handleViewDetail} />
        ) : (
          <p style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
            Belum ada riwayat verifikasi.
          </p>
        )}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filtered.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
          className={styles.paginationWrapper}
        />
      )}
    </div>
  );
}