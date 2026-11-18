import { useNavigate } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';

import { Building2, UserGroup } from 'lucide-react';
import Card from '@/components/ui/Card/Card';
import { ROUTES } from '@/constants/routes.constants';
import styles from './RuanganCard.module.css';

export default function RuanganCard({ item, isAdmin = false, onEdit, onDelete }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(ROUTES.RUANGAN_DETAIL.replace(':id', item.id));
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
    <Card variant="default" className={styles.ruanganCard} onClick={handleClick}>
      {/* Image & Badges */}
      <div className={styles.imageWrapper}>
        <img src={item.image} alt={item.name} className={styles.ruanganImage} />

        <div className={styles.badgeWrapper}>
          <span className={styles.badgeType}>{item.type}</span>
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

      {/* Ruangan Info */}
      <div className={styles.ruanganInfo}>
        <h3 className={styles.itemName}>{item.name}</h3>

        <div className={styles.metaRow}>
          <Building2 size={14} className={styles.metaIcon} />
          <span>{item.category}</span>
        </div>

        <div className={styles.metaRow}>
          <UserGroup size={14} className={styles.metaIcon} />
          <span>{item.capacity}</span>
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
