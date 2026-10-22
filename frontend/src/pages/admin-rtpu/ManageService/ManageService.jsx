import { useState } from 'react';
import { Send, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import Button from '@/components/ui/Button/Button';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';
import ServiceForm from '@/features/service/components/management/ServiceForm/ServiceForm';

import styles from './ManageService.module.css';

export default function ManageService() {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);

  const [serviceForm, setServiceForm] = useState({
    name: '',
    type: '',
    department: '',
    isActive: true,
    description: '',
    baseRate: '',
  });

  return (
    <div className={styles.container}>
      <div className={styles.cardContainer}>
        <div className={styles.sectionHeader}>
          <h2>Tambah Pelayanan Jasa</h2>
          <p>Tambahkan layanan pengujian baru</p>
        </div>

        <div className={styles.mainGrid}>
          <MultiImageUploader
            images={images}
            onChange={setImages}
            label="Upload Foto Produk & Video"
          />

          <ServiceForm
            serviceForm={serviceForm}
            setServiceForm={setServiceForm}
          />
        </div>
      </div>

      <div className={styles.actionRow}>
        <Button variant="outlineYellowDarkText" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} />
          Kembali
        </Button>
        <Button variant="yellowDarkText">
          <Send size={16} />
          Simpan & Ajukan Jasa
        </Button>
      </div>
    </div>
  );
}
