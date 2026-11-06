import { useState, useEffect } from 'react';

export default function usePagination(data, itemsPerPage = 9) {
  const [currentPage, setCurrentPage] = useState(1);

  // 1. Amankan data jika undefined/null (Penyebab utama error merah)
  const safeData = data || [];
  const totalItems = safeData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // 2. Reset ke halaman 1 jika data berubah (misal: filter/search berubah)
  useEffect(() => {
    setCurrentPage(1);
  }, [data]);

  const startIndex = (currentPage - 1) * itemsPerPage;

  // 3. Gunakan safeData untuk slice
  const paginatedData = safeData.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handlePageChange = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, Math.max(totalPages, 1))));
  };

  return {
    currentPage,
    totalPages,
    totalItems,
    paginatedData,
    onPageChange: handlePageChange,
  };
}