import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, X } from 'lucide-react';

import ActionModal from '@/components/ui/ActionModal/ActionModal';
import JasaConsultationForm from '@/features/jasa/components/consultation/JasaConsultationForm/JasaConsultationForm';
import JasaConsultationSummary from '@/features/jasa/components/consultation/JasaConsultationSummary/JasaConsultationSummary';
import useCatalogDetail from '@/features/catalog/hooks/useCatalogDetail';
import { getServiceDetailApi } from '@/features/catalog/services/catalogService';
import apiClient from '@/lib/apiClient';
import Textarea from '@/components/ui/Textarea/Textarea';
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

  const [actionModal, setActionModal] = useState(null);
  const [pendingFormData, setPendingFormData] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [verifyError, setVerifyError] = useState('');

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

  const handleOpenVerifyModal = (statusBaru) => {
    if (!existingOrderId || isVerifying) return;

    if (statusBaru === 'Ditolak' && !rejectNote.trim()) {
      setVerifyError('Alasan penolakan wajib diisi.');
      return;
    }

    setVerifyError('');

    setActionModal({
      type: 'confirmation',
      variant: statusBaru === 'Ditolak' ? 'danger' : 'success',
      icon: statusBaru === 'Ditolak' ? X : Check,
      title:
        statusBaru === 'Ditolak'
          ? 'Tolak Pengajuan Konsultasi?'
          : 'Setujui Pengajuan Konsultasi?',
      message:
        statusBaru === 'Ditolak'
          ? 'Apakah kamu yakin ingin menolak pengajuan konsultasi ini?'
          : 'Apakah kamu yakin ingin menyetujui pengajuan konsultasi ini?',
      confirmText: statusBaru === 'Ditolak' ? 'Tolak' : 'Setujui',
      statusBaru,
    });
  };

  const handleConfirmVerify = async () => {
    if (!existingOrderId || isVerifying || !actionModal?.statusBaru) return;

    const statusBaru = actionModal.statusBaru;
    const catatan = statusBaru === 'Ditolak' ? rejectNote.trim() : null;

    try {
      setIsVerifying(true);
      setVerifyError('');

      await apiClient.patch(
        `/admin/pengajuan-layanan/${existingOrderId}/verifikasi`,
        {
          status_pengajuan: statusBaru,
          catatan_verifikasi: catatan,
        }
      );

      setPengajuan((prev) => ({
        ...prev,
        status_pengajuan: statusBaru,
        catatan_verifikasi: catatan,
      }));

      setShowReject(false);
      setRejectNote('');

      setActionModal({
        type: 'feedback',
        variant: statusBaru === 'Ditolak' ? 'danger' : 'success',
        icon: statusBaru === 'Ditolak' ? X : Check,
        title:
          statusBaru === 'Ditolak'
            ? 'Pengajuan Berhasil Ditolak!'
            : 'Pengajuan Berhasil Disetujui!',
        message:
          statusBaru === 'Ditolak'
            ? 'Pengajuan konsultasi telah berhasil ditolak.'
            : 'Pengajuan konsultasi telah berhasil disetujui.',
        confirmText: 'Kembali',
      });
    } catch (err) {
      console.error(
        'Gagal memverifikasi pengajuan:',
        err.response?.data || err.message
      );

      setVerifyError(
        err.response?.data?.message || 'Gagal memverifikasi pengajuan.'
      );
    } finally {
      setIsVerifying(false);
    }
  };

  const { item: jasa, loading } = useCatalogDetail(getServiceDetailApi, id);

  const handleBack = () => {
    navigate(-1);
  };

  const handleSubmit = (e, formData) => {
    e.preventDefault();
    if (isSubmitting) return;

    setPendingFormData(formData);
    setSubmitError('');

    setActionModal({
      type: 'confirmation',
      variant: 'success',
      icon: Check,
      title: 'Kirim Permintaan Konsultasi?',
      message: 'Apakah kamu yakin ingin mengirim permintaan konsultasi ini?',
      confirmText: 'Konfirmasi',
    });
  };

  const handleConfirmSubmit = async () => {
    if (!pendingFormData || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setSubmitError('');

      const res = await apiClient.post('/pengajuan-layanan', {
        keterangan: buildKeterangan(pendingFormData),
        jasa_items: [
          {
            id_jasa: Number(id),
            jumlah: 1,
            catatan: 'Permintaan konsultasi',
          },
        ],
      });

      setActionModal({
        type: 'feedback',
        variant: 'success',
        icon: Check,
        title: 'Permintaan Konsultasi Berhasil Dikirim!',
        message:
          res.data?.message ||
          'Permintaan konsultasi berhasil dikirim dan sedang menunggu tindak lanjut tim kami.',
        confirmText: 'Kembali',
      });

      setPendingFormData(null);
    } catch (err) {
      console.error(
        'Gagal kirim konsultasi:',
        err.response?.data || err.message
      );

      setSubmitError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleActionModalConfirm = async () => {
    if (actionModal?.type === 'feedback') {
      if (isAdmin) {
        navigate(-1);
      } else {
        navigate(ROUTES.MY_ORDERS, { replace: true });
      }
      return;
    }

    if (actionModal?.statusBaru) {
      await handleConfirmVerify();
      return;
    }

    await handleConfirmSubmit();
  };

  const handleActionModalClose = () => {
    if (isSubmitting || isVerifying) return;

    const modal = actionModal;
    setActionModal(null);

    if (modal?.type === 'feedback') {
      if (isAdmin) {
        navigate(-1);
      } else {
        navigate(ROUTES.MY_ORDERS, { replace: true });
      }
    }
  };

  const canVerify = isAdmin && pengajuan?.status_pengajuan === 'Menunggu Verifikasi';

  const adminActions = canVerify ? (
    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
      <Button
        variant="red"
        type="button"
        disabled={isVerifying}
        onClick={() => {
          if (showReject) {
            handleOpenVerifyModal('Ditolak');
          } else {
            setVerifyError('');
            setShowReject(true);
          }
        }}
      >
        <X size={16} /> {showReject ? 'Kirim Penolakan' : 'Tolak'}
      </Button>

      <Button
        variant="yellowDarkText"
        type="button"
        disabled={isVerifying}
        onClick={() => handleOpenVerifyModal('Disetujui')}
      >
        <Check size={16} /> Setujui
      </Button>
    </div>
  ) : null;

  return (
    <>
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
                  <Alert type="error" className={styles.rejectReason}>Alasan penolakan: {pengajuan.catatan_verifikasi}</Alert>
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

                {submitError && (
                  <Alert type="error">
                    {submitError}
                  </Alert>
                )}

                {verifyError && (
                  <Alert type="error">
                    {verifyError}
                  </Alert>
                )}

                {canVerify && showReject && (
                  <Textarea
                    rows={3}
                    className={styles.inputWrapper}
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

      <ActionModal
        open={!!actionModal}
        type={actionModal?.type}
        variant={actionModal?.variant}
        icon={actionModal?.icon}
        title={actionModal?.title}
        message={actionModal?.message}
        confirmText={actionModal?.confirmText}
        cancelText="Batal"
        onConfirm={handleActionModalConfirm}
        onClose={handleActionModalClose}
        isLoading={isSubmitting || isVerifying}
      />
    </>
  );
}
