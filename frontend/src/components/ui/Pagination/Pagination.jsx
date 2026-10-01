import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Pagination.module.css';

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}) {
  const startItem =
    totalItems === 0
      ? 0
      : (currentPage - 1) * itemsPerPage + 1;

  const endItem = Math.min(
    currentPage * itemsPerPage,
    totalItems
  );

  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className={styles.pagination}>
      <div className={styles.info}>
        Showing <strong>{startItem}</strong> to{' '}
        <strong>{endItem}</strong> of{' '}
        <strong>{totalItems}</strong> results
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.navButton}
          disabled={currentPage === 1}
          onClick={() =>
            onPageChange(currentPage - 1)
          }
        >
          <ChevronLeft size={18} />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={`${styles.pageButton} ${
              currentPage === page
                ? styles.active
                : ''
            }`}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          className={styles.navButton}
          disabled={currentPage === totalPages}
          onClick={() =>
            onPageChange(currentPage + 1)
          }
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}