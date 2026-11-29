import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Printer } from 'lucide-react';

import apiClient from '@/lib/apiClient';
// import logo from '@/assets/images/logo-2.png';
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
    ...(d.rincian_item?.produk ?? []).map((i) => ({
      name: i.produk?.nama_produk ?? '-',
      price: Number(i.harga_saat_pesan ?? 0),
      qty: Number(i.jumlah ?? 1),
    })),
    ...(d.rincian_item?.ruangan ?? []).map((i) => ({
      name: i.ruangan?.nama_ruangan ?? '-',
      price: Number(i.ruangan?.harga_sewa ?? 0),
      qty: Number(i.jumlah ?? 1),
    })),
  ];

  const totalQty = rows.reduce((s, r) => s + r.qty, 0);
  const p = d.pengiriman ?? {};
  const alamat = [
    p.alamat,
    p.kecamatan && `Kec. ${p.kecamatan}`,
    p.kota,
    p.provinsi,
    p.kode_pos,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <div className={styles.page}>
      <div className={styles.actions}>
        <button type="button" onClick={() => navigate(-1)}>
          <ChevronLeft size={16} /> Kembali
        </button>
        <button type="button" onClick={() => window.print()}>
          <Printer size={16} /> Unduh / Cetak
        </button>
      </div>

      <div className={styles.sheet}>
        <Corner className={styles.cornerTop} />
        <Corner className={styles.cornerBottom} />
        <header className={styles.header}>
        <img src={wordmark} alt="PNJ Prime - Politeknik Negeri Jakarta" className={styles.wordmark} />
        <div className={styles.badges}>
            <img src={badgeUnggul} alt="Unggul" />
            <img src={badgePnj} alt="PNJ" />
            <img src={badgeBlu} alt="BLU" />
        </div>
        </header>
        <h1 className={styles.title}>Invoice</h1>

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
            <dt>Waktu Pembayaran</dt>
            <dd>{tanggal(d.pembayaran?.tanggal_bayar)}</dd>
            <dt>Metode Pembayaran</dt>
            <dd>{d.pembayaran?.metode_pembayaran?.nama_metode ?? '-'}</dd>
            <dt>Metode Pengiriman</dt>
            <dd>{p.metode ?? '-'}</dd>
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
                <td className={styles.right}>{rp(r.price * r.qty)}</td>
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
            <div><span>Ongkos Kirim</span><span className={styles.note}>Dikabarkan admin via email/chat</span></div>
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