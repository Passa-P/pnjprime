import { useNavigate, useParams } from 'react-router-dom';

import { ROUTES } from '@/constants/routes.constants.js';
import ImageGallery from '@/components/ui/ImageGallery/ImageGallery';
import ServiceDetailSummary from '@/features/service/components/shared/ServiceDetailSummary/ServiceDetailSummary';

import styles from './ServiceDetail.module.css';

const serviceImages = [
  '/src/assets/images/service-image.png',
  '/src/assets/images/service-image-2.png',
  '/src/assets/images/service-image-3.png',
  '/src/assets/images/service-image-4.png',
];

const mockService = {
  id: 1,
  name: 'Nama Jasa',
  type: 'Jenis Jasa',
  descriptionText: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.

Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.`,
};

export default function ServiceDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const handleConsultation = () => {
    const serviceId = id || mockService.id;

    navigate(ROUTES.SERVICE_CONSULTATION.replace(':id', serviceId));
  };

  return (
    <div className={`container ${styles.pageWrapper}`}>
      <div className={styles.detailGrid}>
        <div className={styles.leftColumn}>
          <ImageGallery
            images={serviceImages}
            badges={['Jenis Jasa', 'Aktif']}
          />

          <div className={styles.descriptionSection}>
            <h2 className={styles.serviceTitle}>{mockService.name}</h2>
            <h3 className={styles.sectionHeading}>Deskripsi</h3>
            <div className={styles.descriptionText}>
              {mockService.descriptionText
                .split('\n\n')
                .map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
            </div>
          </div>
        </div>

        <div className={styles.rightColumn}>
          <ServiceDetailSummary
            name={mockService.name}
            type={mockService.type}
            onOrder={handleConsultation}
          />
        </div>
      </div>
    </div>
  );
}
