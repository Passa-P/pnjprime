import { useEffect, useState } from 'react';

import ProdukCard from '@/features/produk/components/shared/ProdukCard/ProdukCard';
import ProdukFilterBar from '@/features/produk/components/shared/ProdukFilterBar/ProdukFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

import styles from './ProdukCatalog.module.css';

export default function ProdukCatalog({ produk }) {
  const [selectedFilters, setSelectedFilters] = useState([]);

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(produk, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <section className={styles.catalogContainer}>
      <ProdukFilterBar
        totalProduk={totalItems}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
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
