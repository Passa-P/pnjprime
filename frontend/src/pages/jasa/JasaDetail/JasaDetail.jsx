import { useNavigate, useParams } from 'react-router-dom';

import { ROUTES } from '@/constants/routes.constants.js';
import ImageGallery from '@/components/ui/ImageGallery/ImageGallery';
import JasaDetailSummary from '@/features/jasa/components/shared/JasaDetailSummary/JasaDetailSummary';

import styles from './JasaDetail.module.css';

const jasaImages = [
  '/src/assets/images/jasa-image.png',
  '/src/assets/images/jasa-image-2.png',
  '/src/assets/images/jasa-image-3.png',
  '/src/assets/images/jasa-image-4.png',
];

const mockJasa = {
  id: 1,
  name: 'Nama Jasa',
  type: 'Jenis Jasa',
  department: 'Jurusan',
  descriptionText: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.

Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.`,
};

export default function JasaDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const handleConsultation = () => {
    const jasaId = id || mockJasa.id;

    navigate(ROUTES.JASA_CONSULTATION.replace(':id', jasaId));
  };

  return (
    <div className={`container ${styles.pageWrapper}`}>
      <div className={styles.detailGrid}>
        <div className={styles.leftColumn}>
          <ImageGallery
            images={jasaImages}
            badges={['Jenis Jasa', 'Aktif']}
          />

          <div className={styles.descriptionSection}>
            <h2 className={styles.jasaTitle}>{mockJasa.name}</h2>
            <h3 className={styles.sectionHeading}>Deskripsi</h3>
            <div className={styles.descriptionText}>
              {mockJasa.descriptionText
                .split('\n\n')
                .map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
            </div>
          </div>
        </div>

        <div className={styles.rightColumn}>
          <JasaDetailSummary
            name={mockJasa.name}
            type={mockJasa.type}
            department={mockJasa.department}
            onOrder={handleConsultation}
          />
        </div>
      </div>
    </div>
  );
}
