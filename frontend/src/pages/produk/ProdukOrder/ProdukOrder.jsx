import { useEffect, useState, useRef } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { Megaphone, AlertCircle } from 'lucide-react';
import useMultiStep from '@/hooks/useMultiStep';
import { ROUTES } from '@/constants/routes.constants';
import Stepper from '@/components/ui/Stepper/Stepper';
import ProdukOrderSummary from '@/features/produk/components/purchase/ProdukOrderSummary/ProdukOrderSummary';
import OrderStep1Form from '@/features/produk/components/purchase/OrderStep1Form/OrderStep1Form';
import OrderStep2Payment from '@/features/produk/components/purchase/OrderStep2Payment/OrderStep2Payment';
import OrderStep3Success from '@/features/produk/components/purchase/OrderStep3Success/OrderStep3Success';
import useCatalogDetail from '@/features/catalog/hooks/useCatalogDetail';
import { getProductDetailApi } from '@/features/catalog/services/catalogService';
import useAuth from '@/features/auth/hooks/useAuth';
import apiClient from '@/lib/apiClient';
import formatOrderNumber from '@/utils/formatOrderNumber';
import styles from './ProdukOrder.module.css';

const STEP_LABELS = ['Data Pesanan', 'Pembayaran', 'Selesai'];

// 👈 BARU: ubah tipe_alur dari database menjadi 'manual' / 'gateway'
const flowFromTipeAlur = (tipeAlur) => {
  if (tipeAlur === 'rekening_kampus') return 'manual';
  if (tipeAlur === 'payment_gateway') return 'gateway';
  return null;
};

export default function ProdukOrder() {
  const navigate = useNavigate();
  const orderFormRef = useRef(null);
  const location = useLocation();
  const { id } = useParams();
  const { user, isLoading } = useAuth();

  const isAdmin = location.state?.isAdmin ?? false;
  const isDirektur = location.state?.isDirektur ?? false;
  const [promoCode, setPromoCode] = useState('');
  const [paymentProof, setPaymentProof] = useState(null);
  const quantity = location.state?.quantity ?? 1;

  // ambil orderId dari navigasi (tombol Detail / Bayar / hasil refresh)
  const [idPengajuan, setIdPengajuan] = useState(location.state?.orderId ?? null);
  const { item: produk, loading } = useCatalogDetail(getProductDetailApi, id);

  // 👈 BARU: alur pembayaran dari database + status loading saat membuka pesanan yang sudah ada
  const [paymentFlow, setPaymentFlow] = useState(null);
  const [flowLoading, setFlowLoading] = useState(Boolean(location.state?.orderId));

  const [formData, setFormData] = useState({
    fullName: user?.name || user?.nama_user || '',
    phone: user?.noTelp || user?.no_telp || '', 
    email: user?.email || '',
    address: user?.alamat || user?.address || '',
    postalCode: '', notes: '', shippingMethod: '', paymentMethod: '',
  });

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

  // 👈 BARU: pesanan sudah ada (dari daftar pesanan / refresh) -> ambil alur & nama metode dari database
  useEffect(() => {
    const resumeId = location.state?.orderId;
    if (!resumeId) return;

    let alive = true;
    apiClient.get(`/pengajuan-layanan/${resumeId}`)
      .then((res) => {
        if (!alive) return;
        const data = res.data.data;
        const metode = data.pembayaran?.metode_pembayaran || data.pembayaran?.metodePembayaran;

        setPaymentFlow(flowFromTipeAlur(data.pembayaran?.tipe_alur));
        setFormData((prev) => ({
          ...prev,
          paymentMethod: prev.paymentMethod || metode?.nama_metode || '',
          shippingMethod: prev.shippingMethod || data.shipping_method_name || '',
        }));
      })
      .catch((err) => console.error('Gagal ambil data pesanan:', err))
      .finally(() => { if (alive) setFlowLoading(false); });

    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const orderMetadata = useRef((() => {
    const now = new Date();
    const orderId = `BRG-${now.getFullYear()}-${Date.now().toString().slice(-6)}`;
    return { 
      orderId, 
      bookingNumber: orderId, 
      orderDate: now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) 
    };
  })()).current;

  const { currentStep, nextStep, prevStep, resetSteps } = useMultiStep(3);
  const [bookingStatus] = useState(location.state?.bookingStatus || 'pending');

  useEffect(() => { window.scrollTo(0, 0); }, [currentStep]);

  const handleNext = async () => {
    const values = orderFormRef.current?.validateForm();
    if (!values) return;

    setFormData((prev) => ({ ...prev, ...values }));

    try {
      const payload = {
        keterangan: values.notes || '-',
        produk_items: [
          {
            id_produk: produk.id, 
            jumlah: quantity,
            id_metode_pengiriman: values.shippingMethodId, // 👈 PASTIKAN ADA
          }
        ],
        id_metode_pembayaran: values.paymentMethodId, // 👈 PASTIKAN ADA
      };

      const response = await apiClient.post('/pengajuan-layanan', payload);
      
      const dataBaru = response.data.data;
      const idBaru = dataBaru.id_pengajuan;
      setIdPengajuan(idBaru);
      setPaymentFlow(flowFromTipeAlur(dataBaru.pembayaran?.tipe_alur)); // 👈 BARU

      // simpan orderId ke history state supaya bertahan saat refresh
      navigate(location.pathname, {
        replace: true,
        state: { ...location.state, orderId: idBaru },
      });

      nextStep();
    } catch (error) {
      console.error("Gagal simpan pesanan:", error.response?.data || error.message);
      alert("Gagal menyimpan pesanan. Cek console.");
    }
  };

  if (isLoading || !user) {
    return <div style={{ padding: '5rem', textAlign: 'center' }}>Memuat data user...</div>;
  }

  if (loading) return <div style={{ padding: '5rem', textAlign: 'center' }}>Memuat data...</div>;
  if (!produk) return <div style={{ padding: '5rem', textAlign: 'center' }}>Produk tidak ditemukan.</div>;

  const isProdukBooking = produk.offeringsType === 'productBooking';
  if (isProdukBooking) {
    return (
      <div style={{ padding: '5rem 2rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <AlertCircle size={48} color="#FFA500" style={{ margin: '0 auto 1rem' }} />
        <h2>Produk Ini Bukan Untuk Dibeli</h2>
        <button onClick={() => navigate(`/produk-pengujian/${id}/penyewaan`)} style={{ padding: '12px 24px', backgroundColor: '#FFDF20', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Pindah ke Halaman Penyewaan</button>
      </div>
    );
  }

  const unitPrice = Number(produk.price.replace(/[^0-9]/g, ''));
  const subtotal = unitPrice * quantity;
  const isKenaPajak = subtotal >= 1000000;
  const nominalPajak = isKenaPajak ? subtotal * 0.11 : 0;
  const total = subtotal + nominalPajak; 
  const formatRupiah = (value) => `Rp ${Math.round(value).toLocaleString('id-ID')}`;

  const statusKetersediaan = produk.statusKetersediaan || 'ready';
  const isPreOrder = statusKetersediaan !== 'ready';
  
  // 👇 UBAH PAKE ID ANGKA (SESUAI DATABASE: 1 = MANUAL, 7 = GATEWAY)
  // 👇 PAKE ID ASLI DARI DATABASE (SESUAI TABEL METODE_PEMBAYARAN)
  const currentPaymentOptions = isPreOrder 
    ? [{ value: 1, title: 'Transfer Bank Manual', subtitle: 'Instruksi manual' }] // 👈 ID 1
    : [{ value: 7, title: 'Payment Gateway (QRIS/Midtrans)', subtitle: 'Pembayaran otomatis' }]; // 👈 ID 7

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.OrderGrid}>
        <div className={styles.leftColumn}>
          <Stepper steps={STEP_LABELS} currentStep={currentStep} completedStep={currentStep === 3 ? 3 : 0} />
          
          {currentStep === 1 && (
            <OrderStep1Form 
              ref={orderFormRef} 
              formData={formData} 
              statusKetersediaan={statusKetersediaan} 
              paymentOptionsList={currentPaymentOptions} 
            />
          )}

          {/* 👈 DIUBAH: tunggu data pesanan dulu supaya Step 2 tidak salah memilih gateway */}
          {currentStep === 2 && flowLoading && (
            <div style={{ padding: '3rem', textAlign: 'center' }}>Memuat data pembayaran...</div>
          )}

          {currentStep === 2 && !flowLoading && (
            <OrderStep2Payment
              vaDetails={{ 
                totalBill: formatRupiah(total), 
                paymentMethod: formData.paymentMethod, 
                paymentFlow, // 👈 BARU
                shippingMethod: formData.shippingMethod, 
                orderId: idPengajuan,
                displayOrderId: idPengajuan ? formatOrderNumber(idPengajuan) : orderMetadata.orderId,
              }}
              paymentProof={paymentProof}
              onUploadProof={setPaymentProof}
              onBack={prevStep}
              onNext={nextStep}
            />
          )}

          {currentStep === 3 && (
            <OrderStep3Success
              idPengajuan={idPengajuan}
              orderDetails={{
                ...orderMetadata,
                paymentMethod: formData.paymentMethod || '-',
                shippingMethod: formData.shippingMethod || '-', 
                recipientName: formData.fullName,
                recipientPhone: formData.phone,
                shippingAddress: [formData.address, formData.postalCode].filter(Boolean).join(', '),
                notes: formData.notes || '-',
              }}
              paymentProof={paymentProof}
              bookingStatus={bookingStatus}
              onCheckOrder={() => navigate(ROUTES.MY_ORDERS)}
              isAdmin={isAdmin}
              isDirektur={isDirektur}
            />
          )}
        </div>

        <div className={styles.rightColumn}>
          <ProdukOrderSummary 
            produk={{ name: produk.name, price: produk.price, image: produk.gallery?.[0], quantity }} 
            subtotal={formatRupiah(subtotal)} 
            shippingFee={formatRupiah(0)} 
            discount={formatRupiah(0)} 
            tax={formatRupiah(nominalPajak)} 
            showTax={isKenaPajak} 
            total={formatRupiah(total)} 
            showPromo={currentStep === 1} 
            onNext={currentStep === 1 ? handleNext : null} 
            promoCode={promoCode} 
            onPromoChange={setPromoCode} 
          />
        </div>
      </div>
    </div>
  );
}