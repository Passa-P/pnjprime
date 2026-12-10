import { useState } from 'react';
import { Send, Plus, Trash2 } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import FileUpload from '@/components/ui/FileUpload/FileUpload';
import Card from '@/components/ui/Card/Card';

import apiClient from '@/lib/apiClient';
import styles from './KirimInvoiceModal.module.css';

const formatRupiah = (value) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`;

const isCustomItem = (d) => /custom/i.test(d.produk?.status_ketersediaan ?? '');

export default function KirimInvoiceModal({
  data,
  idPengajuan,
  onClose,
  onSuccess,
}) {
  const items = data?.detail_produks ?? [];

  const [hargaItem, setHargaItem] = useState(() => {
    const harga = {};
    items.forEach((d) => {
      harga[d.id_detail_produk] = Number(d.harga_saat_pesan) || '';
    });
    return harga;
  });

  const [jumlahItem, setJumlahItem] = useState(() => {
    const jumlah = {};
    items.forEach((d) => {
      jumlah[d.id_detail_produk] = d.jumlah;
    });
    return jumlah;
  });

  const [ongkir, setOngkir] = useState(Number(data?.biaya_pengiriman) || '');

  const [biayaTambahan, setBiayaTambahan] = useState(
    (data?.biaya_tambahan ?? []).map((b) => ({
      label: b.label,
      nominal: b.nominal,
      tipe: b.tipe ?? 'tambah',
    }))
  );

  const [fileKontrak, setFileKontrak] = useState(null);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const ubahBiaya = (index, field, value) => {
    setBiayaTambahan((prev) =>
      prev.map((biaya, i) =>
        i === index ? { ...biaya, [field]: value } : biaya
      )
    );
  };

  const subtotalItem = (d) =>
    (Number(hargaItem[d.id_detail_produk]) || 0) *
    (Number(jumlahItem[d.id_detail_produk]) || 0);

  const subtotalBarang = items.reduce((total, d) => total + subtotalItem(d), 0);

  const totalTambahan = biayaTambahan.reduce(
    (total, biaya) =>
      total + (biaya.tipe === 'potong' ? -1 : 1) * (Number(biaya.nominal) || 0),
    0
  );

  const ongkirNum = Number(ongkir) || 0;
  const dasarPajak = subtotalBarang + totalTambahan;

  const persenItem = (d) => Number(d.produk?.pajak?.persentase_pajak) || 0;

  const pajakBarang = items.reduce(
    (total, d) => total + Math.round(subtotalItem(d) * persenItem(d)) / 100,
    0
  );

  const persenPajak =
    subtotalBarang > 0 ? (pajakBarang / subtotalBarang) * 100 : 0;

  const nominalPajak = Math.max(
    0,
    Math.round((pajakBarang + (totalTambahan * persenPajak) / 100) * 100) / 100
  );

  const totalBayar = dasarPajak + nominalPajak + ongkirNum;

  const handleKirim = async () => {
    setFormError('');

    if (
      items.some(
        (d) =>
          hargaItem[d.id_detail_produk] === '' ||
          hargaItem[d.id_detail_produk] === undefined
      )
    ) {
      setFormError('Harga semua item wajib diisi.');
      return;
    }

    if (items.some((d) => !(Number(jumlahItem[d.id_detail_produk]) >= 1))) {
      setFormError('Jumlah item minimal 1.');
      return;
    }

    if (items.some((d) => Number(hargaItem[d.id_detail_produk]) < 0)) {
      setFormError('Harga item tidak boleh negatif.');
      return;
    }

    if (Number(ongkir) < 0) {
      setFormError('Biaya pengiriman tidak boleh negatif.');
      return;
    }

    if (
      biayaTambahan.some(
        (b) => !b.label.trim() || b.nominal === '' || Number(b.nominal) < 0
      )
    ) {
      setFormError(
        'Label dan nominal biaya tambahan wajib diisi dengan nilai yang valid, atau hapus barisnya.'
      );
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

    biayaTambahan.forEach((biaya, i) => {
      fd.append(`biaya_tambahan[${i}][label]`, biaya.label);
      fd.append(`biaya_tambahan[${i}][nominal]`, biaya.nominal);
      fd.append(`biaya_tambahan[${i}][tipe]`, biaya.tipe ?? 'tambah');
    });

    if (fileKontrak) {
      fd.append('file_kontrak', fileKontrak);
    }

    try {
      setIsSubmitting(true);

      await apiClient.post(
        `/admin/pengajuan-layanan/${idPengajuan}/kirim-invoice`,
        fd,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );

      onSuccess?.();
    } catch (err) {
      const errors = err.response?.data?.errors;
      const pesanPertama = errors ? Object.values(errors)[0]?.[0] : null;

      setFormError(
        pesanPertama || err.response?.data?.message || 'Gagal mengirim invoice.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={() => !isSubmitting && onClose()}>
      <Card
        variant="default"
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.modalHeader}>
          <h3>Kirim Invoice</h3>
          <p>
            Atur harga, biaya, dan dokumen kontrak sebelum mengirim invoice.
          </p>
        </div>

        <section className={styles.section}>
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
                <Input
                  name={`jumlah-${d.id_detail_produk}`}
                  type="number"
                  placeholder="Jumlah"
                  value={jumlahItem[d.id_detail_produk] ?? ''}
                  onChange={(e) =>
                    setJumlahItem((prev) => ({
                      ...prev,
                      [d.id_detail_produk]: e.target.value,
                    }))
                  }
                  customInputWrapper={styles.itemInputWrapper}
                />
              ) : (
                <span className={styles.center}>{d.jumlah}</span>
              )}

              <Input
                name={`harga-${d.id_detail_produk}`}
                type="number"
                placeholder="Harga satuan"
                value={hargaItem[d.id_detail_produk] ?? ''}
                onChange={(e) =>
                  setHargaItem((prev) => ({
                    ...prev,
                    [d.id_detail_produk]: e.target.value,
                  }))
                }
                customInputWrapper={styles.itemInputWrapper}
              />

              <span className={styles.right}>
                {formatRupiah(subtotalItem(d))}
              </span>
            </div>
          ))}

          <div className={styles.subtotalRow}>
            <span>Subtotal barang</span>
            <strong>{formatRupiah(subtotalBarang)}</strong>
          </div>
        </section>

        <section className={styles.section}>
          <h4>Biaya Pengiriman</h4>

          <Input
            name="biaya_pengiriman"
            type="number"
            placeholder="Masukkan biaya pengiriman"
            value={ongkir}
            onChange={(e) => setOngkir(e.target.value)}
          />
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <div>
              <h4>Biaya Tambahan</h4>
              <span className={styles.optional}>(Opsional)</span>
            </div>

            {biayaTambahan.length < 10 && (
              <Button
                type="button"
                variant="yellowDarkText"
                onClick={() =>
                  setBiayaTambahan((prev) => [
                    ...prev,
                    { label: '', nominal: '', tipe: 'tambah' },
                  ])
                }
              >
                <Plus size={14} />
                Tambah biaya
              </Button>
            )}
          </div>

          {biayaTambahan.length > 0 ? (
            <div className={styles.additionalList}>
              {biayaTambahan.map((biaya, i) => (
                <div key={i} className={styles.costRow}>
                  <Input
                    name={`label-biaya-${i}`}
                    placeholder="Label biaya"
                    value={biaya.label}
                    onChange={(e) => ubahBiaya(i, 'label', e.target.value)}
                  />

                  <Dropdown
                    value={biaya.tipe ?? 'tambah'}
                    onChange={(value) => ubahBiaya(i, 'tipe', value)}
                    options={[
                      { value: 'tambah', label: 'Tambah' },
                      { value: 'potong', label: 'Potong' },
                    ]}
                  />

                  <Input
                    name={`nominal-biaya-${i}`}
                    type="number"
                    placeholder="Nominal"
                    value={biaya.nominal}
                    onChange={(e) => ubahBiaya(i, 'nominal', e.target.value)}
                  />

                  <Button
                    type="button"
                    variant="red"
                    onClick={() =>
                      setBiayaTambahan((prev) =>
                        prev.filter((_, index) => index !== i)
                      )
                    }
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className={styles.emptyText}>Belum ada biaya tambahan.</p>
          )}
        </section>

        <section className={styles.section}>
          <h4>File Kontrak</h4>

          <FileUpload
            label="Dokumen kontrak"
            accept=".pdf,.doc,.docx"
            file={fileKontrak}
            onChange={setFileKontrak}
            hint={
              data?.file_kontrak && !fileKontrak
                ? `PDF/DOC/DOCX, maks. 5 MB. Kontrak saat ini: ${data.nama_file_kontrak}. Kosongkan jika tidak diganti.`
                : 'Format PDF/DOC/DOCX, maksimal 5 MB.'
            }
          />
        </section>

        <Card variant="subtleGrey" className={styles.summaryBox}>
          <h4>Ringkasan Pembayaran</h4>

          <div className={styles.summaryRow}>
            <span>Subtotal barang</span>
            <span>{formatRupiah(subtotalBarang)}</span>
          </div>

          <div className={styles.summaryRow}>
            <span>Biaya tambahan / potongan</span>
            <span>{formatRupiah(totalTambahan)}</span>
          </div>

          <div className={styles.summaryRow}>
            <span>
              Pajak{' '}
              {persenPajak > 0
                ? `(${Number(persenPajak.toFixed(2))}%)`
                : '(tidak dikenakan)'}
            </span>
            <span>{formatRupiah(nominalPajak)}</span>
          </div>

          <div className={styles.summaryRow}>
            <span>Ongkos kirim</span>
            <span>{formatRupiah(ongkirNum)}</span>
          </div>

          <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
            <strong>Total pembayaran</strong>
            <strong>{formatRupiah(totalBayar)}</strong>
          </div>
        </Card>

        {formError && <p className={styles.errorText}>{formError}</p>}

        <div className={styles.modalActions}>
          <Button
            type="button"
            variant="outlineRed"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Batal
          </Button>

          <Button
            type="button"
            variant="yellowDarkText"
            onClick={handleKirim}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Mengirim...' : 'Kirim'}
            <Send size={16} />
          </Button>
        </div>
      </Card>
    </div>
  );
}
