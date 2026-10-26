import { useMemo, useState } from 'react';
import styles from './CatalogVerificationHistory.module.css';

import CatalogSubmissionFilterBar from '@/features/catalogSubmissions/components/CatalogSubmissionFilterBar/CatalogSubmissionFilterBar';
import CatalogSubmissionTable from '@/features/catalogSubmissions/components/CatalogSubmissionTable/CatalogSubmissionTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import { usePagination } from '@/hooks/usePagination';

import { MOCK_CATALOG_VERIFICATION } from './catalogVerificationData';

export default function CatalogVerificationHistory() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const filteredData = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return MOCK_CATALOG_VERIFICATION.filter((item) => {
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
          showDelete={true}
          onViewDetail={(item) => console.log('Detail verifikasi:', item)}
          onDelete={(item) => console.log('Hapus riwayat:', item)}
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