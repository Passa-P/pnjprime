import { getDurasiLabel, JAM_BUKA, JAM_TUTUP } from '@/constants/durasiSewa';

const PLACEHOLDER_ROOM_IMAGE = '/src/assets/images/ruangan-image.png';
const PLACEHOLDER_PRODUCT_IMAGE = '/src/assets/images/produk-image.png';
const PLACEHOLDER_SERVICE_IMAGE = '/src/assets/images/jasa-image.png';

const formatRupiah = (value) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`;

const formatOrders = (n) => {
  const num = Number(n) || 0;
  return num >= 100 ? '100+ pesanan' : `${num} pesanan`;
};

// fasilitas dari API bisa array (cast Laravel) atau string JSON
const normalizeFacilities = (raw) => {
  let list = raw;
  if (typeof raw === 'string') {
    try {
      list = JSON.parse(raw);
    } catch {
      list = [];
    }
  }
  if (!Array.isArray(list)) return [];
  return list.map((f) => ({
    nama: f.nama,
    jumlah: Number(f.jumlah) || 1,
    harga: Number(f.harga) || 0,
  }));
};

// Origin backend, tanpa "/api". SESUAIKAN kalau env kamu beda.
const API_ORIGIN = (
  import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
).replace(/\/api\/?$/, '');

const mediaUrl = (path) => {
  if (!path) return null;
  return /^https?:/.test(path)
    ? path
    : `${API_ORIGIN}/${path.replace(/^\/+/, '')}`;
};

const firstRoomImage = (room) =>
  mediaUrl(room.medias?.find((m) => m.tipe_file === 'image')?.url_file);

/* ---------- Daftar (kartu) ---------- */


export const mapRoom = (room) => ({
  id: room.id ?? room.id_ruangan,
  name: room.nama_ruangan,
  type: room.jenis_ruangan,
  location: room.lokasi,
  capacity: room.kapasitas,
  description: room.deskripsi,
  price: formatRupiah(room.harga_sewa),
  rawPrice: Number(room.harga_sewa) || 0,
  durasiSewa: room.durasi_sewa || 'full_day',
  durationLabel: getDurasiLabel(room.durasi_sewa),
  orders: formatOrders(room.jumlah_pesanan),
  image: room.gambar || firstRoomImage(room) || PLACEHOLDER_ROOM_IMAGE,
});

export const mapProduct = (product) => ({
  id: product.id ?? product.id_produk,
  name: product.nama_produk,
  type: product.jenis_produk ?? '',
  category: product.jenis_produk ?? '',
  department: product.department || 'PNJ',
  location: '',
  stock: product.stok ?? product.kuantitas,
  price: formatRupiah(product.harga_produk),
  orders: formatOrders(product.jumlah_pesanan),
  description: product.deskripsi ?? '',
  image: product.gambar || PLACEHOLDER_PRODUCT_IMAGE,

  // Status ketersediaan dari API
  statusKetersediaan: product.status_ketersediaan || 'ready',

  offeringsType:
    product.tipe_transaksi === 'sewa' ? 'productBooking' : 'productOrder',
});

export const mapService = (service) => ({
  id: service.id ?? service.id_jasa,
  name: service.nama_jasa,
  type: service.jenis_jasa ?? '',
  category: service.jenis_jasa ?? '',
  status: service.ketersediaan ?? '',
  department: service.department || service.jurusan || 'PNJ',
  price: formatRupiah(service.harga_jasa),
  orders: formatOrders(service.jumlah_pesanan),
  description: service.deskripsi ?? '',
  image: service.gambar || PLACEHOLDER_SERVICE_IMAGE,
  offeringsType: 'service',
});

/* ---------- Detail ---------- */

export const mapRoomDetail = (room) => {
  const facilities = normalizeFacilities(room.fasilitas);

  return {
    ...mapRoom(room),
    // semua fasilitas (harga 0 = gratis / bawaan)
    facilities,
    // hanya yang berbayar, untuk pilihan add-on di form booking
    addons: facilities.filter((f) => f.harga > 0),
    // dipakai kartu "Informasi Ruangan" (sebelumnya berisi jenis ruangan)
    facility: facilities.length
      ? facilities.map((f) => f.nama).join(', ')
      : '-',
    operatingHours: `${JAM_BUKA} - ${JAM_TUTUP}`,
    gallery: (() => {
      const bukanPlaceholder = (u) => u && !/placeholder/i.test(u);
      const dariMedias = (room.medias || [])
        .filter((m) => m.tipe_file === 'image')
        .map((m) => mediaUrl(m.url_file))
        .filter(bukanPlaceholder);
      if (dariMedias.length) return dariMedias;
      const dariGaleri = (room.galeri || [])
        .map((u) => mediaUrl(u))
        .filter(bukanPlaceholder);
      if (dariGaleri.length) return dariGaleri;
      return [room.gambar || PLACEHOLDER_ROOM_IMAGE];
    })(),
    media: room.media ?? [],

    videoLink: room.video_link ?? null,
  };
};

export const mapProductDetail = (product) => {
  // ---- Konversi spesifikasi (string/JSON/array) -> array of { title, items } ----
  const buildSpecification = (raw) => {
    if (!raw) return [];
    if (Array.isArray(raw)) return raw;

    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      if (!trimmed) return [];

      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed;
        return [
          {
            title: 'Spesifikasi',
            items: Object.entries(parsed).map(([key, value]) => ({
              label: key,
              value: String(value),
            })),
          },
        ];
      } catch {
        const lines = trimmed
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);
        if (lines.length > 1) {
          return [
            {
              title: 'Spesifikasi',
              items: lines.map((line, idx) => {
                const [label, ...rest] = line.split(':');
                return {
                  label: rest.length ? label.trim() : `Spesifikasi ${idx + 1}`,
                  value: rest.length ? rest.join(':').trim() : line,
                };
              }),
            },
          ];
        }
        const parts = trimmed
          .split(',')
          .map((p) => p.trim())
          .filter(Boolean);
        if (parts.length > 1) {
          return [
            {
              title: 'Spesifikasi',
              items: parts.map((part, idx) => {
                const [label, ...rest] = part.split(':');
                return {
                  label: rest.length ? label.trim() : `Spesifikasi ${idx + 1}`,
                  value: rest.length ? rest.join(':').trim() : part,
                };
              }),
            },
          ];
        }
        return [
          { title: 'Spesifikasi', items: [{ label: 'Detail', value: trimmed }] },
        ];
      }
    }
    return [];
  };

  const reviewsStats =
    product.reviews_stats ??
    product.reviewsStats ??
    (typeof product.reviews === 'string'
      ? (() => {
          try {
            return JSON.parse(product.reviews);
          } catch {
            return null;
          }
        })()
      : product.reviews) ?? {
      average: '4.9',
      totalReviews: '56',
      bars: [
        { stars: 5, percentage: 90, count: 51 },
        { stars: 4, percentage: 8, count: 4 },
        { stars: 3, percentage: 0, count: 0 },
        { stars: 2, percentage: 2, count: 1 },
        { stars: 1, percentage: 0, count: 0 },
      ],
      items: [
        {
          id: 1,
          author: 'Putra',
          date: '12 Sep 2026',
          comment: 'Pengguna tidak menambahkan komentar.',
        },
      ],
    };

  const availabilityData =
    product.availability ??
    product.availability_data ??
    (typeof product.ketersediaan === 'string'
      ? (() => {
          try {
            return JSON.parse(product.ketersediaan);
          } catch {
            return {};
          }
        })()
      : product.ketersediaan) ??
    {};

  return {
    ...mapProduct(product),

    specification: buildSpecification(product.spesifikasi),
    gallery: product.galeri?.length
      ? product.galeri
      : [product.gambar || PLACEHOLDER_PRODUCT_IMAGE],
    media: product.media ?? [],

    videoLink: product.video_link ?? null,

    features: product.fitur ?? product.features ?? [],

    // Jangan timpa department dengan null. Ambil dari API jika ada.
    department: product.department || product.jurusan || 'PNJ',

    reviewsStats,
    availabilityData,
  };
};

export const mapServiceDetail = (service) => ({
  ...mapService(service),
  specification: service.spesifikasi ?? '',
  gallery: service.galeri?.length
    ? service.galeri
    : [service.gambar || PLACEHOLDER_SERVICE_IMAGE],
  media: service.media ?? [],

  videoLink: service.video_link ?? null,
});