import { useState, useEffect } from 'react';
import useInView from '@/hooks/useInView';
import ProdukCard from '@/features/produk/components/view/ProdukCard/ProdukCard';
import RuanganCard from '@/features/ruangan/components/view/RuanganCard/RuanganCard';
import styles from './PopularCatalog.module.css';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api';
const JUMLAH_TAMPIL = 6;

// Cache data selama aplikasi SPA berjalan
let cachedProduk = null;

const buyerAvatars = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
];

const formatRupiah = (angka) =>
  `Rp${Number(angka ?? 0).toLocaleString('id-ID')}`;

// Bentuk data API -> bentuk item yang dipakai ProdukCard / RuanganCard
const mapProduk = (p) => ({
  id: p.id,
  layananType: p.tipe_transaksi === 'sewa' ? 'produkBooking' : 'produkOrder',
  offeringsType: p.tipe_transaksi === 'sewa' ? 'productBooking' : 'productOrder',
  type: p.jenis_produk,
  department: p.department,
  name: p.nama_produk,
  category: p.nama_produk,
  price: formatRupiah(p.harga_produk),
  orders: `${p.jumlah_pesanan} pesanan`,
  description: p.deskripsi,
  image: p.gambar,
  jumlahPesanan: p.jumlah_pesanan,
});

const mapRuangan = (r) => ({
  id: r.id,
  layananType: 'ruanganBooking',
  type: r.jenis_ruangan,
  name: r.nama_ruangan,
  category: r.nama_ruangan,
  location: r.lokasi,
  capacity: String(r.kapasitas),
  price: formatRupiah(r.harga_sewa),
  orders: `${r.jumlah_pesanan} pesanan`,
  description: r.deskripsi,
  image: r.gambar,
  jumlahPesanan: r.jumlah_pesanan,
});

const getJson = (path, signal) =>
  fetch(`${API_URL}${path}`, {
    headers: { Accept: 'application/json' },
    signal,
  }).then((res) => {
    if (!res.ok) throw new Error(`Gagal memuat ${path}`);
    return res.json();
  });

export default function PopularCatalog() {
  const { ref: sectionRef, isInView } = useInView();
  const [produk, setProduk] = useState(cachedProduk ?? []);
  const [loading, setLoading] = useState(cachedProduk === null);

  useEffect(() => {
    const controller = new AbortController();
    let updateTimer;

    // Ambil item paling sering dipesan dari database
    Promise.all([
      getJson(`/katalog/produk?per_page=${JUMLAH_TAMPIL}&tipe=semua`, controller.signal),
      getJson(`/katalog/ruangan?per_page=${JUMLAH_TAMPIL}`, controller.signal),
    ])
      .then(([resProduk, resRuangan]) => {
        const dataTerbaru = [
          ...resProduk.data.map(mapProduk),
          ...resRuangan.data.map(mapRuangan),
        ]
          .sort((a, b) => b.jumlahPesanan - a.jumlahPesanan)
          .slice(0, JUMLAH_TAMPIL);

        // Bandingkan isi sekaligus urutan data
        const hasChanged =
          JSON.stringify(dataTerbaru) !== JSON.stringify(cachedProduk);

        // Data sama: pertahankan card yang sudah tampil
        if (!hasChanged) return;

        // Data berubah: tampilkan skeleton sebelum mengganti card
        setLoading(true);
        cachedProduk = dataTerbaru;
        setProduk(dataTerbaru);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error(err);
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
      clearTimeout(updateTimer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="popular-catalog"
      className={styles.sectionContainer}
    >
      <div
        className={`${styles.cShapeWrapper} ${isInView ? 'slide-from-right' : ''}`}
      >
        <svg
          className={styles.svgBg}
          viewBox="0 0 1000 500"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F9D96" />
              <stop offset="100%" stopColor="#4EC1BC" />
            </linearGradient>
          </defs>
          <path
            d="
              M 40,0
              L 1000,0
              Q 1000,26 960,30
              L 250,30
              A 40,40 0 0,0 210,70
              L 210,430
              A 40,40 0 0,0 250,470
              L 960,470
              Q 1000,474 1000,500
              L 40,500
              A 40,40 0 0,1 0,460
              L 0,40
              A 40,40 0 0,1 40,0
              Z
            "
            fill="url(#greenGradient)"
          />
        </svg>

        <div className={styles.leftSidebar}>
          <h2 className={styles.title}>
            Paling Sering
            <br />
            <span className={styles.highlightText}>Dipesan</span>
          </h2>

          <div className={styles.avatarGroup}>
            <div className={styles.avatarStack}>
              {buyerAvatars.map((url, idx) => (
                <img
                  key={idx}
                  src={url}
                  alt={`Pembeli ${idx + 1}`}
                  className={styles.avatarImg}
                />
              ))}
              <div className={styles.avatarMore}>+2</div>
            </div>
          </div>
        </div>

        <div
          className={`${styles.cardContainer} ${isInView ? styles.slideInContent : ''}`}
        >
          <div className={styles.produkGrid}>
            {loading
              ? Array.from({ length: JUMLAH_TAMPIL }).map((_, index) => (
                  <div className={styles.skeletonCard} key={index}>
                    <div className={styles.skeletonImage} />
                    <div className={styles.skeletonContent}>
                      <div className={styles.skeletonTitle} />
                      <div className={styles.skeletonLine} />
                      <div className={styles.skeletonLineShort} />
                      <div className={styles.skeletonFooter}>
                        <div className={styles.skeletonButton} />
                        <div className={styles.skeletonPrice} />
                      </div>
                    </div>
                  </div>
                ))
              : produk.map((item) => {
                  const key = `${item.layananType}-${item.id}`;

                  return item.layananType === 'produkOrder' ||
                    item.layananType === 'produkBooking' ? (
                    <ProdukCard key={key} item={item} />
                  ) : (
                    <RuanganCard key={key} item={item} />
                  );
                })}
          </div>
        </div>
      </div>
    </section>
  );
}
