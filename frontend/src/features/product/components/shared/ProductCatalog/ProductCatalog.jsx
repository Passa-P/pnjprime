import { useEffect, useState } from 'react';

import ProductCard from '@/features/product/components/shared/ProductCard/ProductCard';
import ProductFilterBar from '@/features/product/components/shared/ProductFilterBar/ProductFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

import styles from './ProductCatalog.module.css';

export default function ProductCatalog({ products }) {
  const [selectedFilters, setSelectedFilters] = useState([]);

  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(products, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <section className={styles.catalogContainer}>
      <ProductFilterBar
        totalProducts={totalItems}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
      />

      <div className={styles.productGrid}>
        {paginatedData.map((item) => (
          <ProductCard key={item.id} item={item} />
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
