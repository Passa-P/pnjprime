import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import JasaConsultationForm from '@/features/jasa/components/consultation/JasaConsultationForm/JasaConsultationForm';
import JasaConsultationSummary from '@/features/jasa/components/consultation/JasaConsultationSummary/JasaConsultationSummary';
import useCatalogDetail from '@/features/catalog/hooks/useCatalogDetail';
import { getServiceDetailApi } from '@/features/catalog/services/catalogService';
import apiClient from '@/lib/apiClient';
import { ROUTES } from '@/constants/routes.constants';
import styles from './JasaConsultation.module.css';

// "estimasiBudget" / "estimasi_budget" -> "Estimasi Budget"
const toLabel = (key) =>
  String(key)
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (c) => c.toUpperCase());

const buildKeterangan = (formData) =>
  Object.entries(formData ?? {})
    .filter(
      ([, value]) => value !== '' && value !== null && value !== undefined
    )
    .map(([key, value]) => `${toLabel(key)}: ${value}`)
    .join('\n');

// Ambil pesan error paling informatif dari respons Laravel
const getErrorMessage = (err) => {
  const errors = err.response?.data?.errors;
  if (errors) {
    const first = Object.values(errors).flat()[0];
    if (first) return first;
  }
  return err.response?.data?.message || 'Gagal mengirim permintaan konsultasi.';
};

export default function JasaConsultation() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('pending');

  const { item: jasa, loading } = useCatalogDetail(getServiceDetailApi, id);

  const handleBack = () => {
    navigate(-1);
  };

  const handleSubmit = async (e, formData) => {
    e.preventDefault();
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);

      const res = await apiClient.post('/pengajuan-layanan', {
        keterangan: buildKeterangan(formData),
        jasa_items: [
          {
            id_jasa: Number(id),
            jumlah: 1,
            catatan: 'Permintaan konsultasi',
          },
        ],
      });

      alert(res.data?.message || 'Permintaan konsultasi berhasil dikirim!');
      navigate(ROUTES.MY_ORDERS);
    } catch (err) {
      console.error(
        'Gagal kirim konsultasi:',
        err.response?.data || err.message
      );
      alert(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <Link to="#" onClick={handleBack} className={styles.backLink}>
        <ArrowLeft size={14} /> Kembali ke detail layanan
      </Link>

      <div className={styles.pageHeader}>
        <h1>Ajukan Konsultasi</h1>
        <p>
          Isi formulir berikut. Tim kami akan menghubungi Anda dalam 1×24 jam
          kerja.
        </p>
      </div>

      <div className={styles.gridContainer}>
        <div className={styles.leftFormArea}>
          <JasaConsultationForm
            jasaId={id}
            onBack={handleBack}
            onSubmit={handleSubmit}
            status={status}
            onFinishOrder={() => setStatus('finished')}
          />
        </div>
        <div className={styles.rightSummaryArea}>
          <JasaConsultationSummary jasa={jasa} loading={loading} />
        </div>
      </div>
    </div>
  );
}
