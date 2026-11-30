import apiClient from '@/lib/apiClient';
import getMediaUrl from '@/utils/getMediaUrl';

import produkImg from '@/assets/images/produk-image.png';
import ruanganImg from '@/assets/images/ruangan-image.png';
import jasaImg from '@/assets/images/jasa-image.png';

const ORDER_STATUS = {
  'Menunggu Verifikasi': 'pending',
  Revisi: 'pending',
  Disetujui: 'approved',
  Diproses: 'approved',
  Selesai: 'completed',
  Ditolak: 'cancelled',
  Dibatalkan: 'cancelled',
};

const isPast = (value) => value && new Date(value) < new Date();

const toPaymentStatus = (pembayaran) => {
  if (!pembayaran) return 'none';

  switch (pembayaran.status_verifikasi) {
    case 'Lunas':
      return 'paid';
    case 'Gagal':
      return 'failed';
    case 'Dibatalkan':
      return isPast(pembayaran.waktu_kadaluarsa) ? 'expired' : 'failed';
    default:
      return isPast(pembayaran.waktu_kadaluarsa) ? 'expired' : 'waiting';
  }
};

const formatRupiah = (value) =>
  value === null || value === undefined
    ? '-'
    : `Rp ${Number(value).toLocaleString('id-ID')}`;

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '-';

const jam = (value) => String(value ?? '').slice(0, 5);

const pickImage = (medias, placeholder) => {
  const m = (medias ?? []).find(
    (x) =>
      !String(x.url_file ?? '').includes('placeholder') &&
      !String(x.tipe_file ?? '').startsWith('video')
  );
  return (m && getMediaUrl(m)) || placeholder;
};

const mapRow = (p) => {
  const dp = p.detail_produks?.[0];
  const dr = p.detail_ruangans?.[0];
  const dj = p.detail_jasas?.[0];

  const jumlahItem =
    (p.detail_produks?.length ?? 0) +
    (p.detail_ruangans?.length ?? 0) +
    (p.detail_jasas?.length ?? 0);

  let layananType;
  let layananId;
  let title;
  let location = '-';
  let schedule = `Dipesan ${formatDate(p.tanggal_pengajuan)}`;
  let image;

  if (dp) {
    const produk = dp.produk ?? {};
    layananType = produk.tipe_transaksi === 'sewa' ? 'produkBooking' : 'produkOrder';
    layananId = produk.id_produk;
    title = produk.nama_produk ?? '-';
    location = produk.asal_unit ?? '-';
    image = pickImage(produk.medias, produkImg);
  } else if (dr) {
    const ruangan = dr.ruangan ?? {};
    layananType = 'ruanganBooking';
    layananId = ruangan.id_ruangan;
    title = ruangan.nama_ruangan ?? '-';
    location = ruangan.lokasi ?? '-';
    schedule = `${formatDate(dr.tanggal_mulai)} (${jam(dr.jam_mulai)} - ${jam(dr.jam_selesai)})`;
    image = pickImage(ruangan.medias, ruanganImg);
  } else {
    const jasa = dj?.jasa ?? {};
    layananType = 'jasa';
    layananId = jasa.id_jasa;
    title = jasa.nama_jasa ?? '-';
    image = pickImage(jasa.medias, jasaImg);
  }

  if (jumlahItem > 1) title = `${title} +${jumlahItem - 1} lainnya`;

  const pembayaran = p.pembayaran;
  const paymentStatus = toPaymentStatus(pembayaran);

  return {
    id: p.id_pengajuan,
    layananType,
    layananId,
    bookingNo: p.nomor_booking ?? `#${p.id_pengajuan}`,
    title,
    location,
    image,
    schedule,
    totalPrice: !pembayaran
        ? '-'
        : Number(pembayaran.jumlah_bayar) > 0
            ? formatRupiah(pembayaran.jumlah_bayar)
            : 'Menunggu harga final',
    orderStatus: ORDER_STATUS[p.status_pengajuan] ?? 'pending',
    paymentStatus,
    bankName: !pembayaran
      ? '-'
      : (pembayaran.metode_pembayaran?.nama_metode ??
        (pembayaran.tipe_alur === 'rekening_kampus' ? 'Transfer Bank' : 'Payment Gateway')),
    accountNo: pembayaran?.va_number ?? '-',
    canDownload: !!pembayaran && layananType !== 'jasa',
    canViewDetail: layananType !== 'jasa',
    created_at: p.created_at,
  };
};

export async function getMonitoringTransactionsApi() {
  const { data } = await apiClient.get('/admin/pengajuan-layanan');
  return (data?.data ?? []).map(mapRow);
}

// durasi: '6months' | '1year'
export async function getMonitoringSummaryApi(durasi = '6months') {
  const { data } = await apiClient.get('/admin/pengajuan-layanan/ringkasan', {
    params: { durasi },
  });
  return data?.data ?? null;
}