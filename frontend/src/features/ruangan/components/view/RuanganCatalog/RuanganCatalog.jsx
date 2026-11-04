import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import RuanganCard from '../RuanganCard/RuanganCard';
import RuanganFilterBar from '../RuanganFilterBar/RuanganFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

import mockRuangan from '@/features/ruangan/data/mockRuangan';
import { RUANGAN_FILTERS } from '@/constants/filterOptions';

import styles from './RuanganCatalog.module.css';

export default function ProdukCatalog() {
  const navigate = useNavigate();
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [activeChip, setActiveChip] = useState('Rekomendasi');
  const [searchValue, setSearchValue] = useState('');

  const filteredRuangan = mockRuangan.filter((ruangan) => {
    const selectedTypes = selectedFilters.filter((id) =>
      id.startsWith('jenis-ruangan-')
    );

    const selectedCapacities = selectedFilters.filter((id) =>
      id.startsWith('kapasitas-')
    );

    // Filter jenis ruangan
    const matchesType =
      selectedTypes.length === 0 || selectedTypes.includes(ruangan.typeId);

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
      ruangan.name.toLowerCase().includes(keyword) ||
      ruangan.type.toLowerCase().includes(keyword);

    return matchesType && matchesCapacity && matchesSearch;
  });

  const sortedRuangan = [...filteredRuangan].sort((a, b) => {
    if (activeChip === 'Rekomendasi') {
      return Number(b.isRecommended) - Number(a.isRecommended);
    }

    if (activeChip === 'Terbaru') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    return 0;
  });

  const handleReset = () => {
    setSelectedFilters([]);
    setActiveChip('Rekomendasi');
    setSearchValue('');
  };

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(sortedRuangan, 9);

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
