import { useNavigate, generatePath } from 'react-router-dom';
import { PackageSearch, MapPin } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import { ROUTES } from '@/constants/routes.constants';
import styles from './ProductCard.module.css';

export default function ProductCard({ item }) {
  const navigate = useNavigate();

  const handleClick = () => {
    const detailRoute =
      item.offeringsType === 'booking'
        ? ROUTES.PRODUCT_BOOKING_DETAIL
        : ROUTES.PRODUCT_DETAIL;

    navigate(detailRoute.replace(':id', item.id));
  };

  return (
    <Card
      variant="default"
      className={styles.productCard}
      onClick={handleClick}
    >
      {/* Image & Badges */}
      <div className={styles.imageWrapper}>
        <img src={item.image} alt={item.name} className={styles.productImage} />

        <div className={styles.badgeWrapper}>
          <span className={styles.badgeType}>{item.type}</span>
          <span className={styles.badgeDept}>{item.department}</span>
        </div>
      </div>

      {/* Product Info */}
      <div className={styles.productInfo}>
        <h3>{item.name}</h3>

        <div className={styles.metaRow}>
          <PackageSearch size={14} className={styles.metaIcon} />
          <span>{item.category}</span>
        </div>

        <div className={styles.metaRow}>
          <MapPin size={14} className={styles.metaIcon} />
          <span>{item.location}</span>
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
