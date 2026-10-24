import { useEffect, useState } from 'react';

import JasaCard from '../JasaCard/JasaCard';
import JasaFilterBar from '../JasaFilterBar/JasaFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

import mockJasa from '@/features/jasa/data/mockJasa';

import styles from './JasaCatalog.module.css';

export default function JasaCatalog() {
  const [selectedFilters, setSelectedFilters] = useState([]);

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(mockJasa, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <section className={styles.catalogContainer}>
      <JasaFilterBar
        totalJasa={totalItems}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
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
