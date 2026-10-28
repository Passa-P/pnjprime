import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes.constants';
import CatalogSubmissionFilterBar from '@/features/catalogSubmissions/components/CatalogSubmissionFilterBar/CatalogSubmissionFilterBar';
import CatalogSubmissionTable from '@/features/catalogSubmissions/components/CatalogSubmissionTable/CatalogSubmissionTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';

import { MOCK_CATALOG_VERIFICATION } from './catalogVerificationData';

import styles from './CatalogVerificationHistory.module.css';

export default function CatalogVerificationHistory() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const navigate = useNavigate();

  const handleViewDetail = (item) => {
    navigate(ROUTES.CATALOG_VERIFICATION_DETAIL.replace(':id', item.id));
  };

  // Filter Data
  const keyword = search.trim().toLowerCase();

  const filteredData = MOCK_CATALOG_VERIFICATION.filter((item) => {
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

  return (
    <main className={styles.container}>
      <section className={styles.mainCard}>
        <CatalogSubmissionFilterBar
          search={search}
          onSearchChange={handleSearchChange}
          activeCategory={category}
          onCategoryChange={handleCategoryChange}
          totalSubmissions={filteredData.length}
        />

        <CatalogSubmissionTable
          data={paginatedData}
          showDelete={true}
          onViewDetail={handleViewDetail}
          onDelete={(item) => console.log('Delete Clicked:', item)}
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
