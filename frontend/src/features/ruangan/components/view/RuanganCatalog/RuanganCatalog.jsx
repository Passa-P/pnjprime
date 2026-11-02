import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import RuanganCard from '../RuanganCard/RuanganCard';
import RuanganFilterBar from '../RuanganFilterBar/RuanganFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

import mockRuangan from '@/features/ruangan/data/mockRuangan';
import { JURUSAN_FILTERS } from '@/constants/filterOptions';

import styles from './RuanganCatalog.module.css';

export default function ProdukCatalog() {
  const navigate = useNavigate();
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [activeChip, setActiveChip] = useState('Rekomendasi');
  const [searchValue, setSearchValue] = useState('');

  const handleReset = () => {
    setSelectedFilters([]);
    setActiveChip('Rekomendasi');
    setSearchValue('');
  };

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(mockRuangan, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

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
        filterOptions={JURUSAN_FILTERS}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
        activeChip={activeChip}
        onChipChange={setActiveChip}
        searchValue={searchValue}
        onSearchChange={(value) => setSearchValue(value)}
        onReset={handleReset}
      />

      <div className={styles.ruanganGrid}>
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
