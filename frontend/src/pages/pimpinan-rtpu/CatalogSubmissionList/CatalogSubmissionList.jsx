import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '@/features/auth/hooks/useAuth';

import { ROLES } from '@/features/auth/constants/roles.constants';
import { ROUTES } from '@/constants/routes.constants';
import DashboardHero from '@/features/dashboard/components/DashboardHero/DashboardHero';
import CatalogSubmissionFilterBar from '@/features/catalogSubmissions/components/CatalogSubmissionFilterBar/CatalogSubmissionFilterBar';
import CatalogSubmissionTable from '@/features/catalogSubmissions/components/CatalogSubmissionTable/CatalogSubmissionTable';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';
import { getPimpinanSubmissionsApi } from '@/features/catalogSubmissions/services/catalogSubmissionService';

import { SUBMISSION_HERO_CHIPS } from './catalogSubmissionData';

import styles from './CatalogSubmissionList.module.css';

// ⚠️ SESUAIKAN: nama konstanta route halaman detail verifikasi di routes.constants.js
const DETAIL_ROUTE = ROUTES.CATALOG_VERIFICATION_DETAIL;

// Contoh hasil: "Senin, 16 November 2026"
const formatTanggalHariIni = () =>
  new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

export default function CatalogSubmissionList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateText, setDateText] = useState(formatTanggalHariIni);
  const { user } = useAuth();
  const isPimpinanRTPU = user?.role === ROLES.PIMPINAN_RTPU;

  // Cek tiap menit supaya tanggal berganti otomatis saat lewat tengah malam
  useEffect(() => {
    const timer = setInterval(() => {
      setDateText(formatTanggalHariIni());
    }, 60 * 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let alive = true;

    getPimpinanSubmissionsApi({ status: 'menunggu_verifikasi' })
      .then((data) => {
        if (alive) setRows(data);
      })
      .catch((err) => {
        console.error('Gagal memuat pengajuan:', err.response?.data || err.message);
        if (alive) setError('Gagal memuat daftar pengajuan katalog.');
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  // Filter Data
  const keyword = search.trim().toLowerCase();

  const filteredData = rows.filter((item) => {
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

  const heroChips = SUBMISSION_HERO_CHIPS.map((chip) =>
    chip.id === 1
      ? { ...chip, label: `${rows.length} Katalog Perlu Verifikasi` }
      : chip
  );

  return (
    <main className={styles.container}>
      {isPimpinanRTPU && (
        <DashboardHero
          userName="Pimpinan RTPU"
          dateText={dateText}
          monitoringChips={heroChips}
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

        {loading ? (
          <p style={{ padding: '2rem', textAlign: 'center' }}>Memuat pengajuan...</p>
        ) : error ? (
          <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</p>
        ) : filteredData.length === 0 ? (
          <p style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
            Tidak ada pengajuan yang perlu diverifikasi.
          </p>
        ) : (
          <CatalogSubmissionTable
            data={paginatedData}
            onViewDetail={(item) =>
              navigate(DETAIL_ROUTE.replace(':id', item.id))
            }
          />
        )}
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