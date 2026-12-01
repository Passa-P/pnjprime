import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, X } from 'lucide-react';

import JasaConsultationForm from '@/features/jasa/components/consultation/JasaConsultationForm/JasaConsultationForm';
import JasaConsultationSummary from '@/features/jasa/components/consultation/JasaConsultationSummary/JasaConsultationSummary';
import useCatalogDetail from '@/features/catalog/hooks/useCatalogDetail';
import { getServiceDetailApi } from '@/features/catalog/services/catalogService';
import apiClient from '@/lib/apiClient';
import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';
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

// "Label: nilai" per baris -> [{ label, value }]. Baris tanpa ":" dianggap lanjutan nilai sebelumnya.
const parseKeterangan = (text) =>
  String(text ?? '')
    .split('\n')
    .filter((line) => line.trim() !== '')
    .reduce((rows, line) => {
      const i = line.indexOf(':');
      if (i === -1) {
        if (rows.length) rows[rows.length - 1].value += `\n${line}`;
        else rows.push({ label: '', value: line });
      } else {
        rows.push({ label: line.slice(0, i).trim(), value: line.slice(i + 1).trim() });
      }
      return rows;
    }, []);

// "Institution Name" -> "institutionName" (kebalikan toLabel). Field file dan jasaId dilewati.
const toKey = (label) =>
  label
    .split(' ')
    .map((w, i) => (i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()))
    .join('');

const toInitialData = (keterangan) =>
  parseKeterangan(keterangan).reduce((acc, { label, value }) => {
    if (!label) return acc;
    const key = toKey(label);
    if (key === 'jasaId' || key === 'designFile') return acc;
    acc[key] = value;
    return acc;
  }, {});

export default function JasaConsultation() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('pending');

  const location = useLocation();
  const isAdmin = location.state?.isAdmin ?? false;
  const existingOrderId = location.state?.orderId;
  const [pengajuan, setPengajuan] = useState(null);
  const [loadingPengajuan, setLoadingPengajuan] = useState(Boolean(existingOrderId));
  const [isVerifying, setIsVerifying] = useState(false);
  const [showReject, setShowReject] = useState(false);
  const [rejectNote, setRejectNote] = useState('');

  useEffect(() => {
    if (!existingOrderId) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await apiClient.get(`/pengajuan-layanan/${existingOrderId}`);
        if (!cancelled) setPengajuan(res.data?.data ?? res.data);
      } catch (err) {
        console.error('Gagal memuat pengajuan:', err.response?.data || err.message);
      } finally {
        if (!cancelled) setLoadingPengajuan(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [existingOrderId]);

  const handleVerify = async (statusBaru) => {
    if (!existingOrderId || isVerifying) return;
    if (statusBaru === 'Ditolak' && !rejectNote.trim()) {
      alert('Alasan penolakan wajib diisi.');
      return;
    }
    try {
      setIsVerifying(true);
      await apiClient.patch(`/admin/pengajuan-layanan/${existingOrderId}/verifikasi`, {
        status_pengajuan: statusBaru, 
        catatan_verifikasi: statusBaru === 'Ditolak' ? rejectNote.trim() : null,
      });
      setPengajuan((prev) => ({
        ...prev,
        status_pengajuan: statusBaru,
        catatan_verifikasi: statusBaru === 'Ditolak' ? rejectNote.trim() : null,
      }));
      setShowReject(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal memverifikasi pengajuan.');
    } finally {
      setIsVerifying(false);
    }
  };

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

  const canVerify = isAdmin && pengajuan?.status_pengajuan === 'Menunggu Verifikasi';

  const adminActions = canVerify ? (
    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
      <Button
        variant="red"
        type="button"
        disabled={isVerifying}
        onClick={() => (showReject ? handleVerify('Ditolak') : setShowReject(true))}
      >
        <X size={16} /> {showReject ? 'Kirim Penolakan' : 'Tolak'}
      </Button>
      <Button
        variant="yellowDarkText"
        type="button"
        disabled={isVerifying}
        onClick={() => handleVerify('Disetujui')}
      >
        <Check size={16} /> {isVerifying ? 'Menyimpan...' : 'Setujui'}
      </Button>
    </div>
  ) : null;

  return (
    <div className={styles.pageWrapper}>
      <Link to="#" onClick={handleBack} className={styles.backLink}>
        <ArrowLeft size={14} /> Kembali ke detail layanan
      </Link>

      <div className={styles.pageHeader}>
        <h1>{existingOrderId ? 'Detail Pengajuan Konsultasi' : 'Ajukan Konsultasi'}</h1>
        <p>
          {existingOrderId
            ? 'Data yang diisi customer pada pengajuan ini.'
            : 'Isi formulir berikut. Tim kami akan menghubungi Anda dalam 1×24 jam kerja.'}
        </p>
      </div>

      <div className={styles.gridContainer}>
        <div className={styles.leftFormArea}>
          {existingOrderId && loadingPengajuan ? (
            <p>Memuat pengajuan...</p>
          ) : existingOrderId && !pengajuan ? (
            <p>Pengajuan tidak ditemukan.</p>
          ) : (
            <>
              {pengajuan && (
                <p>
                  <strong>{pengajuan.nomor_booking}</strong> · Status: {pengajuan.status_pengajuan}
                </p>
              )}

              {pengajuan?.status_pengajuan === 'Ditolak' && pengajuan.catatan_verifikasi && (
                <Alert type="error">Alasan penolakan: {pengajuan.catatan_verifikasi}</Alert>
              )}

              <JasaConsultationForm
                jasaId={id}
                onBack={handleBack}
                onSubmit={handleSubmit}
                status={status}
                onFinishOrder={() => setStatus('finished')}
                isAdmin={isAdmin}
                readOnly={Boolean(existingOrderId)}
                initialData={existingOrderId ? toInitialData(pengajuan.keterangan) : null}
                adminActions={adminActions}
              />

              {canVerify && showReject && (
                <textarea
                  rows={3}
                  placeholder="Alasan penolakan"
                  value={rejectNote}
                  onChange={(e) => setRejectNote(e.target.value)}
                  style={{ width: '100%', marginTop: '1rem' }}
                />
              )}
            </>
          )}
        </div>
        <div className={styles.rightSummaryArea}>
          <JasaConsultationSummary jasa={jasa} loading={loading} />
        </div>
      </div>
    </div>
  );
}
