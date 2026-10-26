import { useMemo, useState } from 'react';
import styles from './CatalogSubmissionList.module.css';

import DashboardHero from '@/features/dashboard/components/DashboardHero/DashboardHero';
import CatalogSubmissionFilterBar from '@/features/catalogSubmissions/components/CatalogSubmissionFilterBar/CatalogSubmissionFilterBar';
import CatalogSubmissionTable from '@/features/catalogSubmissions/components/CatalogSubmissionTable/CatalogSubmissionTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import { usePagination } from '@/hooks/usePagination';

import {
  MOCK_CATALOG_SUBMISSIONS,
  SUBMISSION_HERO_CHIPS,
} from './catalogSubmissionData';

export default function CatalogSubmissionList() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const filteredData = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return MOCK_CATALOG_SUBMISSIONS.filter((item) => {
      const matchesSearch =
        String(item.title ?? '').toLowerCase().includes(keyword) ||
        String(item.noProduk ?? '').toLowerCase().includes(keyword);

      const matchesCategory =
        category === 'all' ||
        String(item.category ?? item.kategori ?? '').toLowerCase() ===
          category.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const {
    paginatedData,
    currentPage,
    totalPages,
    setCurrentPage,
  } = usePagination(filteredData, 10);

  return (
    <main className={styles.container}>
      <DashboardHero
        userName="Pimpinan RTPU"
        dateText="Senin, 7 September 2026"
        monitoringChips={SUBMISSION_HERO_CHIPS}
        variant="submission"
      />

      <section className={styles.mainCard}>
        <CatalogSubmissionFilterBar
          search={search}
          onSearchChange={(value) => {
            setSearch(value);
            setCurrentPage(1);
          }}
          category={category}
          onCategoryChange={(value) => {
            setCategory(value);
            setCurrentPage(1);
          }}
        />

        <CatalogSubmissionTable
          data={paginatedData}
          showDelete={false}
          onViewDetail={(item) => console.log('Detail pengajuan:', item)}
        />
      </section>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredData.length}
        itemsPerPage={10}
        onPageChange={setCurrentPage}
      />
    </main>
  );
}