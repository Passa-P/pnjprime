import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Download, Printer } from 'lucide-react';

import apiClient from '@/lib/apiClient';
import styles from './Invoice.module.css';

import wordmark from '@/assets/images/wordmark-pnj-prime.png';
import badgeUnggul from '@/assets/images/badge-unggul.png';
import badgePnj from '@/assets/images/badge-pnj.png';
import badgeBlu from '@/assets/images/badge-blu.png';

const rp = (v) => `Rp ${Number(v ?? 0).toLocaleString('id-ID')}`;

const tanggal = (v) =>
  v
    ? new Date(v).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : '-';

const STATUS_LUNAS = ['Lunas', 'Terverifikasi', 'Disetujui'];
const STATUS_ACC = ['Disetujui', 'Diproses', 'Selesai'];

// Tambahkan bagian alamat hanya kalau belum tercantum di teks alamat
const gabungAlamat = (p) => {
  const hasil = [p.alamat].filter(Boolean);
  const sudah = () => hasil.join(' ').toLowerCase();
  [
    p.kecamatan && `Kec. ${p.kecamatan}`,
    p.kota,
    p.provinsi,
    p.kode_pos,
  ].forEach((bagian) => {
    if (!bagian) return;
    const kunci = String(bagian).replace(/^Kec\.\s*/i, '').toLowerCase();
    if (!sudah().includes(kunci)) hasil.push(bagian);
  });
  return hasil.join(', ');
};

function Corner({ className }) {
  return (
    <svg className={className} viewBox="0 0 62 270" aria-hidden="true">
      <polygon points="0,0 62,0 62,250 0,196" fill="#f5d400" />
      <polygon points="0,0 62,0 62,226 0,172" fill="#0f9d8f" />
    </svg>
  );
}

export default function Invoice() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [d, setD] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiClient
      .get(`/pembayaran/${id}`)
      .then((res) => setD(res.data?.data ?? null))
      .catch((err) =>
        setError(err.response?.data?.message || 'Gagal memuat invoice.')
      );
  }, [id]);

  if (error) return <p className={styles.state}>{error}</p>;
  if (!d) return <p className={styles.state}>Memuat invoice...</p>;

  const rows = [
    ...(d.rincian_item?.produk ?? []).map((i) => {
      const price = Number(i.harga_saat_pesan ?? 0);
      const qty = Number(i.jumlah ?? 1);
      return {
        name: i.produk?.nama_produk ?? '-',
        price,
        qty,
        subtotal: price * qty,
      };
    }),
    ...(d.rincian_item?.ruangan ?? []).flatMap((i) => {
      const hari = Number(i.jumlah_hari ?? 1);
      const qty = Number(i.jumlah ?? 1);
      const baris = {
        name: `${i.ruangan?.nama_ruangan ?? '-'}${hari > 1 ? ` (${hari} hari)` : ''}`,
        price: Number(i.ruangan?.harga_sewa ?? 0),
        qty,
        subtotal: Number(i.subtotal_sewa ?? (i.ruangan?.harga_sewa ?? 0) * qty),
      };
      const addons = (Array.isArray(i.addons) ? i.addons : []).map((a) => {
        const harga = Number(a.harga_satuan ?? 0);
        const jml = Number(a.jumlah ?? 1);
        return {
          name: `Add-on: ${a.nama ?? '-'}`,
          price: harga,
          qty: jml,
          subtotal: harga * jml,
          isAddon: true,
        };
      });
      return [baris, ...addons];
    }),
  ];

  const totalQty = rows
    .filter((r) => !r.isAddon)
    .reduce((s, r) => s + r.qty, 0);
  const adaPengiriman = (d.rincian_item?.produk ?? []).some(
    (i) => i.id_metode_pengiriman,
  );
  const p = d.pengiriman ?? {};
  const alamat = gabungAlamat(p);

  const bayar = d.pembayaran ?? {};
  const sudahBayar = STATUS_LUNAS.includes(bayar.status_verifikasi);
  const sudahAcc = STATUS_ACC.includes(d.status_pengajuan);
  const isPaid = sudahBayar && sudahAcc;
  const judul = isPaid ? 'Kuitansi' : 'Invoice';

  const unduhKontrak = async () => {
    try {
      const res = await apiClient.get(`/pengajuan-layanan/${id}/kontrak`, {
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(res.data);
      const a = document.createElement('a');
      a.href = url;
      a.download = d.kontrak?.nama || 'kontrak';
      a.click();
      window.URL.revokeObjectURL(url);
    } catch {
      alert('Gagal mengunduh kontrak.');
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.actions}>
        <button type="button" onClick={() => navigate(-1)}>
          <ChevronLeft size={16} /> Kembali
        </button>
        {d.kontrak && (
          <button type="button" onClick={unduhKontrak}>
            <Download size={16} /> Unduh Kontrak
          </button>
        )}
        <button type="button" onClick={() => window.print()}>
          <Printer size={16} /> Unduh / Cetak
        </button>
      </div>

      <div className={styles.sheet}>
        <Corner className={styles.cornerTop} />
        <Corner className={styles.cornerBottom} />
        {isPaid && <div className={styles.stamp}>LUNAS</div>}
        <header className={styles.header}>
          <img src={wordmark} alt="PNJ Prime - Politeknik Negeri Jakarta" className={styles.wordmark} />
          <div className={styles.badges}>
            <img src={badgeUnggul} alt="Unggul" />
            <img src={badgePnj} alt="PNJ" />
            <img src={badgeBlu} alt="BLU" />
          </div>
        </header>
        <h1 className={styles.title}>{judul}</h1>

        <section className={styles.info}>
          <dl>
            <dt>Nama Pemesan</dt>
            <dd>{d.customer?.nama_user ?? '-'}</dd>
            <dt>Alamat Pemesan</dt>
            <dd>{alamat || '-'}</dd>
            <dt>No Telepon</dt>
            <dd>{d.customer?.no_telp ?? '-'}</dd>
          </dl>
          <dl>
            <dt>No Pesanan</dt>
            <dd>{d.nomor_booking ?? d.nomor_invoice}</dd>
            <dt>{isPaid ? 'Waktu Pembayaran' : 'Batas Pembayaran'}</dt>
            <dd>
              {isPaid
                ? tanggal(bayar.tanggal_bayar ?? bayar.tanggal_veifikasi)
                : tanggal(bayar.waktu_kadaluarsa)}
            </dd>
            <dt>Metode Pembayaran</dt>
            <dd>{bayar.metode_pembayaran?.nama_metode ?? '-'}</dd>
            {adaPengiriman && (
              <>
                <dt>Metode Pengiriman</dt>
                <dd>{p.metode ?? '-'}</dd>
              </>
            )}
          </dl>
        </section>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>No</th>
              <th>Produk</th>
              <th className={styles.right}>Harga Katalog</th>
              <th className={styles.center}>Kuantitas</th>
              <th className={styles.right}>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{i + 1}.</td>
                <td>{r.name}</td>
                <td className={styles.right}>{rp(r.price)}</td>
                <td className={styles.center}>{r.qty}</td>
                <td className={styles.right}>{rp(r.subtotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <section className={styles.summary}>
          <div className={styles.sumHead}>
            <strong>Subtotal Katalog</strong>
            <strong>{rp(d.subtotal)}</strong>
          </div>
          <small>Total Kuantitas {totalQty} Katalog</small>

          <div className={styles.sumLines}>
            {adaPengiriman && (
              <div>
                <span>Ongkos Kirim</span>
                {d.invoice_dikirim ? (
                  <span>{rp(d.biaya_pengiriman)}</span>
                ) : (
                  <span className={styles.note}>Dikabarkan admin via email/chat</span>
                )}
              </div>
            )}
            {(d.biaya_tambahan ?? []).map((b, i) => (
              <div key={i}>
                <span>{b.label}</span>
                <span>{b.tipe === 'potong' ? '-' : ''}{rp(b.nominal)}</span>
              </div>
            ))}
            <div><span>Diskon Voucher</span><span>{rp(0)}</span></div>
            <div>
              <span>
                {d.pajak?.nama_pajak ?? 'PPN'} {d.pajak?.persentase_pajak ?? 0}%
              </span>
              <span>{rp(d.pajak?.nominal_pajak)}</span>
            </div>
          </div>

          <div className={styles.total}>
            <span>Total Pembayaran</span>
            <span>{rp(d.total_bayar)}</span>
          </div>
        </section>
      </div>
    </div>
  );
}