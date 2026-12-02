import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import useInView from '@/hooks/useInView';
import LayananVerificationHistorySkeleton from './LayananVerificationHistorySkeleton';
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

// Pre-order custom: harga ditentukan admin, belum ada tagihan
const isCustomProduk = (produk) =>
  /custom/i.test(String(produk?.status_ketersediaan ?? ''));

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

  const isCustomOrder =
    item.jenis_pengajuan === 'Produk' &&
    item.detail_produks?.some((d) => isCustomProduk(d.produk));
  const hasPayment =
    Boolean(item.pembayaran) &&
    (!isCustomOrder || Boolean(item.invoice_dikirim_at));

  let orderStatus = 'pending';
  if (['Disetujui', 'Diproses'].includes(item.status_pengajuan)) orderStatus = 'approved';
  if (item.status_pengajuan === 'Selesai') orderStatus = 'completed';
  if (['Dibatalkan', 'Ditolak'].includes(item.status_pengajuan)) orderStatus = 'cancelled';
  if (item.status_pengajuan === 'Menunggu Verifikasi Pembayaran') orderStatus = 'verifying';

  let paymentStatus = hasPayment ? 'waiting' : 'none';
  const statusBayar = item.pembayaran?.status_verifikasi;
  if (['Lunas', 'Terverifikasi', 'Disetujui'].includes(statusBayar)) paymentStatus = 'paid';
  else if (statusBayar === 'Dibatalkan') paymentStatus = 'failed';
  else if (statusBayar === 'Menunggu Verifikasi') paymentStatus = 'verifying';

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
    totalPrice: hasPayment ? formatRupiah(item.pembayaran?.jumlah_bayar || 0) : '-',
    orderStatus,
    paymentStatus,
    verificationStatus: item.status_pengajuan === 'Ditolak' ? 'rejected' : 'verified',
    canDownload: item.status_pengajuan !== 'Ditolak',
    canViewDetail: true,
  };
};

const filterRows = (
  rows,
  {
    category = 'all',
    search = '',
    verificationStatus = 'all',
  }
) => {
  let result = rows;

  // Filter kategori layanan
  if (category === 'ruangan') {
    result = result.filter((r) => r.layananType === 'ruanganBooking');
  } else if (category === 'produk') {
    result = result.filter(
      (r) =>
        r.layananType === 'produkOrder' ||
        r.layananType === 'produkBooking'
    );
  } else if (category === 'produk-pengujian') {
    result = result.filter((r) => r.layananType === 'produkPengujian');
  } else if (category === 'jasa') {
    result = result.filter((r) => r.layananType === 'jasa');
  }

  // Filter status verifikasi
  if (verificationStatus !== 'all') {
    result = result.filter(
      (r) => r.verificationStatus === verificationStatus
    );
  }

  // Search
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
  const tableRef = useRef(null);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ category: 'all', search: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [hasChangedPage, setHasChangedPage] = useState(false);
  const [hasChangedFilter, setHasChangedFilter] = useState(false);
  const { ref: sectionRef, isInView } = useInView();

  const filterDelay = 0.1;
  const tableDelay = 0.3;
  const paginationDelay = 0.7;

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

  const handleCategoryChange = (category) => {
    setFilters((prev) => ({ ...prev, category }));
    setCurrentPage(1);
    setHasChangedPage(false);
    setHasChangedFilter(true);
  };

  const handleFilterChange = (next) => {
    setFilters((prev) => ({ ...prev, ...next }));
    setCurrentPage(1);
    setHasChangedPage(false);
    setHasChangedFilter(true);
  };

  const handleViewDetail = (row) => {
    const destination = getOrderNavigation(row);
    if (!destination) return;

    navigate(destination.pathname, {
      state: { ...destination.state, orderId: row.id, isAdmin: true },
    });
  };

  if (loading)
    return <LayananVerificationHistorySkeleton />;
  if (error)
    return <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</p>;

  return (
    <div className={styles.container}>
      <div className={styles.cardContainer}>
        <div
          ref={sectionRef}
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: `${filterDelay}s` }}
        >
          <OrderFilterBar
            variant="adminVerificationHistory"
            categories={adminCategories}
            totalSubmission={filtered.length}
            onFilterChange={handleFilterChange}
            onCategoryChange={handleCategoryChange}
          />
        </div>

        {paginatedData.length > 0 ? (
          <div
            ref={tableRef}
            className={`${styles.animationItem} ${styles.tableWrapper} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{ animationDelay: `${tableDelay}s` }}
          >
            <LayananVerificationTable
              data={paginatedData}
              onViewDetail={handleViewDetail}
              isInView={isInView}
              animationDelay={
                hasChangedPage || hasChangedFilter ? 0 : tableDelay + 0.3
              }
            />
          </div>
        ) : (
          <div
            className={`${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{ animationDelay: `${tableDelay}s` }}
          >
            <p style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
              Belum ada riwayat verifikasi.
            </p>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: `${paginationDelay}s` }}
        >
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filtered.length}
            itemsPerPage={ITEMS_PER_PAGE}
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