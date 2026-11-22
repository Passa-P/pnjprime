import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes.constants';
import SoldCatalogFilterBar from '@/features/catalog/components/SoldCatalogFilterBar/SoldCatalogFilterBar';
import SoldCatalogTable from '@/features/catalog/components/SoldCatalogTable/SoldCatalogTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';

import { MOCK_SOLD_CATALOG } from './soldCatalogData';

import styles from './SoldCatalog.module.css';

export default function SoldCatalog() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  // Filter Data
  const keyword = search.trim().toLowerCase();

  const filteredData = MOCK_SOLD_CATALOG.filter((item) => {
    const matchesSearch =
      String(item.title ?? '')
        .toLowerCase()
        .includes(keyword) ||
      String(item.noProduk ?? '')
        .toLowerCase()
        .includes(keyword);

    const matchesCategory =
      category === 'all' ||
      String(item.category ?? item.kategori ?? '').toLowerCase() ===
        category.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  // Total Akumulasi Terjual
  const totalSold = filteredData.reduce(
    (sum, item) => sum + (Number(item.soldCount) || 0),
    0
  );

  // Pagination
  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(filteredData, 10);

  // Filter Handlers
  const handleSearchChange = (value) => {
    setSearch(value);
    onPageChange(1);
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    onPageChange(1);
  };

  const handleViewCatalog = (item) => {
    // Sesuaikan dengan nama konstanta route detail katalog di routes.constants.js
    const targetRoute = ROUTES.CATALOG_DETAIL || '/katalog/:id';
    navigate(targetRoute.replace(':id', item.id));
  };

  return (
    <main className={styles.container}>
      <section className={styles.mainCard}>
        <SoldCatalogFilterBar
          search={search}
          onSearchChange={handleSearchChange}
          activeCategory={category}
          onCategoryChange={handleCategoryChange}
          totalSold={totalSold}
        />
        <SoldCatalogTable
          data={paginatedData}
          onViewCatalog={handleViewCatalog}
        />
      </section>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={10}
        className={styles.paginationWrapper}
        onPageChange={onPageChange}
      />
    </main>
  );
}