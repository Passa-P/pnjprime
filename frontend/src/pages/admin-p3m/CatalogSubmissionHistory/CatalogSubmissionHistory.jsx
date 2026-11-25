import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes.constants';
import useInView from '@/hooks/useInView';
import CatalogSubmissionHistorySkeleton from './CatalogSubmissionHistorySkeleton';
import CatalogSubmissionFilterBar from '@/features/catalogSubmissions/components/CatalogSubmissionFilterBar/CatalogSubmissionFilterBar';
import CatalogSubmissionTable from '@/features/catalogSubmissions/components/CatalogSubmissionTable/CatalogSubmissionTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';

import { MOCK_CATALOG_SUBMISSIONS } from './catalogSubmissionData';

import styles from './CatalogSubmissionHistory.module.css';

export default function CatalogSubmissionHistory() {
  const navigate = useNavigate();
  const tableRef = useRef(null);
  const [hasChangedPage, setHasChangedPage] = useState(false);
  const [hasChangedFilter, setHasChangedFilter] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const { ref: sectionRef, isInView } = useInView();

  const filterDelay = 0.1;
  const tableDelay = 0.3;
  const paginationDelay = 0.7;

  // Filter Data
  const keyword = search.trim().toLowerCase();

  const filteredData = MOCK_CATALOG_SUBMISSIONS.filter((item) => {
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
    setHasChangedFilter(true);
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    onPageChange(1);
    setHasChangedFilter(true);
  };

  const handleViewDetail = (item) => {
    navigate(ROUTES.CATALOG_SUBMISSION_DETAIL.replace(':id', item.id));
  };

  return (
    <main className={styles.container} ref={sectionRef}>
      <section className={styles.mainCard}>
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: `${filterDelay}s` }}
        >
          <CatalogSubmissionFilterBar
            search={search}
            onSearchChange={handleSearchChange}
            activeCategory={category}
            onCategoryChange={handleCategoryChange}
            totalSubmissions={filteredData.length}
          />
        </div>

        {paginatedData.length > 0 ? (
          <div
            ref={tableRef}
            className={`${styles.animationItem} ${styles.tableWrapper} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{ animationDelay: `${tableDelay}s` }}
          >
            <CatalogSubmissionTable
              data={paginatedData}
              showDelete={true}
              onViewDetail={handleViewDetail}
              onDelete={(item) => console.log('Delete Clicked:', item)}
              isInView={isInView}
              animationDelay={
                hasChangedPage || hasChangedFilter ? 0 : tableDelay + 0.3
              }
            />
          </div>
        ) : (
          <div
            className={`${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{ animationDelay: `${tableDelay}s` }}
          >
            <p style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
              Belum ada riwayat pengajuan katalog.
            </p>
          </div>
        )}
      </section>

      <div
        className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: `${paginationDelay}s` }}
      >
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={10}
          className={styles.paginationWrapper}
          onPageChange={(page) => {
            setHasChangedPage(true);
            onPageChange(page);

            requestAnimationFrame(() => {
              tableRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              });
            });
          }}
        />
      </div>
    </main>
  );
}
