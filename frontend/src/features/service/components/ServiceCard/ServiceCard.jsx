import { useNavigate } from 'react-router-dom';
import { PackageSearch, MapPin } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import { ROUTES } from '@/constants/routes.constants';
import styles from './ServiceCard.module.css';

export default function ServiceCard({ item }) {
  const navigate = useNavigate();

  const handleClick = () => {
    // navigate(ROUTES.PRODUCT_DETAIL.replace(':id', item.id), {
    //   state: { offeringsType: item.offeringsType },
    // });
  };

  return (
    <Card
      variant="default"
      className={styles.serviceCard}
      onClick={handleClick}
    >
      {/* Image & Badges */}
      <div className={styles.imageWrapper}>
        <img src={item.image} alt={item.name} className={styles.serviceImage} />

        <div className={styles.badgeWrapper}>
          <span className={styles.badgeType}>{item.type}</span>
          <span className={styles.badgeDept}>{item.status}</span>
        </div>
      </div>

      {/* Service Info */}
      <div className={styles.serviceInfo}>
        <h3>{item.name}</h3>

        <div className={styles.metaRow}>
          <PackageSearch size={14} className={styles.metaIcon} />
          <span>{item.category}</span>
        </div>

        {/* Price & Orders */}
        <div className={styles.priceRow}>
          <span className="price">{item.price}</span>
          <span className={styles.orders}>{item.orders}</span>
        </div>

        {/* Description */}
        <p className={styles.description}>{item.description}</p>
      </div>
    </Card>
  );
}
