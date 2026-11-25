import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import ProdukCard from '@/features/produk/components/view/ProdukCard/ProdukCard';
import ProdukFilterBar from '@/features/produk/components/view/ProdukFilterBar/ProdukFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';
import { JURUSAN_FILTERS } from '@/constants/filterOptions';
import styles from './ProdukCatalog.module.css';

export default function ProdukCatalog({ produk, filterOptions }) {
  const navigate = useNavigate();
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [activeChip, setActiveChip] = useState('Rekomendasi');
  const [searchValue, setSearchValue] = useState('');

  const handleReset = () => {
    setSelectedFilters([]);
    setActiveChip('Rekomendasi');
    setSearchValue('');
  };

  const filteredProduk = produk.filter((item) => {
    const selectedDepartments = selectedFilters.filter((id) =>
      filterOptions.some(
        (filter) =>
          filter.id === id &&
          JURUSAN_FILTERS.some((jurusan) => jurusan.id === id)
      )
    );

    const selectedStatuses = selectedFilters.filter((id) =>
      ['ready', 'pre_order'].includes(id)
    );

    const matchesDepartment =
      selectedDepartments.length === 0 ||
      selectedDepartments.includes(item.departmentId);

    const matchesStatus =
      selectedStatuses.length === 0 ||
      selectedStatuses.includes(
        /pre/i.test(item.availabilityStatus) ? 'pre_order' : 'ready'
      );

    const keyword = searchValue.toLowerCase().trim();

    const matchesSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.type.toLowerCase().includes(keyword);

    return matchesDepartment && matchesStatus && matchesSearch;
  });

  const sortedProduk = [...filteredProduk].sort((a, b) => {
    if (activeChip === 'Rekomendasi') {
      return Number(b.isRecommended) - Number(a.isRecommended);
    }

    if (activeChip === 'Terbaru') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    return 0;
  });

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(sortedProduk, 9);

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

      <ProdukFilterBar
        totalProduk={totalItems}
        filterOptions={filterOptions}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
        activeChip={activeChip}
        onChipChange={setActiveChip}
        searchValue={searchValue}
        onSearchChange={(value) => setSearchValue(value)}
        onReset={handleReset}
      />

      <div className={styles.produkGrid}>
        {paginatedData.map((item) => (
          <ProdukCard key={item.id} item={item} />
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
