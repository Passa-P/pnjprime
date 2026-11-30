import { useState } from 'react';
import { Send, Plus, Trash2 } from 'lucide-react';
import Button from '@/components/ui/Button/Button';
import apiClient from '@/lib/apiClient';
import styles from './KirimInvoiceModal.module.css';

const formatRupiah = (value) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`;

const isCustomItem = (d) => /custom/i.test(d.produk?.status_ketersediaan ?? '');

export default function KirimInvoiceModal({ data, idPengajuan, onClose, onSuccess }) {
  const items = data?.detail_produks ?? [];

  const [hargaItem, setHargaItem] = useState(() => {
    const h = {};
    items.forEach((d) => {
      h[d.id_detail_produk] = Number(d.harga_saat_pesan) || '';
    });
    return h;
  });
  const [jumlahItem, setJumlahItem] = useState(() => {
    const j = {};
    items.forEach((d) => {
      j[d.id_detail_produk] = d.jumlah;
    });
    return j;
  });
  const [ongkir, setOngkir] = useState(Number(data?.biaya_pengiriman) || '');
  const [biayaTambahan, setBiayaTambahan] = useState(
    (data?.biaya_tambahan ?? []).map((b) => ({ label: b.label, nominal: b.nominal, tipe: b.tipe ?? 'tambah' }))
  );
  const [fileKontrak, setFileKontrak] = useState(null);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const ubahBiaya = (i, field, value) =>
    setBiayaTambahan((prev) => prev.map((b, idx) => (idx === i ? { ...b, [field]: value } : b)));

  const subtotalItem = (d) =>
    (Number(hargaItem[d.id_detail_produk]) || 0) * (Number(jumlahItem[d.id_detail_produk]) || 0);

  const subtotalBarang = items.reduce((s, d) => s + subtotalItem(d), 0);
  const totalTambahan = biayaTambahan.reduce(
    (s, b) => s + (b.tipe === 'potong' ? -1 : 1) * (Number(b.nominal) || 0), 0);
  const ongkirNum = Number(ongkir) || 0;
  const dasarPajak = subtotalBarang + totalTambahan;
  const persenPajak = Number(data?.persentase_pajak_aktif) || 11;
  const nominalPajak = dasarPajak >= 1000000 ? Math.round(dasarPajak * persenPajak) / 100 : 0;
  const totalBayar = dasarPajak + nominalPajak + ongkirNum;

  const handleKirim = async () => {
    setFormError('');

    if (items.some((d) => hargaItem[d.id_detail_produk] === '' || hargaItem[d.id_detail_produk] === undefined)) {
      setFormError('Harga semua item wajib diisi.');
      return;
    }
    if (items.some((d) => !(Number(jumlahItem[d.id_detail_produk]) >= 1))) {
      setFormError('Jumlah item minimal 1.');
      return;
    }
    if (biayaTambahan.some((b) => !b.label.trim() || b.nominal === '')) {
      setFormError('Label dan nominal biaya tambahan wajib diisi, atau hapus barisnya.');
      return;
    }
    if (!fileKontrak && !data?.file_kontrak) {
      setFormError('File kontrak wajib diunggah.');
      return;
    }

    const fd = new FormData();
    items.forEach((d, i) => {
      fd.append(`items[${i}][id_detail_produk]`, d.id_detail_produk);
      fd.append(`items[${i}][harga]`, hargaItem[d.id_detail_produk]);
      fd.append(`items[${i}][jumlah]`, jumlahItem[d.id_detail_produk]);
    });
    fd.append('biaya_pengiriman', ongkir || 0);
    biayaTambahan.forEach((b, i) => {
      fd.append(`biaya_tambahan[${i}][label]`, b.label);
      fd.append(`biaya_tambahan[${i}][nominal]`, b.nominal);
      fd.append(`biaya_tambahan[${i}][tipe]`, b.tipe ?? 'tambah');
    });
    if (fileKontrak) fd.append('file_kontrak', fileKontrak);

    try {
      setIsSubmitting(true);
      await apiClient.post(`/admin/pengajuan-layanan/${idPengajuan}/kirim-invoice`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onSuccess?.();
    } catch (err) {
      const errors = err.response?.data?.errors;
      const pesanPertama = errors ? Object.values(errors)[0]?.[0] : null;
      setFormError(pesanPertama || err.response?.data?.message || 'Gagal mengirim invoice.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={() => !isSubmitting && onClose()}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3>Kirim Invoice</h3>

        <h4>Harga per Item</h4>
        <div className={`${styles.itemGrid} ${styles.itemHead}`}>
          <span>Produk</span>
          <span className={styles.center}>Jumlah</span>
          <span>Harga satuan</span>
          <span className={styles.right}>Subtotal</span>
        </div>
        {items.map((d) => (
          <div key={d.id_detail_produk} className={styles.itemGrid}>
            <span className={styles.rowLabel}>{d.produk?.nama_produk}</span>
            {isCustomItem(d) ? (
              <input
                type="number"
                min="1"
                step="1"
                className={styles.itemInput}
                value={jumlahItem[d.id_detail_produk] ?? ''}
                onChange={(e) =>
                  setJumlahItem((prev) => ({ ...prev, [d.id_detail_produk]: e.target.value }))
                }
              />
            ) : (
              <span className={styles.center}>{d.jumlah}</span>
            )}
            <input
              type="number"
              min="0"
              placeholder="Harga satuan"
              className={styles.itemInput}
              value={hargaItem[d.id_detail_produk] ?? ''}
              onChange={(e) =>
                setHargaItem((prev) => ({ ...prev, [d.id_detail_produk]: e.target.value }))
              }
            />
            <span className={styles.right}>{formatRupiah(subtotalItem(d))}</span>
          </div>
        ))}
        <p className={styles.hint}>Subtotal barang: {formatRupiah(subtotalBarang)}</p>

        <h4>Biaya Pengiriman</h4>
        <input
          type="number"
          min="0"
          placeholder="0"
          value={ongkir}
          onChange={(e) => setOngkir(e.target.value)}
          className={styles.full}
        />

        <h4>Biaya Tambahan <small>(opsional)</small></h4>
        {biayaTambahan.map((b, i) => (
          <div key={i} className={styles.row}>
            <input
              type="text"
              placeholder="Label"
              maxLength={100}
              value={b.label}
              onChange={(e) => ubahBiaya(i, 'label', e.target.value)}
            />
            <select
              value={b.tipe ?? 'tambah'}
              onChange={(e) => ubahBiaya(i, 'tipe', e.target.value)}
              aria-label="Jenis biaya"
            >
              <option value="tambah">Tambah</option>
              <option value="potong">Potong</option>
            </select>
            <input
              type="number"
              min="0"
              placeholder="Nominal"
              value={b.nominal}
              onChange={(e) => ubahBiaya(i, 'nominal', e.target.value)}
            />
            <button
              type="button"
              className={styles.iconBtn}
              onClick={() => setBiayaTambahan((prev) => prev.filter((_, idx) => idx !== i))}
              aria-label="Hapus biaya"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        {biayaTambahan.length < 10 && (
          <button
            type="button"
            className={styles.addBtn}
            onClick={() => setBiayaTambahan((prev) => [...prev, { label: '', nominal: '', tipe: 'tambah' }])}
          >
            <Plus size={14} /> Tambah biaya
          </button>
        )}

        <h4>File Kontrak</h4>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFileKontrak(e.target.files?.[0] ?? null)}
        />
        <p className={styles.hint}>
          PDF/DOC/DOCX, maks. 5 MB.
          {data?.file_kontrak && !fileKontrak &&
            ` Kontrak saat ini: ${data.nama_file_kontrak} (kosongkan jika tidak diganti).`}
        </p>

         <div className={styles.summaryBox}>
          <div><span>Subtotal barang</span><span>{formatRupiah(subtotalBarang)}</span></div>
          <div><span>Biaya tambahan / potongan</span><span>{formatRupiah(totalTambahan)}</span></div>
          <div>
            <span>PPN {dasarPajak >= 1000000 ? `${persenPajak}%` : '(di bawah Rp1.000.000, tidak dikenakan)'}</span>
            <span>{formatRupiah(nominalPajak)}</span>
          </div>
          <div><span>Ongkos kirim</span><span>{formatRupiah(ongkirNum)}</span></div>
          <div className={styles.summaryTotal}>
            <span>Total pembayaran</span><span>{formatRupiah(totalBayar)}</span>
          </div>
        </div>

        {formError && <p className={styles.errorText}>{formError}</p>}

        <div className={styles.modalActions}>
          <Button variant="outlineYellowDarkText" onClick={onClose} disabled={isSubmitting}>
            Batal
          </Button>
          <Button variant="yellowDarkText" onClick={handleKirim} disabled={isSubmitting}>
            {isSubmitting ? 'Mengirim...' : 'Kirim'} <Send size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}