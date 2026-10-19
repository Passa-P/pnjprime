import { useNavigate } from 'react-router-dom';
import { PackageSearch, Pencil, Trash2 } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import { ROUTES } from '@/constants/routes.constants';
import styles from './ServiceCard.module.css';

export default function ServiceCard({
  item,
  isAdmin = false,
  onEdit,
  onDelete,
}) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(ROUTES.SERVICE_DETAIL.replace(':id', item.id));
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    onEdit?.(item);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    onDelete?.(item);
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

        {/* Floating Action Buttons Mode Admin */}
        {isAdmin && (
          <div className={styles.adminActions}>
            <button
              type="button"
              className={styles.editBtn}
              onClick={handleEditClick}
              title="Edit Produk"
            >
              <Pencil size={14} />
            </button>
            <button
              type="button"
              className={styles.deleteBtn}
              onClick={handleDeleteClick}
              title="Hapus Produk"
            >
              <Trash2 size={14} />
            </button>
          </div>
        )}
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
