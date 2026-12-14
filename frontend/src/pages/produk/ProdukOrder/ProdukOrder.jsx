import { useEffect, useState, useRef } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';

import ProdukOrderSkeleton from './ProdukOrderSkeleton';
import useMultiStep from '@/hooks/useMultiStep';
import { ROUTES } from '@/constants/routes.constants';
import Stepper from '@/components/ui/Stepper/Stepper';
import ProdukOrderSummary from '@/features/produk/components/purchase/ProdukOrderSummary/ProdukOrderSummary';
import OrderStep1Form from '@/features/produk/components/purchase/OrderStep1Form/OrderStep1Form';
import OrderStep2Payment from '@/features/produk/components/purchase/OrderStep2Payment/OrderStep2Payment';
import OrderStep3Success from '@/features/produk/components/purchase/OrderStep3Success/OrderStep3Success';
import useCatalogDetail from '@/features/catalog/hooks/useCatalogDetail';
import {
  getProductDetailApi,
  getUserProfileApi,
  getShippingMethodsApi,
  getPaymentMethodsApi,
} from '@/features/catalog/services/catalogService';
import useAuth from '@/features/auth/hooks/useAuth';
import apiClient from '@/lib/apiClient';
import formatOrderNumber from '@/utils/formatOrderNumber';
import styles from './ProdukOrder.module.css';
import Button from '@/components/ui/Button/Button';
import KontrakPreview from '@/features/produk/components/purchase/KontrakPreview/KontrakPreview';

const flowFromTipeAlur = (tipeAlur) => {
  if (tipeAlur === 'rekening_kampus') return 'manual';
  if (tipeAlur === 'payment_gateway') return 'gateway';
  return null;
};

const paymentInfoFrom = (pembayaran) => ({
  expiresAt: pembayaran?.waktu_kadaluarsa ?? null,
  vaNumber: pembayaran?.va_number ?? null,
});

const bookingStatusFrom = (statusPengajuan) => {
  if (statusPengajuan === 'Selesai') return 'finished';
  if (['Disetujui', 'Diproses'].includes(statusPengajuan)) return 'approved';
  if (['Dibatalkan', 'Ditolak'].includes(statusPengajuan)) return 'cancelled';
  return 'pending';
};

export default function ProdukOrder() {
  const navigate = useNavigate();
  const orderFormRef = useRef(null);
  const verifyingRef = useRef(false);
  const location = useLocation();
  const { id } = useParams();
  const { user, isLoading } = useAuth();

  const isAdmin = location.state?.isAdmin ?? false;
  const isDirektur = location.state?.isDirektur ?? false;

  const [promoCode, setPromoCode] = useState('');
  const [paymentProof, setPaymentProof] = useState(null);
  const quantity = location.state?.quantity ?? 1;

  const [idPengajuan, setIdPengajuan] = useState(
    location.state?.orderId ?? null
  );

  const [orderInitialDataLoading, setOrderInitialDataLoading] = useState(true);
  const [shippingOptions, setShippingOptions] = useState([]);
  const [manualPaymentOptions, setManualPaymentOptions] = useState([]);
  const [gatewayPaymentOptions, setGatewayPaymentOptions] = useState([]);
  const [formData, setFormData] = useState({
    fullName: user?.name || user?.nama_user || '',
    phone: user?.noTelp || user?.no_telp || '',
    email: user?.email || '',
    address: user?.alamat || user?.address || '',
    provinceId: '',
    regencyId: '',
    districtId: '',
    postalCode: '',
    notes: '',
    shippingMethod: '',
    paymentMethod: '',
  });

  const {
    item: produk,
    loading,
    error,
  } = useCatalogDetail(getProductDetailApi, id);

  useEffect(() => {
    if (isAdmin) {
      setOrderInitialDataLoading(false);
      return;
    }

    if (isLoading || !user || loading || !produk) return;

    let alive = true;

    const fetchOrderInitialData = async () => {
      try {
        const [userResult, shippingResult, paymentResult, gatewayResult] =
          await Promise.allSettled([
            getUserProfileApi(),
            getShippingMethodsApi(),
            getPaymentMethodsApi({ kategori: 'rekening_kampus' }),
            getPaymentMethodsApi({ kategori: 'payment_gateway' }),
          ]);

        if (!alive) return;

        if (userResult.status === 'fulfilled' && userResult.value) {
          const profile = userResult.value;

          setFormData((prev) => ({
            ...prev,
            fullName: profile.nama_user || '',
            phone: profile.no_telp || '',
            email: profile.email || '',
            address: profile.alamat || '',
            provinceId: profile.id_provinsi ?? '',
            regencyId: profile.id_kota ?? '',
            districtId: profile.id_kecamatan ?? '',
          }));
        } else if (userResult.status === 'rejected') {
          console.error('Gagal ambil data user:', userResult.reason);
        }

        if (shippingResult.status === 'fulfilled') {
          const mappedOptions = shippingResult.value.map((item) => ({
            value: Number(item.id_metode_pengiriman),
            title: item.nama_kurir || 'Metode Pengiriman',
          }));

          setShippingOptions(mappedOptions);
        } else {
          console.error(
            'Gagal ambil metode pengiriman:',
            shippingResult.reason
          );
        }

        if (paymentResult.status === 'fulfilled') {
          setManualPaymentOptions(
            paymentResult.value.map((item) => ({
              value: Number(item.id_metode_pembayaran), // sesuaikan nama kolom
              title: item.nama_metode,
              subtitle: item.keterangan || 'Instruksi manual', // sesuaikan
            }))
          );
        } else {
          console.error('Gagal ambil metode pembayaran:', paymentResult.reason);
        }
        if (gatewayResult.status === 'fulfilled') {
          setGatewayPaymentOptions(
            gatewayResult.value.map((item) => ({
              value: Number(item.id_metode_pembayaran),
              title: item.nama_metode,
              subtitle: 'Pembayaran otomatis',
            }))
          );
        } else {
          console.error('Gagal ambil metode gateway:', gatewayResult.reason);
        }
      } finally {
        if (alive) setOrderInitialDataLoading(false);
      }
    };

    fetchOrderInitialData();

    return () => {
      alive = false;
    };
  }, [isAdmin, isLoading, user, loading, produk]);

  const [paymentFlow, setPaymentFlow] = useState(null);
  const [paymentInfo, setPaymentInfo] = useState({
    expiresAt: null,
    vaNumber: null,
  });
  const [flowLoading, setFlowLoading] = useState(
    Boolean(location.state?.orderId)
  );
  const [customBill, setCustomBill] = useState({
    invoiceSent: false,
    contractApproved: false,
    paid: false,
    total: 0,
  });
  const [bookingStatus, setBookingStatus] = useState(
    location.state?.bookingStatus || 'pending'
  );
  const [statusServer, setStatusServer] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [idPembayaran, setIdPembayaran] = useState(null);
  const [serverTax, setServerTax] = useState(null);
  const [cancelServerError, setCancelServerError] = useState('');
  // const [bookingStatus, setBookingStatus] = useState('approved');
  // const [orderInitialDataLoading, setOrderInitialDataLoading] = useState(true);
  // const [shippingOptions, setShippingOptions] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // const [formData, setFormData] = useState({
  //   fullName: user?.name || user?.nama_user || '',
  //   phone: user?.noTelp || user?.no_telp || '',
  //   email: user?.email || '',
  //   address: user?.alamat || user?.address || '',
  //   postalCode: '', notes: '', shippingMethod: '', paymentMethod: '',
  // });

  const { currentStep, nextStep, prevStep, goToStep } = useMultiStep(3);

  // 👇 KALAU ADMIN, LANGSUNG LOMPAT KE STEP 3
  // useEffect(() => {
  //   if (isAdmin && location.state?.orderId) {
  //     goToStep(3);
  //   }
  // }, [isAdmin, location.state?.orderId, goToStep]);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.name || user.nama_user || prev.fullName,
        phone: user.noTelp || user.no_telp || prev.phone,
        email: user.email || prev.email,
        address: user.alamat || user.address || prev.address,
      }));
    }
  }, [user]);

  // 👇 TARIK DATA DETAIL KALAU BUKA DARI RIWAYAT
  useEffect(() => {
    const resumeId = location.state?.orderId;
    if (!resumeId) return;

    let alive = true;
    apiClient
      .get(`/pengajuan-layanan/${resumeId}`)
      .then((res) => {
        if (!alive) return;
        const data = res.data.data;
        setServerTax({
          nominal: Number(data.nominal_pajak) || 0,
          persen: Number(data.persentase_pajak) || 0,
        });
        const metode =
          data.pembayaran?.metode_pembayaran ||
          data.pembayaran?.metodePembayaran;

        setPaymentFlow(flowFromTipeAlur(data.pembayaran?.tipe_alur));
        setPaymentInfo(paymentInfoFrom(data.pembayaran));
        setBookingStatus(bookingStatusFrom(data.status_pengajuan));
        setStatusServer(data.status_pengajuan);
        setPaymentStatus(data.pembayaran?.status_verifikasi ?? null);
        setIdPembayaran(data.pembayaran?.id_pembayaran ?? null);
        setCustomBill({
          invoiceSent: Boolean(data.invoice_dikirim_at),
          contractApproved: Boolean(data.kontrak_disetujui_at),
          paid: ['Lunas', 'Terverifikasi', 'Disetujui'].includes(
            data.pembayaran?.status_verifikasi
          ),
          total: Number(data.pembayaran?.jumlah_bayar) || 0,
        });
        setFormData((prev) => ({
          ...prev,
          paymentMethod: prev.paymentMethod || metode?.nama_metode || '',
          shippingMethod:
            prev.shippingMethod || data.shipping_method_name || '',
        }));
      })
      .catch((err) => console.error('Gagal ambil data pesanan:', err))
      .finally(() => {
        if (alive) setFlowLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [location.state?.orderId]);

  const orderMetadata = useRef(
    (() => {
      const now = new Date();
      const orderId = `BRG-${now.getFullYear()}-${Date.now().toString().slice(-6)}`;
      return {
        orderId,
        bookingNumber: orderId,
        orderDate: now.toLocaleDateString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      };
    })()
  ).current;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const handleNext = async () => {
    if (isSubmitting) return false;

    const values = orderFormRef.current?.validateForm();
    if (!values) return false;

    setFormData((prev) => ({ ...prev, ...values }));
    setIsSubmitting(true);

    try {
      const payload = {
        keterangan: values.notes || '-',
        produk_items: [
          {
            id_produk: produk.id,
            jumlah: quantity,
            id_metode_pengiriman: values.shippingMethodId,
          },
        ],
        id_metode_pembayaran: values.paymentMethodId,
        alamat_pengiriman: values.address,
        kode_pos: values.postalCode,
        id_provinsi: values.provinceId,
        nama_provinsi: values.provinceName,
        id_kota: values.regencyId,
        nama_kota: values.regencyName,
        id_kecamatan: values.districtId,
        nama_kecamatan: values.districtName,
      };

      const response = await apiClient.post('/pengajuan-layanan', payload);

      const dataBaru = response.data.data;
      const idBaru = dataBaru.id_pengajuan;

      setServerTax({
        nominal: Number(dataBaru.nominal_pajak) || 0,
        persen: Number(dataBaru.persentase_pajak) || 0,
      });

      setIdPengajuan(idBaru);
      setPaymentFlow(flowFromTipeAlur(dataBaru.pembayaran?.tipe_alur));
      setPaymentInfo(paymentInfoFrom(dataBaru.pembayaran));

      navigate(location.pathname, {
        replace: true,
        state: { ...location.state, orderId: idBaru },
      });

      if (isCustom) {
        goToStep(2);
      } else {
        nextStep();
      }

      return true;
    } catch (error) {
      console.error(
        'Gagal simpan pesanan:',
        error.response?.data || error.message
      );
      alert('Gagal menyimpan pesanan. Cek console.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  //   const handleNext = () => {
  //   if (isCustom) {
  //     goToStep(2);
  //     return;
  //   }

  //   nextStep();
  // };

  const handleVerify = async (status, catatan = null) => {
    if (!idPengajuan || verifyingRef.current) return false;

    verifyingRef.current = true;

    try {
      await apiClient.patch(
        `/admin/pengajuan-layanan/${idPengajuan}/verifikasi`,
        {
          status_pengajuan: status,
          catatan_verifikasi: catatan,
        }
      );

      setBookingStatus(status === 'Disetujui' ? 'approved' : 'cancelled');

      return true;
    } catch (error) {
      console.error('Gagal verifikasi:', error.response?.data || error.message);
      alert(error.response?.data?.message || 'Gagal memproses pengajuan.');

      return false;
    } finally {
      verifyingRef.current = false;
    }
  };

  const handleApprove = () => handleVerify('Disetujui');

  const handleVerifyPayment = async (status, catatan = null) => {
console.log('verify payment', { idPembayaran, idPengajuan, status });
    if (verifyingRef.current) return false;
    verifyingRef.current = true;

    try {
      let idBayar = idPembayaran;
      if (!idBayar) {
        const res = await apiClient.get(`/pembayaran/${idPengajuan}`);
        idBayar = res.data?.data?.pembayaran?.id_pembayaran ?? null;
      }
      if (!idBayar) {
        alert('Data pembayaran tidak ditemukan untuk pesanan ini.');
        return false;
      }

      await apiClient.patch(`/admin/pembayaran/${idBayar}/verifikasi`, {
        status_verifikasi: status, // 'Lunas' | 'Ditolak'
        catatan,
      });
      if (status === 'Lunas') {
        setBookingStatus('approved');
        setPaymentStatus('Lunas');
      } else {
        setBookingStatus('cancelled');
        setPaymentStatus('Ditolak');
      }
      return true;
    } catch (error) {
      console.error('Gagal verifikasi pembayaran:', error.response?.data || error.message);
      alert(error.response?.data?.message || 'Gagal memverifikasi pembayaran.');
      return false;
    } finally {
      verifyingRef.current = false;
    }
  };

  const handleReject = (alasan) => {
    const text = typeof alasan === 'string' ? alasan : '';

    if (!text.trim()) return false;

    return handleVerify('Ditolak', text.trim());
  };

  const handleFinishOrder = async () => {
    if (!idPengajuan) return false;

    try {
      await apiClient.patch(`/pengajuan-layanan/${idPengajuan}/selesai`);

      setBookingStatus('finished');
      setStatusServer('Selesai');

      return true;
    } catch (error) {
      alert(error.response?.data?.message || 'Gagal menyelesaikan pesanan.');
      return false;
    }
  };

  const [sudahMengulas, setSudahMengulas] = useState(false);
  const [ulasanTerkirim, setUlasanTerkirim] = useState(null);

  useEffect(() => {
    if (!idPengajuan) return;
    apiClient
      .get(`/pengajuan-layanan/${idPengajuan}/ulasan`)
      .then((res) => {
        if (res.data?.data) {
          setUlasanTerkirim(res.data.data);
          setSudahMengulas(true);
        }
      })
      .catch(() => {});
  }, [idPengajuan]);

  const handleSubmitRating = async ({ rating, review }) => {
    if (!idPengajuan) return;
    try {
      const res = await apiClient.post(`/pengajuan-layanan/${idPengajuan}/ulasan`, {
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

  const handleCancelOrder = async (reason) => {
    if (!idPengajuan) return;
    setCancelServerError('');
    try {
      await apiClient.patch(`/pengajuan-layanan/${idPengajuan}/batal`, {
        alasan: reason,
      });
      setStatusServer('Dibatalkan');
      setPaymentStatus('Dibatalkan');
    } catch (err) {
      setCancelServerError(
        err.response?.data?.message ||
          'Gagal membatalkan pesanan. Silakan coba lagi.'
      );
    }
  };

  if (!isLoading && user && !loading && !produk) {
    return (
      <div className={styles.emptyState}>
        {/* <div className={styles.emptyIcon}>📦</div> */}
        <h2 className={styles.emptyTitle}>Produk tidak tersedia</h2>
        <p className={styles.emptyText}>
          {error || 'Produk ini belum bisa ditampilkan saat ini.'}
        </p>
        <div className={styles.emptyButtonWrap}>
          <Button
            variant="green"
            icon="arrow"
            onClick={() => navigate(ROUTES.MY_ORDERS)}
          >
            Kembali ke Pesanan Saya
          </Button>
        </div>
      </div>
    );
  }

  if (isLoading || !user || loading || (!isAdmin && orderInitialDataLoading)) {
    return <ProdukOrderSkeleton isAdmin={isAdmin} />;
  }

  if (!produk)
    return (
      <div style={{ padding: '5rem', textAlign: 'center' }}>
        Produk tidak ditemukan.
      </div>
    );

  // const isProdukBooking = produk.offeringsType === 'productBooking';
  // if (isProdukBooking && !isAdmin) {
  //   return (
  //     <div style={{ padding: '5rem 2rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
  //       <AlertCircle size={48} color="#FFA500" style={{ margin: '0 auto 1rem' }} />
  //       <h2>Produk Ini Bukan Untuk Dibeli</h2>
  //       <button onClick={() => navigate(`/produk-pengujian/${id}/penyewaan`)} style={{ padding: '12px 24px', backgroundColor: '#FFDF20', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Pindah ke Halaman Penyewaan</button>
  //     </div>
  //   );
  // }

  const unitPrice = Number(produk.price.replace(/[^0-9]/g, ''));
  const subtotal = unitPrice * quantity;
  const taxPercent = serverTax
    ? serverTax.persen
    : Number(produk.taxPercent) || 0;
  const nominalPajak = serverTax
    ? serverTax.nominal
    : Math.round(subtotal * taxPercent) / 100;
  const isKenaPajak = nominalPajak > 0;
  const total = subtotal + nominalPajak;
  const formatRupiah = (value) =>
    `Rp ${Math.round(value).toLocaleString('id-ID')}`;

  const statusKetersediaan = produk.statusKetersediaan || 'ready';
  const isCustom = /custom/i.test(statusKetersediaan);
  const isPreOrder = /pre/i.test(statusKetersediaan) || isCustom;
  const isCustomApproved =
    isCustom && ['approved', 'finished'].includes(bookingStatus);
  const customAktif =
    isCustom &&
    !isAdmin &&
    !isDirektur &&
    isCustomApproved &&
    customBill.invoiceSent &&
    !customBill.paid;
  const showCustomContract = customAktif && !customBill.contractApproved;
  const showCustomPayment = customAktif && customBill.contractApproved;
  const displayTotal =
    isCustom && customBill.invoiceSent ? customBill.total : total;

  const effectiveStep =
    isCustom && idPengajuan && !isAdmin
      ? Math.max(currentStep, 2)
      : currentStep;
  // const statusKetersediaan = 'custom';
  // const isPreOrder = true;
  // const isCustom = true;
  // const isCustomApproved = true;

  const stepLabels = isCustom
    ? [
        'Data Pesanan',
        customBill.invoiceSent
          ? customBill.contractApproved
            ? 'Pembayaran'
            : 'Kontrak'
          : 'Verifikasi Admin',
        'Selesai',
      ]
    : ['Data Pesanan', 'Pembayaran', 'Selesai'];

  const showCustomVerification = isAdmin && isCustom && !isCustomApproved;

  const showOrderSuccess = isCustom
    ? effectiveStep >= 2 || isCustomApproved
    : currentStep === 3 || isAdmin;

  const currentPaymentOptions = isPreOrder
    ? manualPaymentOptions
    : gatewayPaymentOptions;

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.OrderGrid}>
        <div className={styles.leftColumn}>
          {/* SEMBUNYIIN STEPPER KALAU ADMIN */}
          {!isAdmin && (
            <Stepper
              steps={stepLabels}
              currentStep={effectiveStep}
              completedStep={currentStep === 3 ? 3 : 0}
            />
          )}

          {/* SEMBUNYIIN STEP 1 & 2 KALAU ADMIN */}
          {!isAdmin && effectiveStep === 1 && (
            <OrderStep1Form
              ref={orderFormRef}
              formData={formData}
              statusKetersediaan={statusKetersediaan}
              paymentOptionsList={currentPaymentOptions}
              isCustom={isCustom}
              shippingOptions={shippingOptions}
            />
          )}

          {!isAdmin && currentStep === 2 && !isCustom && !flowLoading && (
            <OrderStep2Payment
              vaDetails={{
                totalBill: formatRupiah(total),
                subtotalBill: formatRupiah(subtotal),
                taxBill: isKenaPajak ? formatRupiah(nominalPajak) : null,
                paymentMethod: formData.paymentMethod,
                paymentFlow,
                expiresAt: paymentInfo.expiresAt,
                savedVaNumber: paymentInfo.vaNumber,
                shippingMethod: formData.shippingMethod,
                orderId: idPengajuan,
                displayOrderId: idPengajuan
                  ? formatOrderNumber(idPengajuan)
                  : orderMetadata.orderId,
              }}
              paymentProof={paymentProof}
              onUploadProof={setPaymentProof}
              onBack={prevStep}
              onNext={() => {
                setPaymentStatus(
                  paymentFlow === 'gateway' ? 'Lunas' : 'Menunggu Verifikasi'
                );
                nextStep();
              }}
            />
          )}

          {showCustomContract && !flowLoading && (
            <KontrakPreview
              idPengajuan={idPengajuan}
              onBack={() => navigate(-1)}
              onApproved={() =>
                setCustomBill((b) => ({ ...b, contractApproved: true }))
              }
            />
          )}

          {showCustomPayment && !flowLoading && (
            <OrderStep2Payment
              vaDetails={{
                totalBill: formatRupiah(customBill.total),
                paymentMethod: formData.paymentMethod,
                paymentFlow: 'manual',
                expiresAt: paymentInfo.expiresAt,
                savedVaNumber: null,
                shippingMethod: formData.shippingMethod,
                orderId: idPengajuan,
                displayOrderId: formatOrderNumber(idPengajuan),
              }}
              paymentProof={paymentProof}
              onUploadProof={setPaymentProof}
              onBack={() => navigate(-1)}
              onNext={() => navigate(ROUTES.MY_ORDERS, { replace: true })}
            />
          )}

          {/* TAMPILIN STEP 3 KALAU ADMIN ATAU UDAH DI STEP 3 */}
          {(showCustomVerification || showOrderSuccess) &&
            !showCustomPayment &&
            !showCustomContract &&
            !flowLoading && (
              <OrderStep3Success
                idPengajuan={idPengajuan}
                orderDetails={{
                  ...orderMetadata,
                  paymentMethod: formData.paymentMethod || '-',
                  shippingMethod: formData.shippingMethod || '-',
                  recipientName: formData.fullName,
                  recipientPhone: formData.phone,
                  shippingAddress: [
                    formData.address,
                    formData.districtName,
                    formData.regencyName,
                    formData.provinceName,
                    formData.postalCode,
                  ]
                    .filter(Boolean)
                    .join(', '),
                  notes: formData.notes || '-',
                }}
                paymentProof={paymentProof}
                bookingStatus={
                  bookingStatus === 'finished' ? 'approved' : bookingStatus
                }
                onCheckOrder={() => navigate(ROUTES.MY_ORDERS)}
                onApproveOrder={handleApprove}
                onRejectOrder={handleReject}
                onVerifyPayment={handleVerifyPayment}
                isAdmin={isAdmin}
                isDirektur={isDirektur}
                isCustom={isCustom}
                paymentStatus={paymentStatus}
                onCancelOrder={handleCancelOrder}
                cancelServerError={cancelServerError}
              />
            )}
        </div>

        <div className={styles.rightColumn}>
          <ProdukOrderSummary
            produk={{
              name: produk.name,
              price: produk.price,
              image: produk.gallery?.[0],
              quantity,
              type: produk.category,
            }}
            subtotal={formatRupiah(subtotal)}
            shippingFee={formatRupiah(0)}
            discount={formatRupiah(0)}
            tax={formatRupiah(nominalPajak)}
            showTax={isKenaPajak}
            taxPercent={Number(taxPercent.toFixed(2))}
            total={formatRupiah(displayTotal)}
            showPromo={effectiveStep === 1 && !isAdmin}
            onNext={effectiveStep === 1 && !isAdmin ? handleNext : null}
            onFinishOrder={handleFinishOrder}
            onSubmitRating={handleSubmitRating}
            sudahMengulas={sudahMengulas}
            ulasan={ulasanTerkirim}
            canFinish={
              ['Disetujui', 'Diproses'].includes(statusServer) &&
              paymentStatus === 'Lunas'
            }
            isSubmitting={isSubmitting}
            promoCode={promoCode}
            onPromoChange={setPromoCode}
            isCustom={isCustom}
            isAdmin={isAdmin}
            bookingStatus={bookingStatus}
            onApproveOrder={handleApprove}
            currentStep={effectiveStep}
            preOrderDuration={produk.preOrderDuration}
            preOrderUnit={produk.preOrderUnit}
            onBack={() => navigate(-1)}
          />
        </div>
      </div>
    </div>
  );
}
