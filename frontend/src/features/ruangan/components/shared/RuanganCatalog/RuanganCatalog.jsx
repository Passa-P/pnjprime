import { useEffect, useState } from 'react';

import RuanganCard from '../RuanganCard/RuanganCard';
import RuanganFilterBar from '../RuanganFilterBar/RuanganFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

import mockRuangan from '@/features/ruangan/data/mockRuangan';

import styles from './RuanganCatalog.module.css';

export default function RuanganCatalog() {
  const [selectedFilters, setSelectedFilters] = useState([]);

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(mockRuangan, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <section className={styles.catalogContainer}>
      <RuanganFilterBar
        totalRuangan={totalItems}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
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
