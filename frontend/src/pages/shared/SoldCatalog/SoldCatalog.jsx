import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROLES } from '@/features/auth/constants/roles.constants';
import { ROUTES } from '@/constants/routes.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import useInView from '@/hooks/useInView';
import SoldCatalogFilterBar from '@/features/catalog/components/SoldCatalogFilterBar/SoldCatalogFilterBar';
import SoldCatalogTable from '@/features/catalog/components/SoldCatalogTable/SoldCatalogTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';

import { MOCK_SOLD_CATALOG } from './soldCatalogData';

import styles from './SoldCatalog.module.css';

export default function SoldCatalog() {
  const { user } = useAuth();
  const isAdminRTPU = user?.role === ROLES.ADMIN_RTPU;
  const navigate = useNavigate();
  const tableRef = useRef(null);
  const [source, setSource] = useState('');
  const [hasChangedPage, setHasChangedPage] = useState(false);
  const [hasChangedFilter, setHasChangedFilter] = useState(false);

  const { ref: sectionRef, isInView } = useInView();

  const filterDelay = 0.1;
  const tableDelay = 0.3;
  const paginationDelay = 0.7;

  const scrollToTable = () => {
    requestAnimationFrame(() => {
      tableRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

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

    const matchesSource =
      !isAdminRTPU ||
      !source ||
      String(item.sourceCatalog ?? '').toLowerCase() === source.toLowerCase();

    return matchesSearch && matchesCategory && matchesSource;
  });

  const handleResetFilters = () => {
    setSearch('');
    setCategory('all');
    setSource('');
    onPageChange(1);
    setHasChangedFilter(true);
  };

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
    setHasChangedFilter(true);
    scrollToTable();
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    onPageChange(1);
    setHasChangedFilter(true);
    scrollToTable();
  };

  const handleViewCatalog = (item) => {
    // Sesuaikan dengan nama konstanta route detail katalog di routes.constants.js
    const targetRoute = ROUTES.CATALOG_DETAIL || '/katalog/:id';
    navigate(targetRoute.replace(':id', item.id));
  };

  return (
    <main ref={sectionRef} className={styles.container}>
      <section className={styles.mainCard}>
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: `${filterDelay}s` }}
        >
          <SoldCatalogFilterBar
            search={search}
            onSearchChange={handleSearchChange}
            activeCategory={category}
            onCategoryChange={handleCategoryChange}
            totalSold={totalSold}
            isAdminRTPU={isAdminRTPU}
            source={source}
            onSourceChange={(value) => {
              setSource(value);
              onPageChange(1);
              setHasChangedFilter(true);
              scrollToTable();
            }}
            onReset={handleResetFilters}
          />
        </div>

        <div
          ref={tableRef}
          className={`${styles.animationItem} ${styles.tableWrapper} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: `${tableDelay}s` }}
        >
          <SoldCatalogTable
            data={paginatedData}
            onViewCatalog={handleViewCatalog}
            isInView={isInView}
            animationDelay={
              hasChangedPage || hasChangedFilter ? 0 : tableDelay + 0.3
            }
            isAdminRTPU={isAdminRTPU}
          />
        </div>
      </section>

      {totalPages > 1 && (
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
      )}
    </main>
  );
}
