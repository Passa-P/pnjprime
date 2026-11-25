import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Package,
  Building2,
  Bookmark,
  PackageCheck,
  TriangleAlert,
  XCircle,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Frown,
  Bell,
} from 'lucide-react';

import StatCard from '@/components/ui/StatCard/StatCard';
import Card from '@/components/ui/Card/Card';
import OrderFilterBar from '@/features/order/components/OrderFilterBar/OrderFilterBar';
import ProdukCard from '@/features/produk/components/view/ProdukCard/ProdukCard';
import RuanganCard from '@/features/ruangan/components/view/RuanganCard/RuanganCard';
import JasaCard from '@/features/jasa/components/view/JasaCard/JasaCard';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';
import EditProdukModal from '@/features/produk/components/management/EditProdukModal/EditProdukModal';
import EditRuanganModal from '@/features/ruangan/components/management/EditRuanganModal/EditRuanganModal';
import EditJasaModal from '@/features/jasa/components/management/EditJasaModal/EditJasaModal';

import apiClient from '@/lib/apiClient';
import { ROUTES } from '@/constants/routes.constants';
import styles from './CatalogManagement.module.css';

// true  = hanya katalog yang diajukan user yang login
// false = semua katalog yang berstatus disetujui
const ONLY_MINE = true;
const LOW_STOCK_LIMIT = 10;

const API_ORIGIN = (
  import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
).replace(/\/api\/?$/, '');

const offerTypeOptions = [
  { value: 'produk', title: 'Produk', subtitle: 'Semua Produk Dijual, Disewakan', icon: Package },
  { value: 'ruangan', title: 'Ruangan', subtitle: 'Semua Ruangan', icon: Building2 },
  { value: 'jasa', title: 'Layanan Jasa', subtitle: 'Semua Layanan Jasa', icon: Bookmark },
];

const STATUS_LABEL = {
  menunggu_verifikasi: 'Menunggu Verifikasi',
  ditolak: 'Ditolak',
  revisi: 'Revisi',
};

const ID_KEY = { produk: 'id_produk', ruangan: 'id_ruangan', jasa: 'id_jasa' };
const ENDPOINT = { produk: '/produk', ruangan: '/ruangan', jasa: '/jasa' };

const formatRupiah = (v) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(v) || 0)}`;

const mediaUrl = (path) =>
  !path ? null : /^https?:/.test(path) ? path : `${API_ORIGIN}/${path.replace(/^\/+/, '')}`;

const firstImage = (item, placeholder) =>
  mediaUrl(item.medias?.find((m) => m.tipe_file === 'image')?.url_file) || placeholder;

// Badge kecil: jurusan + status kalau belum disetujui
const unitLabel = (item) => {
  const unit = item.user?.jurusan || 'PNJ';
  const status = STATUS_LABEL[item.status_verifikasi];
  return status ? `${unit} · ${status}` : unit;
};

const PLACEHOLDER = {
  produk: '/src/assets/images/produk-image.png',
  ruangan: '/src/assets/images/ruangan-image.png',
  jasa: '/src/assets/images/jasa-image.png',
};

const mapProdukRow = (p) => ({
  id: p.id_produk,
  name: p.nama_produk,
  type: p.jenis_produk || '-',
  category: p.jenis_produk || '-',
  department: unitLabel(p),
  location: '',
  price: formatRupiah(p.harga_produk),
  orders: '',
  description: p.deskripsi || '',
  image: firstImage(p, PLACEHOLDER.produk),
  availabilityStatus: p.status_ketersediaan || 'ready',
  offeringsType: p.tipe_transaksi === 'sewa' ? 'productBooking' : 'productOrder',
  _raw: p,
});

const mapRuanganRow = (r) => ({
  id: r.id_ruangan,
  name: r.nama_ruangan,
  type: r.jenis_ruangan || '-',
  category: r.lokasi || r.jenis_ruangan || '-',
  capacity: r.kapasitas ? `${r.kapasitas} orang` : '-',
  location: r.lokasi || '',
  price: formatRupiah(r.harga_sewa),
  orders: '',
  description: r.deskripsi || '',
  image: firstImage(r, PLACEHOLDER.ruangan),
  _raw: r,
});

const mapJasaRow = (j) => ({
  id: j.id_jasa,
  name: j.nama_jasa,
  type: j.jenis_jasa?.nama_jenis_jasa || '-',
  category: j.jenis_jasa?.nama_jenis_jasa || '-',
  status: j.ketersediaan || '',
  department: unitLabel(j),
  price: formatRupiah(j.harga_jasa),
  orders: '',
  description: j.deskripsi || '',
  image: firstImage(j, PLACEHOLDER.jasa),
  offeringsType: 'service',
  _raw: j,
});

const fetchList = async (path) => {
  const res = await apiClient.get(path, {
    params: { per_page: 100, ...(ONLY_MINE ? { mine: 1 } : {}) },
  });
  return res.data?.data?.data ?? [];
};

export default function CatalogManagement() {
  const navigate = useNavigate();

  const [selectedOfferType, setSelectedOfferType] = useState('produk');
  const [editingProduk, setEditingProduk] = useState(null);
  const [editingRuangan, setEditingRuangan] = useState(null);
  const [editingJasa, setEditingJasa] = useState(null);

  const [raw, setRaw] = useState({ produk: [], ruangan: [], jasa: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    status: 'all',
    jurusan: 'all',
    type: 'all',
    capacity: 'all',
  });

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const [produk, ruangan, jasa] = await Promise.all([
          fetchList('/produk'),
          fetchList('/ruangan'),
          fetchList('/jasa'),
        ]);
        if (!cancelled) setRaw({ produk, ruangan, jasa });
      } catch (err) {
        console.error('Gagal memuat katalog:', err.response?.data || err);
        if (!cancelled) setError('Gagal memuat data katalog.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  // ---- Statistik dari data nyata ----
  const stats = useMemo(() => {
    const now = new Date();
    const total = raw.produk.length + raw.ruangan.length + raw.jasa.length;

    const newThisMonth = raw.produk.filter((p) => {
      const d = new Date(p.created_at);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;

    const approved = raw.produk.filter((p) => p.status_verifikasi === 'disetujui');
    const ready = approved.filter(
      (p) => !/pre/i.test(p.status_ketersediaan || '') && Number(p.kuantitas) > 0
    ).length;
    const low = approved.filter(
      (p) => Number(p.kuantitas) > 0 && Number(p.kuantitas) <= LOW_STOCK_LIMIT
    ).length;
    const empty = approved.filter((p) => Number(p.kuantitas) === 0).length;

    return { total, newThisMonth, ready, low, empty };
  }, [raw]);

  // ---- Data yang ditampilkan (sudah dipetakan + dicari) ----
  const selectedData = useMemo(() => {
    const mapper = {
      produk: mapProdukRow,
      ruangan: mapRuanganRow,
      jasa: mapJasaRow,
    }[selectedOfferType];

    const keyword = String(filters.search || '').trim().toLowerCase();

    return (raw[selectedOfferType] || [])
      .map(mapper)
      .filter(
        (item) =>
          !keyword ||
          item.name?.toLowerCase().includes(keyword) ||
          item.category?.toLowerCase().includes(keyword)
      );
  }, [raw, selectedOfferType, filters.search]);

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(selectedData, 12);

  // ---- Hapus ----
  const handleDelete = async (item) => {
    if (!window.confirm(`Hapus "${item.name}"?`)) return;

    try {
      await apiClient.delete(`${ENDPOINT[selectedOfferType]}/${item.id}`);
      const idKey = ID_KEY[selectedOfferType];
      setRaw((prev) => ({
        ...prev,
        [selectedOfferType]: prev[selectedOfferType].filter((r) => r[idKey] !== item.id),
      }));
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menghapus data.');
    }
  };

  // ---- Setelah edit tersimpan: gantikan item lama dengan hasil server ----
  const handleSaved = (type) => (updated) => {
    const idKey = ID_KEY[type];
    setRaw((prev) => ({
      ...prev,
      [type]: prev[type].map((r) =>
        r[idKey] === updated[idKey] ? { ...r, ...updated } : r
      ),
    }));
  };

  return (
    <div className={styles.container}>
      <div className={styles.statGrid}>
        <StatCard
          variant="primary"
          title="Total Katalog Terdaftar"
          count={stats.total}
          subtext={`+${stats.newThisMonth} Produk baru bulan ini`}
          icon={Package}
          subtextLeftIcon={TrendingUp}
        />
        <StatCard
          title="Katalog Terjual"
          count={0}
          subtext="Produk terjual"
          icon={PackageCheck}
          iconVariant="blue"
          subtextLeftIcon={CheckCircle2}
        />
        <StatCard
          title="Katalog Siap Jual"
          count={stats.ready}
          subtext="Produk Siap"
          icon={PackageCheck}
          iconVariant="green"
          subtextLeftIcon={CheckCircle2}
        />
        <StatCard
          title="Stok Menipis"
          count={stats.low}
          subtext="Perlu restok"
          icon={TriangleAlert}
          iconVariant="orange"
          subtextLeftIcon={AlertCircle}
          subtextIconColor="#FF0000"
        />
        <StatCard
          title="Katalog Habis"
          count={stats.empty}
          subtext="Yah abis"
          icon={XCircle}
          iconVariant="red"
          subtextLeftIcon={Frown}
        />
      </div>

      {stats.low > 0 && (
        <Card variant="blueTinted" className={styles.noticeCard}>
          <Bell size={18} className={styles.noticeIcon} />
          <span className={styles.noticeText}>
            <strong>Perhatian :</strong> {stats.low} Produk dengan stok menipis
            (segera restok Produk)
          </span>
        </Card>
      )}

      <div className={styles.cardContainer}>
        <OrderFilterBar
          showCreateButton={true}
          createButtonLabel="Tambah Produk Baru"
          showRadioCards={true}
          radioOptions={offerTypeOptions}
          selectedRadioValue={selectedOfferType}
          onRadioChange={setSelectedOfferType}
          showDropdowns={true}
          variant="catalog"
          onCreateClick={() => navigate(ROUTES.CATALOG_SUBMISSION)}
          onFilterChange={setFilters}
        />

        {loading ? (
          <p style={{ padding: '2rem', textAlign: 'center' }}>Memuat katalog...</p>
        ) : error ? (
          <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</p>
        ) : paginatedData.length === 0 ? (
          <p style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
            Belum ada katalog yang diajukan.
          </p>
        ) : (
          <div className={styles.produkGrid}>
            {paginatedData.map((item) =>
              selectedOfferType === 'ruangan' ? (
                <RuanganCard
                  key={item.id}
                  item={item}
                  isAdmin={true}
                  onEdit={(r) => setEditingRuangan(r)}
                  onDelete={handleDelete}
                />
              ) : selectedOfferType === 'jasa' ? (
                <JasaCard
                  key={item.id}
                  item={item}
                  isAdmin={true}
                  onEdit={(j) => setEditingJasa(j)}
                  onDelete={handleDelete}
                />
              ) : (
                <ProdukCard
                  key={item.id}
                  item={item}
                  isAdmin={true}
                  onEdit={(p) => setEditingProduk(p)}
                  onDelete={handleDelete}
                />
              )
            )}
          </div>
        )}
      </div>

      {editingProduk && (
        <EditProdukModal
          item={editingProduk}
          onClose={() => setEditingProduk(null)}
          onSaved={handleSaved('produk')}
        />
      )}

      {editingRuangan && (
        <EditRuanganModal
          item={editingRuangan}
          onClose={() => setEditingRuangan(null)}
          onSaved={handleSaved('ruangan')}
        />
      )}

      {editingJasa && (
        <EditJasaModal 
          item={editingJasa} 
          onClose={() => setEditingJasa(null)} 
          onSaved={handleSaved('jasa')} 
        />
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={12}
          onPageChange={onPageChange}
          className={styles.paginationWrapper}
        />
      )}
    </div>
  );
}