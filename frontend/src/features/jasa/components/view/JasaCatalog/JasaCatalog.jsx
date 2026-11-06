import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import JasaCard from '../JasaCard/JasaCard';
import JasaFilterBar from '../JasaFilterBar/JasaFilterBar'; // Pakai FilterBar Jasa asli lo
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

// 👇 IMPORT API DATABASE
import useCatalogList from '@/features/catalog/hooks/useCatalogList';
import { getServicesApi } from '@/features/catalog/services/catalogService';
import { JASA_FILTERS } from '@/constants/filterOptions';

import styles from './JasaCatalog.module.css';

export default function JasaCatalog() {
  const navigate = useNavigate();
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [activeChip, setActiveChip] = useState('Rekomendasi');
  const [searchValue, setSearchValue] = useState('');

  // 👇 1. TARIK DATA DARI API
  const { items: dataJasa, loading, error } = useCatalogList(getServicesApi);

  const handleReset = () => {
    setSelectedFilters([]);
    setActiveChip('Rekomendasi');
    setSearchValue('');
  };

  // 👇 2. LOGIKA FILTER (Pakai dataJasa dari API)
  const selectedTypes = selectedFilters.filter((id) =>
    ['pengujian', 'konsultasi'].includes(id)
  );

  const selectedStatuses = selectedFilters.filter((id) =>
    ['active', 'inactive'].includes(id)
  );

  const filteredJasa = (dataJasa || []).filter((item) => {
    // Filter Tipe
    const matchesType =
      selectedTypes.length === 0 || selectedTypes.includes(item.type?.toLowerCase());

    // Filter Status (sesuaikan dengan field status/ketersediaan di DB lo)
    const isActive = item.status?.toLowerCase() === 'aktif' || item.statusKetersediaan === 'ready';
    const matchesStatus =
      selectedStatuses.length === 0 ||
      selectedStatuses.includes(isActive ? 'active' : 'inactive');

    // Filter Search
    const keyword = searchValue.toLowerCase().trim();
    const matchesSearch =
      item.name?.toLowerCase().includes(keyword) ||
      item.category?.toLowerCase().includes(keyword) ||
      item.type?.toLowerCase().includes(keyword);

    return matchesType && matchesStatus && matchesSearch;
  });

  // 👇 3. SORTING
  const sortedJasa = [...filteredJasa].sort((a, b) => {
    if (activeChip === 'Rekomendasi') {
      // Sort by jumlah pesanan (karena DB lo belum tentu ada isRecommended)
      return (parseInt(b.orders) || 0) - (parseInt(a.orders) || 0);
    }

    if (activeChip === 'Terbaru') {
      // Sort by ID terbesar sebagai pengganti createdAt
      return b.id - a.id;
    }

    return 0;
  });

  // 👇 4. PAGINATION
  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(sortedJasa, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // 👇 5. TAMPILAN LOADING & ERROR
  if (loading) return <div style={{ textAlign: 'center', padding: '5rem' }}>Memuat data jasa...</div>;
  if (error) return <div style={{ textAlign: 'center', padding: '5rem', color: 'red' }}>{error}</div>;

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

      <JasaFilterBar
        totalJasa={totalItems}
        filterOptions={JASA_FILTERS}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
        activeChip={activeChip}
        onChipChange={setActiveChip}
        searchValue={searchValue}
        onSearchChange={(value) => setSearchValue(value)}
        onReset={handleReset}
      />

      <div className={styles.jasaGrid}>
        {/* 👇 RENDER DATA DARI DATABASE */}
        {paginatedData.length > 0 ? (
          paginatedData.map((item) => (
            <JasaCard key={item.id} item={item} />
          ))
        ) : (
          <p style={{ textAlign: 'center', gridColumn: '1 / -1', marginTop: '2rem' }}>Jasa tidak ditemukan.</p>
        )}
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