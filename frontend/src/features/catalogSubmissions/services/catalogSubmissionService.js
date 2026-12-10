import apiClient from '@/lib/apiClient';
import getMediaUrl from '@/utils/getMediaUrl';

import produkImg from '@/assets/images/produk-image.png';
import ruanganImg from '@/assets/images/ruangan-image.png';
import jasaImg from '@/assets/images/jasa-image.png';

const TIPE = {
  produk: { prefix: 'PRD', placeholder: produkImg, idKey: 'id_produk' },
  ruangan: { prefix: 'ROOM', placeholder: ruanganImg, idKey: 'id_ruangan' },
  jasa: { prefix: 'JSA', placeholder: jasaImg, idKey: 'id_jasa' },
};

// status_verifikasi di database -> status yang dipakai tabel & halaman detail
const STATUS_MAP = {
  menunggu_verifikasi: 'process',
  disetujui: 'verified',
  ditolak: 'rejected',
};

const toStatus = (value) => STATUS_MAP[value] ?? 'process';

const pad = (id) => String(id).padStart(4, '0');

// angka dari database -> string tanpa desimal (bentuk yang dipakai form)
const num = (value) => {
  if (value === null || value === undefined || value === '') return '';
  const n = Number(value);
  return Number.isFinite(n) ? String(Math.round(n)) : '';
};

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '-';

const isVideo = (media) => {
  const t = String(media?.tipe_file ?? '').toLowerCase();
  return t.startsWith('video') || ['mp4', 'webm'].includes(t);
};

const pickImages = (item, placeholder) => {
  const urls = (item.medias ?? [])
    .filter(
      (m) => !String(m.url_file ?? '').includes('placeholder') && !isVideo(m)
    )
    .map((m) => getMediaUrl(m))
    .filter(Boolean);

  return urls.length ? urls : [placeholder];
};

const titleOf = (item) =>
  item.nama_produk ?? item.nama_ruangan ?? item.nama_jasa ?? '-';

// "produk-12" -> { tipe: 'produk', rawId: '12' }
const parseId = (compositeId) => {
  const text = String(compositeId ?? '');
  const sep = text.indexOf('-');
  const tipe = text.slice(0, sep);
  const rawId = text.slice(sep + 1);

  if (sep < 1 || !rawId || !Object.hasOwn(TIPE, tipe)) {
    throw new Error('ID pengajuan tidak valid.');
  }
  return { tipe, rawId };
};

const mapRow = (tipe, item) => {
  const cfg = TIPE[tipe];
  const rawId = item[cfg.idKey];

  return {
    id: `${tipe}-${rawId}`,
    tipe,
    noProduk: `${cfg.prefix}-${pad(rawId)}`,
    title: titleOf(item),
    image: pickImages(item, cfg.placeholder)[0],
    category: tipe,
    submissionDate: formatDate(item.created_at),
    createdAt: item.created_at,
    status: toStatus(item.status_verifikasi),
    rejectionReason: item.catatan_verifikasi ?? '',
  };
};

const mapDetail = (tipe, item, compositeId) => {
  const cfg = TIPE[tipe];
  const rawId = item[cfg.idKey];

  const base = {
    id: compositeId,
    tipe,
    status: toStatus(item.status_verifikasi),
    rejectionReason: item.catatan_verifikasi ?? '',
    images: pickImages(item, cfg.placeholder),
  };

  if (tipe === 'produk') {
    const isSewa = item.tipe_transaksi === 'sewa';

    return {
      ...base,
      submissionType: isSewa ? 'testing' : 'featured',
      formData: {
        produkForm: {
          category: isSewa ? 'testing' : 'featured',
          name: item.nama_produk ?? '',
          sku: `${cfg.prefix}-${pad(rawId)}`,
          type: item.jenis_produk ?? '',
          department: item.user?.jurusan ?? '',
          description: item.deskripsi ?? '',
          specification: item.spesifikasi ?? '',
          status: item.status_ketersediaan ?? 'ready',
          poDuration: '',
          sellPrice: isSewa ? '' : num(item.harga_produk),
          cogs: '',
          stock: num(item.kuantitas),
          alertStock: '',
          rentPrice: isSewa ? num(item.harga_produk) : '',
          rentDuration: '',
        },
      },
    };
  }

  if (tipe === 'ruangan') {
    return {
      ...base,
      submissionType: 'room',
      formData: {
        ruanganForm: {
          name: item.nama_ruangan ?? '',
          code: `${cfg.prefix}-${pad(rawId)}`,
          location: item.lokasi ?? '',
          type: item.jenis_ruangan ?? '',
          layout: '',
          capacity: num(item.kapasitas),
          description: item.deskripsi ?? '',
          publicRate: num(item.harga_sewa),
          internalRate: '',
          duration: item.durasi_sewa ?? '',
        },
        facilities: (item.fasilitas ?? []).map((f, index) => ({
          id: index + 1,
          name: f.nama ?? '',
          price: num(f.harga),
          qty: f.jumlah ?? 1,
          checked: true,
        })),
      },
    };
  }

  return {
    ...base,
    submissionType: 'service',
    formData: {
      jasaForm: {
        name: item.nama_jasa ?? '',
        type: item.jenis_jasa?.nama_jenis_jasa ?? '',
        department: item.user?.jurusan ?? '',
        isActive: item.status === 'aktif',
        description: item.deskripsi ?? '',
        baseRate: '',
      },
    },
  };
};

// Daftar pengajuan untuk Pimpinan RTPU (produk + ruangan + jasa digabung)
// status: 'menunggu_verifikasi' | 'disetujui' | 'ditolak' (kosong = semua)
export async function getPimpinanSubmissionsApi({ status } = {}) {
  const params = { per_page: 100, ...(status && { status_verifikasi: status }) };

  const [produk, ruangan, jasa] = await Promise.all([
    apiClient.get('/pimpinan/produk', { params }),
    apiClient.get('/pimpinan/ruangan', { params }),
    apiClient.get('/pimpinan/jasa', { params }),
  ]);

  const toRows = (tipe, res) =>
    (res.data?.data?.data ?? []).map((item) => mapRow(tipe, item));

  return [
    ...toRows('produk', produk),
    ...toRows('ruangan', ruangan),
    ...toRows('jasa', jasa),
  ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function getSubmissionDetailApi(compositeId) {
  const { tipe, rawId } = parseId(compositeId);
  const { data } = await apiClient.get(`/${tipe}/${rawId}`);
  return mapDetail(tipe, data.data, compositeId);
}

// Daftar pajak aktif untuk dropdown verifikasi
export async function getPajakAktifApi() {
  const { data } = await apiClient.get('/pajak-aktif');
  return data?.data ?? [];
}

// status: 'disetujui' | 'ditolak'
// idPajak wajib saat 'disetujui'
export async function verifySubmissionApi(
  compositeId,
  status,
  catatan = null,
  idPajak = null
) {
  const { tipe, rawId } = parseId(compositeId);
  const { data } = await apiClient.patch(
    `/pimpinan/${tipe}/${rawId}/verifikasi`,
    {
      status_verifikasi: status,
      catatan_verifikasi: catatan,
      ...(idPajak && { id_pajak: Number(idPajak) }),
    }
  );
  return data;
}