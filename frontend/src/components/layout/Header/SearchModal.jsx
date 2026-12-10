import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, LoaderCircle } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import apiClient from '@/lib/apiClient';
import Input from '@/components/ui/Input/Input';

import styles from './SearchModal.module.css';

const PER_PAGE = 6;

const SOURCES = [
  {
    key: 'produkJual',
    endpoint: '/katalog/produk',
    params: { tipe: 'jual' },
    category: 'Produk Unggulan',
    route: ROUTES.PRODUK_DETAIL,
    nameField: 'nama_produk',
  },
  {
    key: 'produkSewa',
    endpoint: '/katalog/produk',
    params: { tipe: 'sewa' },
    category: 'Produk Pengujian',
    route: ROUTES.PRODUK_BOOKING_DETAIL,
    nameField: 'nama_produk',
  },
  {
    key: 'ruangan',
    endpoint: '/katalog/ruangan',
    params: {},
    category: 'Ruangan',
    route: ROUTES.RUANGAN_DETAIL,
    nameField: 'nama_ruangan',
  },
  {
    key: 'jasa',
    endpoint: '/katalog/jasa',
    params: {},
    category: 'Jasa',
    route: ROUTES.JASA_DETAIL,
    nameField: 'nama_jasa',
  },
];

const createInitialPages = () =>
  Object.fromEntries(
    SOURCES.map((source) => [source.key, { page: 1, lastPage: 1 }])
  );

function mapResult(source, item) {
  return {
    id: `${source.key}-${item.id}`,
    rawId: item.id,
    name: item[source.nameField],
    description: item.deskripsi,
    image: item.gambar,
    category: source.category,
    route: source.route.replace(':id', item.id),
  };
}

export default function SearchModal({ open, onClose }) {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [pages, setPages] = useState(createInitialPages);

  const requestIdRef = useRef(0);
  const loadingMoreRef = useRef(false);
  const scrollRef = useRef(null);

  // Reset ketika modal ditutup.
  useEffect(() => {
    if (!open) {
      setKeyword('');
      setResults([]);
      setPages(createInitialPages());
      setLoading(false);
      setLoadingMore(false);
      loadingMoreRef.current = false;
    }
  }, [open]);

  // Tutup modal dengan tombol Escape.
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  // Pencarian awal dan debounce.
  useEffect(() => {
    const requestId = ++requestIdRef.current;
    const query = keyword.trim();

    if (!open || !query) {
      setResults([]);
      setPages(createInitialPages());
      setLoading(false);
      return;
    }

    setLoading(true);
    setResults([]);
    setPages(createInitialPages());
    loadingMoreRef.current = false;
    setLoadingMore(false);

    const timeout = setTimeout(async () => {
      try {
        const responses = await Promise.all(
          SOURCES.map((source) =>
            apiClient.get(source.endpoint, {
              params: {
                ...source.params,
                q: query,
                page: 1,
                per_page: PER_PAGE,
              },
            })
          )
        );

        if (requestId !== requestIdRef.current) return;

        const nextResults = [];
        const nextPages = {};

        responses.forEach((response, index) => {
          const source = SOURCES[index];
          const payload = response.data;

          const items = (payload.data || []).map((item) =>
            mapResult(source, item)
          );

          nextResults.push(...items);

          nextPages[source.key] = {
            page: payload.current_page || 1,
            lastPage: payload.last_page || 1,
          };
        });

        setResults(nextResults);
        setPages(nextPages);
      } catch (error) {
        if (requestId === requestIdRef.current) {
          setResults([]);
          setPages(createInitialPages());
        }

        console.error('Gagal mencari katalog:', error);
      } finally {
        if (requestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    }, 300);

    return () => clearTimeout(timeout);
  }, [keyword, open]);

  const hasMore = SOURCES.some(
    (source) => pages[source.key]?.page < pages[source.key]?.lastPage
  );

  const loadMore = async () => {
    if (loading || loadingMoreRef.current || !hasMore || !keyword.trim()) {
      return;
    }

    loadingMoreRef.current = true;
    setLoadingMore(true);

    const requestId = requestIdRef.current;

    try {
      const sourcesToLoad = SOURCES.filter(
        (source) => pages[source.key]?.page < pages[source.key]?.lastPage
      );

      const responses = await Promise.all(
        sourcesToLoad.map((source) =>
          apiClient.get(source.endpoint, {
            params: {
              ...source.params,
              q: keyword.trim(),
              page: pages[source.key].page + 1,
              per_page: PER_PAGE,
            },
          })
        )
      );

      if (requestId !== requestIdRef.current) return;

      const nextResults = [];
      const nextPages = { ...pages };

      responses.forEach((response, index) => {
        const source = sourcesToLoad[index];
        const payload = response.data;

        nextResults.push(
          ...(payload.data || []).map((item) => mapResult(source, item))
        );

        nextPages[source.key] = {
          page: payload.current_page || nextPages[source.key].page + 1,
          lastPage: payload.last_page || nextPages[source.key].lastPage,
        };
      });

      setResults((previous) => [...previous, ...nextResults]);
      setPages(nextPages);
    } catch (error) {
      console.error('Gagal memuat hasil pencarian berikutnya:', error);
    } finally {
      loadingMoreRef.current = false;

      if (requestId === requestIdRef.current) {
        setLoadingMore(false);
      }
    }
  };

  const handleScroll = (event) => {
    const element = event.currentTarget;
    const distanceToBottom =
      element.scrollHeight - element.scrollTop - element.clientHeight;

    if (distanceToBottom < 150) {
      loadMore();
    }
  };

  const handleResultClick = (route) => {
    onClose();
    navigate(route);
  };

  if (!open) return null;

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label="Pencarian katalog"
      >
        <div className={styles.header}>
          <Input
            type="search"
            placeholder="Cari produk, ruangan, atau jasa..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            customInputWrapper={styles.searchInputWrapper}
          />
        </div>

        <div
          ref={scrollRef}
          className={styles.resultsContainer}
          onScroll={handleScroll}
        >
          {!keyword.trim() ? (
            <div className={styles.emptyState}>
              <Search size={34} strokeWidth={1.5} />
              <p>Ketik untuk mulai mencari...</p>
            </div>
          ) : loading ? (
            <div className={styles.loadingState}>
              <LoaderCircle size={24} className={styles.spinner} />
              <p>Mencari katalog...</p>
            </div>
          ) : results.length > 0 ? (
            <>
              <p className={styles.resultCount}>Hasil pencarian</p>

              <div className={styles.resultList}>
                {results.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={styles.resultItem}
                    onClick={() => handleResultClick(item.route)}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className={styles.resultImage}
                    />

                    <div className={styles.resultInfo}>
                      <span className={styles.resultCategory}>
                        {item.category}
                      </span>

                      <span className={styles.resultName}>{item.name}</span>

                      {item.description && (
                        <span className={styles.resultDescription}>
                          {item.description}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {loadingMore && (
                <div className={styles.loadingMore}>
                  <LoaderCircle size={19} className={styles.spinner} />
                  <span>Memuat hasil lainnya...</span>
                </div>
              )}

              {!hasMore && (
                <p className={styles.endMessage}>
                  Semua hasil pencarian telah ditampilkan.
                </p>
              )}
            </>
          ) : (
            <div className={styles.emptyState}>
              <Search size={34} strokeWidth={1.5} />
              <p>Hasil pencarian tidak ditemukan.</p>
              <span>Coba gunakan kata kunci lain.</span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
