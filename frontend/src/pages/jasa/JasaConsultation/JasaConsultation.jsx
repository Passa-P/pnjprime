import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import JasaConsultationForm from '@/features/jasa/components/consultation/JasaConsultationForm/JasaConsultationForm';
import JasaConsultationSummary from '@/features/jasa/components/consultation/JasaConsultationSummary/JasaConsultationSummary';
import styles from './JasaConsultation.module.css';

export default function JasaConsultation() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Permintaan konsultasi dikirim!');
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
            onBack={handleBack}
            onSubmit={handleSubmit}
          />
        </div>
        <div className={styles.rightSummaryArea}>
          <JasaConsultationSummary />
        </div>
      </div>
    </div>
  );
}
