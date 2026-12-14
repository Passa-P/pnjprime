import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom'; 
import { Megaphone } from 'lucide-react';
import { ROUTES } from '@/constants/routes.constants';

import apiClient from '@/lib/apiClient';
import useMultiStep from '@/hooks/useMultiStep';
import usePersistedState from '@/features/catalog/hooks/usePersistedState';
import { mapRoomDetail } from '@/features/catalog/utils/catalogMapper';
import { getRoomDetailApi } from '@/features/catalog/services/catalogService';

import RuanganBookingSkeleton from './RuanganBookingSkeleton';
import Stepper from '@/components/ui/Stepper/Stepper';
import RuanganBookingSummary from '@/features/ruangan/components/booking/RuanganBookingSummary/RuanganBookingSummary';
import BookingStep1Form from '@/features/ruangan/components/booking/BookingStep1Form/BookingStep1Form';
import BookingStep2Document from '@/features/ruangan/components/booking/BookingStep2Document/BookingStep2Document';
import BookingStep3Addons from '@/features/ruangan/components/booking/BookingStep3Addons/BookingStep3Addons';
import BookingStep4Review from '@/features/ruangan/components/booking/BookingStep4Review/BookingStep4Review';
import Alert from '@/components/ui/Alert/Alert';
import styles from './RuanganBooking.module.css';

const STEP_LABELS = ['Detail Booking', 'Dokumen', 'Add-ons', 'Review'];

const mapProfile = (p) => ({
  pemesan: { nama: p.nama || '', email: p.email || '' },
  savedDocuments: {
    ktpNumber: p.dokumen?.no_ktp || '',
    hasKtpFile: Boolean(p.dokumen?.has_file_ktp),
    npwpNumber: p.dokumen?.no_npwp || '',
    hasNpwpFile: Boolean(p.dokumen?.has_file_npwp),
    companyNpwpNumber: p.dokumen?.no_npwp_perusahaan || '',
    hasCompanyNpwpFile: Boolean(p.dokumen?.has_file_npwp_perusahaan),
  },
});

const getErrorMessage = (err) => {
  const data = err?.response?.data;
  const firstValidation = data?.errors
    ? Object.values(data.errors).flat()[0]
    : null;
  return (
    firstValidation ||
    data?.message ||
    'Gagal menyimpan booking. Silakan coba lagi.'
  );
};

const resolveDocNumbers = (form, saved) => {
  const useSaved = form.useSavedData !== false;

  if (form.bookingType === 'company') {
    const npwp = useSaved
      ? saved.companyNpwpNumber || saved.npwpNumber
      : form.companyNpwpNumber;
    return { no_ktp: null, no_npwp: npwp || null };
  }

  return {
    no_ktp: (useSaved ? saved.ktpNumber : form.ktpNumber) || null,
    no_npwp: (useSaved ? saved.npwpNumber : form.npwpNumber) || null,
  };
};

export default function RuanganBooking() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { currentStep, nextStep, prevStep, goToStep } = useMultiStep(4);

  const isAdmin = location.state?.isAdmin ?? false;
  const isDirektur = location.state?.isDirektur ?? false;
  const existingOrderId = location.state?.orderId;


  const [sudahMengulas, setSudahMengulas] = useState(false);
  const [ulasanTerkirim, setUlasanTerkirim] = useState(null);

  useEffect(() => {
    if (!existingOrderId) return;
    apiClient
      .get(`/pengajuan-layanan/${existingOrderId}/ulasan`)
      .then((res) => {
        if (res.data?.data) {
          setUlasanTerkirim(res.data.data);
          setSudahMengulas(true);
        }
      })
      .catch(() => {});
  }, [existingOrderId]);

  const [ruangan, setRuangan] = useState(null);
  const [pemesan, setPemesan] = useState({ nama: '', email: '' });
  const [savedDocuments, setSavedDocuments] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [paymentProof, setPaymentProof] = useState(null);
  const [isSubmittingPayment, setIsSubmittingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [rejectReason] = useState('Ruangan tidak tersedia');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  const [bookingStatus, setBookingStatus] = useState(
    location.state?.bookingStatus || 'review'
  );

  const [formData, setFormData, clearDraft] = usePersistedState(
    existingOrderId ? `booking-view-${existingOrderId}` : `booking-draft-${id}`,
    {
      bookingNumber: '', fullName: '', email: '', bookingDate: '', orderDate: '',
      startTime: '', endTime: '', checkInTime: '', checkOutTime: '', session: '',
      purpose: '', participants: '', marketingCode: '', additionalRequests: '',
      bookingType: '', useSavedData: true, ktpNumber: '', ktpFile: null,
      npwpNumber: '', npwpFile: null, companyNpwpNumber: '', companyNpwpFile: null,
      selectedAddons: [], taxAmount: 0,
    }
  );

  const [persistedStep, setPersistedStep] = usePersistedState(
    existingOrderId ? `booking-view-step-${existingOrderId}` : `booking-step-${id}`,
    1
  );

  useEffect(() => {
    if (persistedStep !== currentStep) {
      goToStep(persistedStep);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setPersistedStep(currentStep);
  }, [currentStep, setPersistedStep]);

  const [finalTotal, setFinalTotal] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  useEffect(() => {
    if (currentStep > 1 && !formData.bookingDate && !isAdmin) {
      goToStep(1);
      setPersistedStep(1);
    }
  }, [currentStep, formData.bookingDate, goToStep, setPersistedStep, isAdmin]);

  // 👇 FETCH DATA (ROOM, PROFILE, & DETAIL RIWAYAT)
  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setIsLoading(true);
      setLoadError('');
      try {
        // Tarik data ruangan (selalu, biar nama ruangan muncul di Review)
        const roomRes = await apiClient.get(`/ruangan/${id}`);
        if (cancelled) return;
        let availabilityData = {};
        try {
          const katalog = await getRoomDetailApi(id);
          availabilityData = katalog.availabilityData ?? {};
        } catch {
          /* gagal ambil ketersediaan: validasi frontend dilewati, backend tetap menolak bentrok */
        }
        if (cancelled) return;
        setRuangan({ ...mapRoomDetail(roomRes.data.data), availabilityData });

        // Tarik data profil (Cuma kalau bukan admin)
        if (!isAdmin) {
           const profileRes = await apiClient.get('/pemesan/profil');
           if (cancelled) return;
           const profile = mapProfile(profileRes.data.data);
           setPemesan(profile.pemesan);
           setSavedDocuments(profile.savedDocuments);
        }

        // Kalau dari riwayat, tarik data detail pengajuan
        if (existingOrderId) {
          const detailRes = await apiClient.get(`/pengajuan-layanan/${existingOrderId}`);
          if (cancelled) return;
          const data = detailRes.data.data;
          const detail = data.detail_ruangans?.[0];
          
          setFormData(prev => ({ 
            ...prev, 
            bookingDate: detail?.tanggal_mulai || '', 
            startTime: detail?.jam_mulai || '',
            endTime: detail?.jam_selesai || '',
            estimasiDatang: (detail?.estimasi_datang || '').slice(0, 5),
            estimasiSelesai: (detail?.estimasi_selesai || '').slice(0, 5),
            purpose: detail?.keperluan || '',
            participants: detail?.jumlah_peserta || '',
            bookingNumber: data.nomor_booking || '',
            waktuKadaluarsa: data.pembayaran?.waktu_kadaluarsa || null,
            totalPrice: data.pembayaran?.jumlah_bayar || 0,
            paymentProofUrl: data.pembayaran?.bukti_pembayaran || null,
            paymentStatus: data.pembayaran?.status_verifikasi || null,
            paymentId: data.pembayaran?.id_pembayaran || null,
            paymentMethodName: data.pembayaran?.metode_pembayaran?.nama_metode || 'Transfer Manual',
            bookingType: detail?.tipe_pemesan || 'individual',
            ktpNumber: detail?.no_ktp || '',
            npwpNumber: detail?.no_npwp || '',
            useSavedData: false,
            selectedAddons: (detail?.addons || []).map((a, i) => ({
              id: `${a.nama}-${i}`,
              name: a.nama,
              quantity: a.jumlah,
              unitPrice: Number(a.harga_satuan) || 0,
              totalPrice: (Number(a.harga_satuan) || 0) * (Number(a.jumlah) || 0),
            })),
          }));
          
          if (data.status_pengajuan === 'Menunggu Verifikasi') setBookingStatus('pending');
          if (['Disetujui', 'Diproses'].includes(data.status_pengajuan)) setBookingStatus('approved');
          if (data.status_pengajuan === 'Menunggu Verifikasi Pembayaran') setBookingStatus('verifying');
          if (data.status_pengajuan === 'Pembayaran Ditolak') setBookingStatus('approved');
          if (data.status_pengajuan === 'Selesai') setBookingStatus('finished');
          if (data.status_pengajuan === 'Ditolak' || data.status_pengajuan === 'Dibatalkan') setBookingStatus('cancelled');

          goToStep(4);
        }

      } catch (err) {
        if (!cancelled) {
          setLoadError(
            err?.response?.status === 404
              ? 'Data ruangan atau profil tidak ditemukan.'
              : 'Gagal memuat data booking.'
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [id, existingOrderId, isAdmin, goToStep, setFormData]);

  if (isLoading) {
    return <RuanganBookingSkeleton />;
  }

  if (loadError || !ruangan) {
    return (
      <div className={styles.pageWrapper}>
        <div className={styles.errorBanner}>
          {loadError || 'Ruangan tidak ditemukan.'}
        </div>
      </div>
    );
  }

  const addonTotal = (formData.selectedAddons || []).reduce(
    (total, addon) => total + (Number(addon.totalPrice) || 0),
    0
  );
  const totalBooking = ruangan.rawPrice + addonTotal;

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleStepNext = (stepData) => {
    setFormData((prev) => ({ ...prev, ...stepData }));
    nextStep();
  };

  const saveDocumentsToProfile = async () => {
    const fd = new FormData();
    fd.append('tipe_pemesan', formData.bookingType);

    if (formData.bookingType === 'company') {
      fd.append('no_npwp_perusahaan', formData.companyNpwpNumber || '');
      if (formData.companyNpwpFile) {
        fd.append('file_npwp_perusahaan', formData.companyNpwpFile);
      }
    } else {
      fd.append('no_ktp', formData.ktpNumber || '');
      fd.append('no_npwp', formData.npwpNumber || '');
      if (formData.ktpFile) fd.append('file_ktp', formData.ktpFile);
      if (formData.npwpFile) fd.append('file_npwp', formData.npwpFile);
    }

    await apiClient.post('/pemesan/dokumen', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  };

  const handleSubmitBooking = async () => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError('');

    try {
      if (formData.useSavedData === false && !isAdmin) {
        await saveDocumentsToProfile();
      }

      const docNumbers = resolveDocNumbers(formData, savedDocuments);

      const payload = {
        keterangan: formData.additionalRequests || null,
        tipe_pemesan: formData.bookingType || null,
        no_ktp: docNumbers.no_ktp,
        no_npwp: docNumbers.no_npwp,
        kode_marketing: formData.marketingCode || null,
        ruangan_items: [
          {
            id_ruangan: ruangan.id,
            tanggal_mulai: formData.bookingDate,
            tanggal_selesai: formData.bookingDate,
            jam_mulai: formData.startTime || null,
            estimasi_datang: formData.estimasiDatang || null,
            estimasi_selesai: formData.estimasiSelesai || null,
            jumlah: 1,
            jumlah_peserta: Number(formData.participants) || null,
            keperluan: formData.purpose,
            permintaan_tambahan: formData.additionalRequests || null,
            addons: (formData.selectedAddons || []).map((a) => ({
              nama: a.name,
              jumlah: Number(a.quantity) || 1,
            })),
          },
        ],
      };

      const res = await apiClient.post('/pengajuan-layanan', payload);
      const pengajuan = res.data.data;

      setFinalTotal(Number(pengajuan.pembayaran?.jumlah_bayar) || totalBooking);
      setFormData((prev) => ({
        ...prev,
        bookingNumber: pengajuan.nomor_booking || '',
        orderDate: pengajuan.tanggal_pengajuan || new Date().toISOString(),
        taxAmount: Number(pengajuan.nominal_pajak) || 0,
      }));

      setBookingStatus('pending');
      clearDraft();
      setPersistedStep(1);

      return true;
    } catch (err) {
      setSubmitError(getErrorMessage(err));
      window.scrollTo(0, 0);

      return false;
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleVerifikasiPembayaran = async (status, catatan = null) => {
    if (!formData.paymentId || isSubmittingPayment) return false;
    if (status === 'Ditolak' && !catatan?.trim()) return false;

    setIsSubmittingPayment(true);

    try {
      await apiClient.patch(
        `/admin/pembayaran/${formData.paymentId}/verifikasi`,
        {
          status_verifikasi: status,
          catatan,
        }
      );

      return true;
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal memverifikasi pembayaran.');
      return false;
    } finally {
      setIsSubmittingPayment(false);
    }
  };

  const handleSubmitPayment = async () => {
    if (!paymentProof || !existingOrderId || isSubmittingPayment) return false;

    setIsSubmittingPayment(true);
    setPaymentError('');

    try {
      const body = new FormData();
      body.append('bukti_pembayaran', paymentProof);

      await apiClient.post(
        `/pengajuan-layanan/${existingOrderId}/bukti-pembayaran`,
        body,
        { headers: { 'Content-Type': 'multipart/form-data' } },
      );

      return true;
    } catch (err) {
      console.error('Gagal kirim bukti:', err.response?.data || err.message);

      setPaymentError(
        err.response?.data?.message ||
          'Gagal mengirim bukti pembayaran. Silakan coba lagi.',
      );

      return false;
    } finally {
      setIsSubmittingPayment(false);
    }
  };

  // 👇 FUNGSI VERIFIKASI ADMIN
  const handleAdminVerifikasi = async (status) => {
    if (!existingOrderId) return false;

    setIsSubmitting(true);

    try {
      await apiClient.patch(
        `/admin/pengajuan-layanan/${existingOrderId}/verifikasi`,
        {
          status_pengajuan: status,
          catatan_verifikasi:
            status === 'Ditolak' ? 'Ruangan tidak tersedia' : null,
        }
      );

      return true;
    } catch (error) {
      alert('Gagal memverifikasi pengajuan');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFinishOrder = async () => {
    if (!existingOrderId) return false;

    try {
      await apiClient.patch(`/pengajuan-layanan/${existingOrderId}/selesai`);
      setBookingStatus('finished');
      return true;
    } catch (error) {
      alert(error.response?.data?.message || 'Gagal menyelesaikan pesanan.');
      return false;
    }
  };

  const handleSubmitRating = async ({ rating, review }) => {
    if (!existingOrderId) return;
    try {
      const res = await apiClient.post(`/pengajuan-layanan/${existingOrderId}/ulasan`, {
        rating,
        komentar: review?.trim() || null,
      });
      setUlasanTerkirim(
        res.data?.data || { rating, komentar: review?.trim() || null }
      );
      setSudahMengulas(true);
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal mengirim ulasan.');
    }
  };

  return (
    <div className={styles.pageWrapper}>
      {bookingStatus === 'cancelled' && (
        <div className={styles.cancelledAlertBanner}>
          <div className={styles.alertIconWrapper}><Megaphone size={18} /></div>
          <div className={styles.alertContent}>
            <h4>Pesanan Ditolak Admin!</h4>
            <p>Pesan : {rejectReason}</p>
          </div>
        </div>
      )}

      {submitError && (
        <div className={styles.cancelledAlertBanner}>
          <div className={styles.alertIconWrapper}><Megaphone size={18} /></div>
          <div className={styles.alertContent}>
            <h4>{submitError}</h4>
          </div>
        </div>
      )}

      {!isAdmin && (
        <Stepper
          className={styles.stepperWrapper}
          steps={STEP_LABELS}
          currentStep={currentStep}
          completedStep={currentStep === 4 && ['approved', 'cancelled', 'finished'].includes(bookingStatus) ? 4 : 0}
        />
      )}

      <div className={styles.checkoutGrid}>
        <div className={styles.leftColumn}>
          {!isAdmin && currentStep === 1 && (
            <BookingStep1Form ruangan={ruangan} pemesan={pemesan} formData={formData} onNext={handleStepNext} />
          )}

          {!isAdmin && currentStep === 2 && (
            <BookingStep2Document formData={formData} onPrev={prevStep} onNext={handleStepNext} savedDocuments={savedDocuments} />
          )}

          {!isAdmin && currentStep === 3 && (
            <BookingStep3Addons ruangan={ruangan} formData={formData} onChange={handleFormChange} onPrev={prevStep} onNext={nextStep} />
          )}

          {(currentStep === 4 || isAdmin) && (
            <BookingStep4Review
              ruangan={ruangan}
              formData={{ ...formData, totalPrice: finalTotal ?? totalBooking }}
              savedDocuments={savedDocuments}
              bookingStatus={bookingStatus}
              paymentProof={paymentProof}
              isDirektur={isDirektur}
              isAdmin={isAdmin} 
              isSubmitting={isSubmitting}
              onUploadProof={setPaymentProof}
              onSubmitPayment={handleSubmitPayment}
              onPaymentSuccess={() =>
                navigate(ROUTES.MY_ORDERS, { replace: true })
              }
              onVerifyPayment={isAdmin ? handleVerifikasiPembayaran : undefined}
              // onFinish={!isAdmin ? handleFinishOrder : undefined}
              isSubmittingPayment={isSubmittingPayment}
              paymentError={paymentError}
              onGoToStep={goToStep}
              onPrev={prevStep}
              onSubmit={isAdmin ? () => handleAdminVerifikasi('Disetujui') : handleSubmitBooking}
              onReject={isAdmin ? () => handleAdminVerifikasi('Ditolak') : undefined}
              orderId={existingOrderId}
            />
          )}
        </div>

        <div className={styles.rightColumn}>
          <RuanganBookingSummary
            ruangan={ruangan}
            selectedAddons={formData.selectedAddons}
            totalBooking={finalTotal ?? totalBooking}
            showAddons={currentStep >= 3 || isAdmin}
            bookingStatus={bookingStatus}
            onFinishOrder={handleFinishOrder}
            onSubmitRating={handleSubmitRating}
            sudahMengulas={sudahMengulas}
            ulasan={ulasanTerkirim}
            isPaid={formData.paymentStatus === 'Lunas'}
            isAdmin={isAdmin}
            onBack={() => navigate(-1)}
          />
        </div>
      </div>
    </div>
  );
}