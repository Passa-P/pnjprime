import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import RuanganCard from '../RuanganCard/RuanganCard';
import RuanganFilterBar from '../RuanganFilterBar/RuanganFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

// 👇 GANTI IMPORT DUMMY DENGAN IMPORT API DATABASE
import useCatalogList from '@/features/catalog/hooks/useCatalogList';
import { getRoomsApi } from '@/features/catalog/services/catalogService';

import { RUANGAN_FILTERS } from '@/constants/filterOptions';

import styles from './RuanganCatalog.module.css';

export default function RuanganCatalog() {
  const navigate = useNavigate();
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [activeChip, setActiveChip] = useState('Rekomendasi');
  const [searchValue, setSearchValue] = useState('');

  // 👇 1. TARIK DATA DARI DATABASE
  const { items: ruanganData, loading, error } = useCatalogList(getRoomsApi);

  // 👇 2. LOGIKA FILTER (Tetap dipertahankan, tapi pakai data dari API)
  const filteredRuangan = (ruanganData || []).filter((ruangan) => {
    const selectedTypes = selectedFilters.filter((id) =>
      id.startsWith('jenis-ruangan-')
    );

    const selectedCapacities = selectedFilters.filter((id) =>
      id.startsWith('kapasitas-')
    );

    // Filter jenis ruangan (pastikan properti typeId atau type ada di API)
    const matchesType =
      selectedTypes.length === 0 || selectedTypes.includes(ruangan.typeId || ruangan.type);

    // Filter kapasitas
    const matchesCapacity =
      selectedCapacities.length === 0 ||
      selectedCapacities.some((id) => {
        switch (id) {
          case 'kapasitas-30-50':
            return ruangan.capacity >= 30 && ruangan.capacity <= 50;

          case 'kapasitas-51-100':
            return ruangan.capacity >= 51 && ruangan.capacity <= 100;

          case 'kapasitas-101-plus':
            return ruangan.capacity > 100;

          default:
            return false;
        }
      });

    // Filter pencarian
    const keyword = searchValue.toLowerCase().trim();

    const matchesSearch =
      ruangan.name?.toLowerCase().includes(keyword) ||
      ruangan.type?.toLowerCase().includes(keyword);

    return matchesType && matchesCapacity && matchesSearch;
  });

  // Logika Sorting
  const sortedRuangan = [...filteredRuangan].sort((a, b) => {
    if (activeChip === 'Rekomendasi') {
      return Number(b.isRecommended) - Number(a.isRecommended);
    }

    if (activeChip === 'Terbaru') {
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    }

    return 0;
  });

  const handleReset = () => {
    setSelectedFilters([]);
    setActiveChip('Rekomendasi');
    setSearchValue('');
  };

  // Pagination
  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(sortedRuangan, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // 👇 3. TAMPILAN LOADING & ERROR
  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>Memuat data ruangan...</div>;
  }

  if (error) {
    return <div style={{ textAlign: 'center', padding: '4rem', color: 'red' }}>{error}</div>;
  }

  return (
    <section className={styles.catalogContainer}>
      <button
        type="button"
        className={styles.backBtn}
        onClick={() => navigate(ROUTES.HOME)}
      >
        <ArrowLeft size={16} />
        Kembali ke beranda
      </button>

      <RuanganFilterBar
        totalRuangan={totalItems}
        filterOptions={RUANGAN_FILTERS}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
        activeChip={activeChip}
        onChipChange={setActiveChip}
        searchValue={searchValue}
        onSearchChange={(value) => setSearchValue(value)}
        onReset={handleReset}
      />

      <div className={styles.ruanganGrid}>
        {/* 👇 DATA DARI DATABASE RENDER KE SINI */}
        {paginatedData.map((item) => (
          <RuanganCard key={item.id} item={item} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className={styles.paginationWrapper}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={9}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </section>
  );
}