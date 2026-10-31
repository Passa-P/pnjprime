import { useState } from 'react';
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
import ProdukCard from '@/features/produk/components/shared/ProdukCard/ProdukCard';
import RuanganCard from '@/features/ruangan/components/shared/RuanganCard/RuanganCard';
import JasaCard from '@/features/jasa/components/shared/JasaCard/JasaCard';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';
import EditProdukModal from '@/features/produk/components/management/EditProdukModal/EditProdukModal';
import EditRuanganModal from '@/features/ruangan/components/management/EditRuanganModal/EditRuanganModal';
import EditJasaModal from '@/features/jasa/components/management/EditJasaModal/EditJasaModal';

import bookingProduk from '@/features/produk/data/bookingProduk';
import mockRuangan from '@/features/ruangan/data/mockRuangan';
import mockJasa from '@/features/jasa/data/mockJasa';
import styles from './CatalogManagement.module.css';

const offerTypeOptions = [
  {
    value: 'produk',
    title: 'Produk',
    subtitle: 'Semua Produk Dijual, Disewakan',
    icon: Package,
  },
  {
    value: 'ruangan',
    title: 'Ruangan',
    subtitle: 'Semua Ruangan',
    icon: Building2,
  },
  {
    value: 'jasa',
    title: 'Layanan Jasa',
    subtitle: 'Semua Layanan Jasa',
    icon: Bookmark,
  },
];

export default function CatalogManagement() {
  const [selectedOfferType, setSelectedOfferType] = useState('produk');
  const [editingProduk, setEditingProduk] = useState(null);
  const [editingRuangan, setEditingRuangan] = useState(null);
  const [editingJasa, setEditingJasa] = useState(null);

  const catalogData = {
    produk: bookingProduk,
    ruangan: mockRuangan,
    jasa: mockJasa,
  };

  const selectedData = catalogData[selectedOfferType] ?? [];

  const handleSaveProduk = (updatedProduk) => {
    console.log('Produk Updated:', updatedProduk);
  };

  const handleSaveRuangan = (updatedRuangan) => {
    console.log('Ruangan Updated:', updatedRuangan);
  };

  const handleSaveJasa = (updatedJasa) => {
    console.log('Jasa Updated:', updatedJasa);
  };

  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    status: 'all',
    jurusan: 'all',
    type: 'all',
    capacity: 'all',
  });

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(selectedData, 12);

  return (
    <div className={styles.container}>
      <div className={styles.statGrid}>
        <StatCard
          variant="primary"
          title="Total Katalog Terdaftar"
          count={45}
          subtext="+16 Produk baru bulan ini"
          icon={Package}
          subtextLeftIcon={TrendingUp}
        />
        <StatCard
          title="Katalog Siap Jual"
          count={45}
          subtext="Produk Siap"
          icon={PackageCheck}
          iconVariant="green"
          subtextLeftIcon={CheckCircle2}
        />
        <StatCard
          title="Stok Menipis"
          count={10}
          subtext="Perlu restok"
          icon={TriangleAlert}
          iconVariant="orange"
          subtextLeftIcon={AlertCircle}
          subtextIconColor="#FF0000"
        />
        <StatCard
          title="Katalog Habis"
          count={0}
          subtext="Yah abis"
          icon={XCircle}
          iconVariant="red"
          subtextLeftIcon={Frown}
        />
      </div>

      <Card variant="blueTinted" className={styles.noticeCard}>
        <Bell size={18} className={styles.noticeIcon} />
        <span className={styles.noticeText}>
          <strong>Perhatian :</strong> 10 Produk dengan stok menipis (segera
          restok Produk)
        </span>
      </Card>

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
          onCreateClick={() => alert('Tambah Produk Baru')}
          onFilterChange={setFilters}
        />

        <div className={styles.produkGrid}>
          {paginatedData.map((item) =>
            selectedOfferType === 'ruangan' ? (
              <RuanganCard
                key={item.id}
                item={item}
                isAdmin={true}
                onEdit={(ruangan) => setEditingRuangan(ruangan)}
                onDelete={(prod) => console.log('Delete Ruangan', prod)}
              />
            ) : selectedOfferType === 'jasa' ? (
              <JasaCard
                key={item.id}
                item={item}
                isAdmin={true}
                onEdit={(jasa) => setEditingJasa(jasa)}
                onDelete={(prod) => console.log('Delete Jasa', prod)}
              />
            ) : (
              <ProdukCard
                key={item.id}
                item={item}
                isAdmin={true}
                onEdit={(prod) => setEditingProduk(prod)}
                onDelete={(prod) => console.log('Delete Produk', prod)}
              />
            )
          )}
        </div>
      </div>

      {editingProduk && (
        <EditProdukModal
          onClose={() => setEditingProduk(null)}
          onSave={handleSaveProduk}
        />
      )}

      {editingRuangan && (
        <EditRuanganModal
          onClose={() => setEditingRuangan(null)}
          onSave={handleSaveRuangan}
        />
      )}

      {editingJasa && (
        <EditJasaModal
          onClose={() => setEditingJasa(null)}
          onSave={handleSaveJasa}
        />
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={6}
          onPageChange={onPageChange}
          className={styles.paginationWrapper}
        />
      )}
    </div>
  );
}
