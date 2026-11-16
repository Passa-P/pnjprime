import { useState } from 'react';
import {
  Package2, FileText, SquarePen, Info, ChevronLeft, ChevronRight,
  Megaphone, XCircle, CheckCircle2, Clock, ClockFading, Copy, Landmark,
} from 'lucide-react';
import { FaCircleCheck, FaCircleXmark } from 'react-icons/fa6';

import FileDropzone from '@/components/ui/FileDropzone/FileDropzone';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Checkbox from '@/components/ui/Checkbox/Checkbox';

import styles from './BookingStep3Review.module.css';

const formatRupiah = (value) => `Rp${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`;

export default function BookingStep3Review({
  produk,
  formData = {},
  bookingResult = null, 
  paymentProof,
  onUploadProof,
  bookingStatus = 'review', 
  onGoToStep,
  onPrev,
  onSubmit,
  onReject,
  isSubmitting,
  isAdmin = false, 
}) {
  const [agreed, setAgreed] = useState(false);
  const [copiedText, setCopiedText] = useState('');

  const isSubmitted = bookingStatus !== 'review';
  
  // Tampilkan form review kalau statusnya 'review' ATAU (Admin dan status 'pending')
  const showReviewCard = bookingStatus === 'review' || (isAdmin && bookingStatus === 'pending');

  const fallbackPrice = typeof produk.price === 'number' ? produk.price : Number(produk.price?.replace(/\D/g, '') || 0);
  const totalPrice = Number(bookingResult?.pembayaran?.jumlah_bayar) || fallbackPrice;

  const hasKtp = formData.useSavedData ? true : Boolean(formData.ktpFile);
  const hasNpwp = formData.useSavedData ? true : Boolean(formData.npwpFile || formData.companyNpwpFile);

  const bookingTime = formData.bookingTime || '09:00';
  const returnTime = formData.returnTime || '16:00';
  const bookingDate = formData.bookingDate ? new Date(formData.bookingDate) : new Date();

  const formattedDate = bookingDate.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const formattedDateShort = bookingDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  
  const nomorBooking = bookingResult?.nomor_booking || '';
  const npwpNumber = (formData.bookingType === 'company' ? formData.companyNpwpNumber : formData.npwpNumber) || '-';

  const handleCopy = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(''), 2000);
  };

  // 👇 AMBIL DATA BANK DARI DATABASE
  const bankName = bookingResult?.pembayaran?.metode_pembayaran?.nama_metode || 'Transfer Manual';
  const accountNumber = bookingResult?.pembayaran?.metode_pembayaran?.nomor_rekening || bookingResult?.pembayaran?.va_number || 'Belum Tersedia';
  const accountName = bookingResult?.pembayaran?.metode_pembayaran?.atas_nama || 'PNJ Prime Official';

  return (
    <div className={styles.stepContainer}>
      
      {/* 1. FORM REVIEW / VERIFIKASI ADMIN */}
      {showReviewCard && (
        <Card variant="noBorder" className={styles.formCard}>
          <div className={styles.formHeader}>
            <h2>{isAdmin ? 'Verifikasi Pengajuan' : 'Review & Konfirmasi'}</h2>
            <p>{isAdmin ? 'Periksa detail pengajuan sebelum menyetujui' : 'Periksa kembali detail booking Anda sebelum submit'}</p>
          </div>

          <div className={styles.reviewCard}>
            <div className={styles.reviewCardHeader}>
              <div className={styles.iconBox}><Package2 size={16} className={styles.headerIcon} /></div>
              <h3>Detail Produk & Waktu</h3>
            </div>
            <div className={styles.dataGrid}>
              <div className={styles.dataCol}><span className={styles.dataLabel}>Produk</span><strong className={styles.dataTitle}>{produk.name}</strong><span className={styles.dataSub}>{produk.subName}</span></div>
              <div className={styles.dataCol}><span className={styles.dataLabel}>Tanggal & Waktu</span><strong className={styles.dataTitle}>{formattedDate}</strong><span className={styles.dataSub}>{bookingTime} – {returnTime}</span></div>
              <div className={styles.dataCol}><span className={styles.dataLabel}>Tujuan</span><span className={styles.dataTitle}>{formData.purpose || '-'}</span></div>
              <div />
              <div className={styles.dataColFull}><span className={styles.dataLabel}>Permintaan Tambahan</span><span className={styles.dataValue}>{formData.additionalRequests || '-'}</span></div>
            </div>
            {!isSubmitted && !isAdmin && (
              <button type="button" className={styles.editButton} onClick={() => onGoToStep?.(1)}><SquarePen size={15} /> Edit Detail</button>
            )}
          </div>

          <div className={styles.reviewCard}>
            <div className={styles.reviewCardHeader}>
              <div className={styles.iconBox}><FileText size={16} className={styles.headerIcon} /></div>
              <h3>Dokumen & Tipe Pemesanan</h3>
            </div>
            <div className={styles.dataGrid}>
              <div className={styles.dataCol}><span className={styles.dataLabel}>Tipe Pemesanan</span><span className={styles.badgeIndividu}>{formData.bookingType === 'company' ? 'Perusahaan' : 'Individu'}</span></div>
              <div className={styles.dataCol}><span className={styles.dataLabel}>Sumber Dokumen</span><strong className={styles.dataTitle}>{isAdmin ? 'Tercatat pada pesanan' : (formData.useSavedData !== false ? 'Dari Profil' : 'Dokumen Baru')}</strong></div>
              
              {formData.bookingType !== 'company' && (
                <>
                  <div className={styles.dataCol}><span className={styles.dataLabel}>Nomor KTP</span><strong className={styles.dataTitle}>{formData.ktpNumber || '-'}</strong></div>
                  {isAdmin ? <div /> : (
                    <div className={styles.dataCol}><span className={styles.dataLabel}>File KTP</span><span className={hasKtp ? styles.statusAvailable : styles.statusUnavailable}>{hasKtp ? 'Tersedia' : 'Belum tersedia'}</span></div>
                  )}
                </>
              )}
              
              <div className={styles.dataCol}><span className={styles.dataLabel}>Nomor NPWP</span><strong className={styles.dataTitle}>{npwpNumber}</strong></div>
              {isAdmin ? <div /> : (
                <div className={styles.dataCol}><span className={styles.dataLabel}>File NPWP</span><span className={hasNpwp ? styles.statusAvailable : styles.statusUnavailable}>{hasNpwp ? 'Tersedia' : 'Belum tersedia'}</span></div>
              )}
            </div>
            {!isSubmitted && !isAdmin && (
              <button type="button" className={styles.editButton} onClick={() => onGoToStep?.(2)}><SquarePen size={15} /> Edit Dokumen</button>
            )}
          </div>

          {!isAdmin && (
            <div className={styles.termsCard}>
              <Checkbox id="terms-checkbox" label="Saya menyetujui syarat dan ketentuan" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
              <ul className={styles.termsList}>
                <li>Booking ini bersifat permintaan dan menunggu persetujuan admin</li>
                <li>Total harga final akan dikonfirmasi oleh admin</li>
                <li>Pembayaran dilakukan setelah booking disetujui</li>
              </ul>
            </div>
          )}

          {!isAdmin && (
            <div className={styles.infoBanner}>
              <div className={styles.infoBannerHeader}><Info size={18} className={styles.infoIcon} /><span>Setelah Submit:</span></div>
              <ol className={styles.numberedInfoList}>
                <li>Booking Anda akan masuk status <strong>Pending</strong></li>
                <li>Admin akan mereview dan mengkonfirmasi ketersediaan</li>
                <li>Anda akan menerima notifikasi approval/rejection</li>
              </ol>
            </div>
          )}

          {/* TOMBOL AKSI (ADMIN vs CUSTOMER) */}
          <div className={styles.navigationRow}>
            {isAdmin ? (
              <>
                <Button variant="outline" onClick={onReject} style={{ borderColor: 'red', color: 'red' }} disabled={isSubmitting}>
                  <XCircle size={18} /> Tolak Pesanan
                </Button>
                <Button variant="yellowDarkText" onClick={onSubmit} disabled={isSubmitting}>
                  {isSubmitting ? 'Menyimpan...' : <><CheckCircle2 size={18} /> Setujui Pesanan</>}
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={onPrev} disabled={isSubmitting}><ChevronLeft size={18} /> Kembali</Button>
                <Button variant="yellowDarkText" className={styles.nextBtn} onClick={onSubmit} disabled={!agreed || isSubmitting}>
                  {isSubmitting ? 'Menyimpan...' : 'Simpan Booking'} <ChevronRight size={18} />
                </Button>
              </>
            )}
          </div>
        </Card>
      )}

      {/* 2. HERO CARD SUKSES / PENDING */}
      {isSubmitted && !showReviewCard && (
        <Card variant="softGradient" className={styles.heroCard}>
          <div className={bookingStatus === 'cancelled' ? styles.cancelledIconWrapper : styles.successIconWrapper}>
            {bookingStatus === 'cancelled' ? <FaCircleXmark size={32} /> : <FaCircleCheck size={32} />}
          </div>
          {bookingStatus !== 'cancelled' && <div className={styles.badgeSuccess}>BOOKINGAN BERHASIL DIKIRIM</div>}
          <h2 className={styles.heroTitle}>{bookingStatus === 'cancelled' ? 'Pesanan di Batalkan' : 'Pesanan Berhasil Dibuat!'}</h2>
          <p className={styles.heroSubtitle}>
            {bookingStatus === 'cancelled' ? 'Pesanan Tidak tersedia / Kadaluarsa, Pesanan Telah di Batalkan.' : 'Pesanan anda berhasil tercatat dalam sistem dan kini sedang menunggu persetujuan serta konfirmasi dari admin.'}
          </p>

          <div className={styles.gridSummaryContainer}>
            <div className={styles.summaryGridBox}>
                <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>NOMOR BOOKINGAN</span>
                {bookingStatus === 'approved' || bookingStatus === 'pending' ? (
                  <div className={styles.copyRow}>
                    <strong className={styles.summaryValueTitle}>
                      {nomorBooking || '-'}
                    </strong>
                    {nomorBooking && (
                      <button type="button" className={styles.copyBtnInline} onClick={() => handleCopy(nomorBooking)}>
                        <Copy size={14} /> {copiedText === nomorBooking ? 'Tersalin' : 'Salin'}
                      </button>
                    )}
                  </div>
                ) : (
                  <span className={styles.summaryValueTitle}>Akan muncul setelah pembayaran!</span>
                )}
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>STATUS PEMESANAN</span>
                {bookingStatus === 'cancelled' ? (
                  <div className={styles.statusApprovalBadge}><XCircle size={14} /> Di Batalkan Admin</div>
                ) : bookingStatus === 'approved' ? (
                  <div className={styles.statusApprovalBadge}><CheckCircle2 size={14} /> Telah Disetujui Oleh Admin</div>
                ) : (
                  <div className={styles.statusApprovalBadge}><ClockFading size={16} /> Menunggu Konfirmasi</div>
                )}
              </div>
              <div className={styles.summaryItem}><span className={styles.summaryLabel}>PRODUK TERPILIH</span><strong className={styles.summaryValueTitle}>{produk.name}</strong><span className={styles.summaryValueSub}>{produk.subName}</span></div>
              <div className={styles.summaryItem}><span className={styles.summaryLabel}>JADWAL & TOTAL BIAYA</span><strong className={styles.summaryValueTitle}>{formattedDateShort}, {bookingTime} - {returnTime} WIB</strong><span className={styles.summaryPriceText}>Total: {formatRupiah(totalPrice)}</span></div>
            </div>
          </div>
        </Card>
      )}

      {/* 3. INFO BANNER PENDING */}
      {bookingStatus === 'pending' && !isAdmin && (
         <div className={styles.submittedInfoCard} style={{ marginTop: '1.5rem', border: '1px solid #e5e7eb', borderRadius: '12px' }}>
           <div className={styles.submittedInfoIconBox}><Megaphone size={18} /></div>
           <div className={styles.submittedInfoText}>
             <h4>Informasi</h4>
             <p>Bookingan berhasil, mohon tunggu persetujuan admin sebelum melakukan pembayaran.</p>
           </div>
         </div>
      )}

      {/* 4. CARD PEMBAYARAN (DARI DATABASE) */}
      {bookingStatus === 'approved' && !isAdmin && (
        <Card variant="noBorder" className={styles.paymentCard} style={{ marginTop: '2rem' }}>
          <div className={styles.submittedInfoCard}>
            <div className={styles.submittedInfoIconBox}><Megaphone size={18} /></div>
            <div className={styles.submittedInfoText}>
              <h4>Informasi</h4>
              <p>Bookingan berhasil disetujui oleh admin, segera lakukan pembayaran melalui Transfer Bank di bawah ini.</p>
            </div>
          </div>

          <div className={styles.vaHeader}>
            <div className={styles.bankMeta}>
              <div className={styles.bankIconWrapper}><Landmark size={24} /></div>
              <div>
                <h3 className={styles.bankTitle}>Transfer Manual - {bankName}</h3>
                <p className={styles.bankSubtitle}>Konfirmasi Pesanan Dalam 24 jam</p>
              </div>
            </div>
            <div className={styles.statusBadge}>
              <Clock size={12} color="var(--color-amber)" />
              <span>Menunggu Pembayaran</span>
            </div>
          </div>

          <div className={styles.billGrid}>
            <div className={styles.billCard}>
              <div className={styles.billMetaLabel}>Total Tagihan</div>
              <div className={styles.billAmount}>{formatRupiah(totalPrice)}</div>
            </div>
            <div className={styles.statusCard}>
              <div className={styles.billMetaLabel}>Batas Waktu Pembayaran</div>
              <div className={styles.timerCount}>23:59:00</div>
            </div>
          </div>

          <div className={styles.vaNumberSection}>
            <label className={styles.sectionLabel}>Nomor Rekening</label>
            <div className={styles.vaInputWrapper}>
              <div>
                <span className={styles.vaNumberText}>{accountNumber}</span>
                <p style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>a.n. {accountName}</p>
              </div>
              {accountNumber !== 'Belum Tersedia' && (
                <Button variant="yellowDarkText" className={styles.copyBtn} onClick={() => handleCopy(accountNumber)}>
                  <Copy size={14} /> {copiedText === accountNumber ? 'Tersalin' : 'Salin'}
                </Button>
              )}
            </div>
          </div>

          <div className={styles.instructionBox}>
            <span className={styles.instructionTitle}>Instruksi Singkat</span>
            <p className={styles.instructionText}>
              Transfer melalui ATM, m-Banking, E-Wallet menggunakan Nomor Rekening di atas. Simpan bukti transaksi Anda.
            </p>
          </div>

          <div className={styles.uploadSection}>
            <FileDropzone
              label="Upload Bukti Pembayaran"
              file={paymentProof}
              onFileChange={onUploadProof}
            />
          </div>

          <div className={styles.navigationRow}>
            <Button variant="outlineYellowDarkText" className={styles.backBtn} onClick={onPrev}>
              <ChevronLeft size={16} /> Kembali
            </Button>
            <Button variant="yellowDarkText" disabled={!paymentProof}>
              Konfirmasi Pesanan <ChevronRight size={16} />
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}