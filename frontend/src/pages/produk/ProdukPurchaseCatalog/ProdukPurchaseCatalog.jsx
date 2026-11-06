import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import ProdukCard from '@/features/produk/components/view/ProdukCard/ProdukCard';
import useCatalogList from '@/features/catalog/hooks/useCatalogList';
import { getProductsApi } from '@/features/catalog/services/catalogService';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

// 👇 IMPORT FILTER BAR DARI RUANGAN (Biar 100% SAMA BENTUKNYA)
import RuanganFilterBar from '@/features/ruangan/components/view/RuanganFilterBar/RuanganFilterBar';

export default function ProdukPurchaseCatalog() {
  const navigate = useNavigate();
  const { items: produk, loading, error } = useCatalogList(getProductsApi);
  
  const [activeChip, setActiveChip] = useState('Rekomendasi');
  const [searchValue, setSearchValue] = useState('');
  const [selectedFilters, setSelectedFilters] = useState([]);

  // 1. Filter Produk Jual
  let dataProduk = produk?.filter(p => p.offeringsType === 'productOrder') || [];

  // 2. Search
  if (searchValue) {
    dataProduk = dataProduk.filter(p => 
      p.name?.toLowerCase().includes(searchValue.toLowerCase()) || 
      p.category?.toLowerCase().includes(searchValue.toLowerCase())
    );
  }

  // 3. Sort
  dataProduk.sort((a, b) => {
    if (activeChip === 'Rekomendasi') {
      return (parseInt(b.orders) || 0) - (parseInt(a.orders) || 0);
    }
    if (activeChip === 'Terbaru') return b.id - a.id;
    return 0;
  });

  // 4. Pagination
  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } = usePagination(dataProduk, 9);

  useEffect(() => { window.scrollTo(0, 0); }, [currentPage]);

  const handleReset = () => {
    setActiveChip('Rekomendasi');
    setSearchValue('');
    setSelectedFilters([]);
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem' }}>Memuat katalog unggulan...</div>;
  if (error) return <div style={{ textAlign: 'center', padding: '5rem', color: 'red' }}>{error}</div>;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
      
      <button
        type="button"
        onClick={() => navigate(ROUTES.HOME)}
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '2rem', fontSize: '14px', color: '#444' }}
      >
        <ArrowLeft size={16} /> Kembali ke beranda
      </button>

      {/* 👇 PAKAI KOMPONEN FILTER BAR DARI RUANGAN 👇 */}
      {/* Catatan: Jika props-nya error, sesuaikan nama props dengan yang ada di RuanganFilterBar */}
      <RuanganFilterBar
        totalRuangan={totalItems}
        totalProduk={totalItems} 
        filterOptions={[]} // Kosongin dulu, atau isi jika ada filter produk
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
        activeChip={activeChip}
        onChipChange={setActiveChip}
        searchValue={searchValue}
        onSearchChange={(value) => setSearchValue(value)}
        onReset={handleReset}
        placeholderSearch="Cari nama produk atau jenis produk" // Sesuaikan teksnya
      />

      {/* 👇 GRID PRODUK 👇 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
        {paginatedData.length > 0 ? (
          paginatedData.map((item) => (
            <ProdukCard key={item.id} item={item} />
          ))
        ) : (
          <p style={{ color: '#666', gridColumn: '1 / -1', textAlign: 'center' }}>Produk tidak ditemukan.</p>
        )}
      </div>

      {/* 👇 PAGINATION 👇 */}
      {totalPages > 1 && (
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center' }}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={9}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
}