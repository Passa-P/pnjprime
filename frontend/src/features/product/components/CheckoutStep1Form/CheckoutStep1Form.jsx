import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Card from '@/components/ui/Card/Card';
import styles from './CheckoutStep1Form.module.css';

export default function CheckoutStep1Form({ formData, onChange }) {
  return (
    <div className={styles.stepContainer}>
      {/* Card 1: Detail Pesanan */}
      <Card variant="default" className={styles.sectionCard}>
        <h3>Detail Pesanan</h3>

        <div className={styles.inputsGrid}>
          <Input
            label="Nama lengkap"
            placeholder="Masukkan nama lengkap"
            value={formData.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
          />

          <Input
            label="No Telepon / Whatsapp"
            placeholder="Masukkan no telepon"
            value={formData.phone}
            onChange={(e) => onChange('phone', e.target.value)}
          />

          <div className={styles.fullRow}>
            <Textarea
              label="Alamat Lengkap"
              placeholder="Jl. Merdeka II, Kec. pasar baru, Blok B, No.3, Jakarta"
              value={formData.address}
              onChange={(e) => onChange('address', e.target.value)}
            />
          </div>

          {/* Placeholder Select / Dropdown Component */}
          <div className={styles.dropdownGrid}>
            <div>
              <div className={styles.placeholderSelect}>
                [Dropdown: DKI Jakarta ▼]
              </div>
            </div>

            <div>
              <div className={styles.placeholderSelect}>
                [Dropdown: Jakarta ▼]
              </div>
            </div>

            <div>
              <div className={styles.placeholderSelect}>
                [Dropdown: Pasar Baru ▼]
              </div>
            </div>
          </div>

          <Input
            label="Kode Pos"
            placeholder="Masukan kode pos"
            value={formData.postalCode}
            onChange={(e) => onChange('postalCode', e.target.value)}
          />

          <Input
            label="Catatan"
            placeholder="Ketik Sesuatu"
            value={formData.notes}
            onChange={(e) => onChange('notes', e.target.value)}
          />
        </div>
      </Card>

      {/* Card 2: Pilih Metode Pengiriman */}
      <Card variant="default" className={styles.sectionCard}>
        <h3>Pilih Metode Pengiriman</h3>

        {/* Placeholder Radio Option */}
        <div className={styles.placeholderRadioGroup}>
          <div className={styles.radioCard}>
            <span>●</span>
            <div>
              <strong>Reguler (JNE / JNT / SiCepat)</strong>
              <span>Estimasi Tiba: 2-3 Hari</span>
            </div>
            <span>Rp 15.000</span>
          </div>

          <div className={styles.radioCard}>
            <span>○</span>
            <div>
              <strong>Express (Go-Send / GrabInstant)</strong>
              <span>Estimasi Tiba: Hari ini 2-5 Jam</span>
            </div>
            <span>Rp 45.000</span>
          </div>
        </div>
      </Card>

      {/* Card 3: Pilih Metode Pembayaran */}
      <Card variant="default" className={styles.sectionCard}>
        <h3>Pilih Metode Pembayaran</h3>

        {/* Placeholder Radio Grid */}
        <div className={styles.paymentGrid}>
          <div className={styles.radioCard}>
            <span>●</span>
            <div>
              <strong>Transfer Bank</strong>
              <span>BCA, Mandiri, BNI, BRI (Verifikasi Otomatis)</span>
            </div>
          </div>

          <div className={styles.radioCard}>
            <span>○</span>
            <div>
              <strong>Kartu Kredit / Debit</strong>
              <span>Visa, Mastercard, JCB (Cicilan 0%)</span>
            </div>
          </div>

          <div className={styles.radioCard}>
            <span>○</span>
            <div>
              <strong>E-wallet</strong>
              <span>GoPay, DANA, OVO, Shopeepay</span>
            </div>
          </div>

          <div className={styles.radioCard}>
            <span>○</span>
            <div>
              <strong>COD (Bayar di Tempat)</strong>
              <span>Bayar tunai saat kurir tiba di lokasi</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
