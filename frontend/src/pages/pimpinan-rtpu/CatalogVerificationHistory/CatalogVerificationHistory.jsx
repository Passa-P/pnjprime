import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import useInView from '@/hooks/useInView';

import { ROUTES } from '@/constants/routes.constants';
import CatalogSubmissionFilterBar from '@/features/catalogSubmissions/components/CatalogSubmissionFilterBar/CatalogSubmissionFilterBar';
import CatalogSubmissionTable from '@/features/catalogSubmissions/components/CatalogSubmissionTable/CatalogSubmissionTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';

import { getPimpinanSubmissionsApi } from '@/features/catalogSubmissions/services/catalogSubmissionService';

import styles from './CatalogVerificationHistory.module.css';

export default function CatalogVerificationHistory() {
  const navigate = useNavigate();
  const tableRef = useRef(null);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    getPimpinanSubmissionsApi()
      .then(setSubmissions)
      .catch((err) =>
        console.error(
          'Gagal ambil riwayat verifikasi:',
          err.response?.data || err.message
        )
      );
  }, []);

  const [hasChangedPage, setHasChangedPage] = useState(false);
  const [hasChangedFilter, setHasChangedFilter] = useState(false);

  const { ref: sectionRef, isInView } = useInView();

  const filterDelay = 0.1;
  const tableDelay = 0.3;
  const paginationDelay = 0.7;

  const handleViewDetail = (item) => {
    navigate(ROUTES.CATALOG_VERIFICATION_DETAIL.replace(':id', item.id));
  };

  // Filter Data
  const keyword = search.trim().toLowerCase();

  const filteredData = submissions.filter((item) => {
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

  const scrollToTable = () => {
    requestAnimationFrame(() => {
      tableRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  return (
    <main ref={sectionRef} className={styles.container}>
      <section className={styles.mainCard}>
        {/* Filter */}
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: `${filterDelay}s` }}
        >
          <CatalogSubmissionFilterBar
            search={search}
            onSearchChange={handleSearchChange}
            searchPlaceholder="Cari riwayat verifikasi katalog"
            activeCategory={category}
            onCategoryChange={handleCategoryChange}
            totalSubmissions={filteredData.length}
          />
        </div>

        {/* Table */}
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
      </section>

      {/* Pagination */}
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
            scrollToTable();
          }}
        />
      </div>
    </main>
  );
}
