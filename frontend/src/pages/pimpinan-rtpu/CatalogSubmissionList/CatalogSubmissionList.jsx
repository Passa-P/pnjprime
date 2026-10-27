import { useState } from 'react';
import useAuth from '@/features/auth/hooks/useAuth';

import { ROLES } from '@/features/auth/constants/roles.constants';
import DashboardHero from '@/features/dashboard/components/DashboardHero/DashboardHero';
import CatalogSubmissionFilterBar from '@/features/catalogSubmissions/components/CatalogSubmissionFilterBar/CatalogSubmissionFilterBar';
import CatalogSubmissionTable from '@/features/catalogSubmissions/components/CatalogSubmissionTable/CatalogSubmissionTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';

import {
  SUBMISSION_HERO_CHIPS,
  MOCK_CATALOG_SUBMISSIONS,
} from './catalogSubmissionData';

import styles from './CatalogSubmissionList.module.css';

export default function CatalogSubmissionList() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const { user } = useAuth();
  const isPimpinanRTPU = user?.role === ROLES.PIMPINAN_RTPU;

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

    const matchesCategory = category === 'all' || item.category === category;

    return matchesSearch && matchesCategory;
  });

  // Pagination
  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(filteredData, 5);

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
      {isPimpinanRTPU && (
        <DashboardHero
          userName="Pimpinan RTPU"
          dateText="Senin, 7 September 2026"
          monitoringChips={SUBMISSION_HERO_CHIPS}
          variant="submission"
        />
      )}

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
          showDelete={false}
          onViewDetail={(item) => console.log('Detail Clicked:', item)}
        />
      </section>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={5}
        className={styles.paginationWrapper}
        onPageChange={onPageChange}
      />
    </main>
  );
}
