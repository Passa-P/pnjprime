
import { useState } from 'react';

export function usePagination(data, itemsPerPage = 9) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const safeCurrentPage = Math.max(
    1,
    Math.min(currentPage, Math.max(totalPages, 1))
  );

  const startIndex = (safeCurrentPage - 1) * itemsPerPage;

  const paginatedData = data.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(
      Math.max(1, Math.min(page, Math.max(totalPages, 1)))
    );
  };

  return {
    currentPage: safeCurrentPage,
    totalPages,
    totalItems,
    paginatedData,
    setCurrentPage: handlePageChange,
    onPageChange: handlePageChange,
  };
}

export default usePagination;
