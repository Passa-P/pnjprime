import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import JasaCard from '../JasaCard/JasaCard';
import JasaFilterBar from '../JasaFilterBar/JasaFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

import mockJasa from '@/features/jasa/data/mockJasa';
import { JASA_FILTERS } from '@/constants/filterOptions';

import styles from './JasaCatalog.module.css';

export default function JasaCatalog() {
  const navigate = useNavigate();
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [activeChip, setActiveChip] = useState('Rekomendasi');
  const [searchValue, setSearchValue] = useState('');

  const handleReset = () => {
    setSelectedFilters([]);
    setActiveChip('Rekomendasi');
    setSearchValue('');
  };

  // Memisahkan filter jenis jasa dan status jasa
  const selectedTypes = selectedFilters.filter((id) =>
    ['pengujian', 'konsultasi'].includes(id)
  );

  const selectedStatuses = selectedFilters.filter((id) =>
    ['active', 'inactive'].includes(id)
  );

  // Filter jasa
  const filteredJasa = mockJasa.filter((item) => {
    const matchesType =
      selectedTypes.length === 0 || selectedTypes.includes(item.type);

    const matchesStatus =
      selectedStatuses.length === 0 ||
      selectedStatuses.includes(item.isActive ? 'active' : 'inactive');

    const keyword = searchValue.toLowerCase().trim();

    const matchesSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.category.toLowerCase().includes(keyword) ||
      item.type.toLowerCase().includes(keyword);

    return matchesType && matchesStatus && matchesSearch;
  });

  // Sorting jasa
  const sortedJasa = [...filteredJasa].sort((a, b) => {
    if (activeChip === 'Rekomendasi') {
      return Number(b.isRecommended) - Number(a.isRecommended);
    }

    if (activeChip === 'Terbaru') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    return 0;
  });

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(sortedJasa, 9);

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
        {paginatedData.map((item) => (
          <JasaCard key={item.id} item={item} />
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
