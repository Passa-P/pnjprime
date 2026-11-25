import { useNavigate } from 'react-router-dom';
import { PackageSearch, MapPin, Pencil, Trash2 } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import { ROUTES } from '@/constants/routes.constants';
import styles from './ProdukCard.module.css';

export default function ProdukCard({
  item,
  isAdmin = false,
  onEdit,
  onDelete,
}) {
  const navigate = useNavigate();
  const isPurchase = item.offeringsType === 'productOrder';
  const availabilityStatus = item.availabilityStatus ?? item.statusKetersediaan;

  const handleClick = () => {
    const detailRoute = !isPurchase
      ? ROUTES.PRODUK_BOOKING_DETAIL
      : ROUTES.PRODUK_DETAIL;

    navigate(detailRoute.replace(':id', item.id));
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
    <Card variant="default" className={styles.produkCard} onClick={handleClick}>
      {/* Image & Badges */}
      <div className={styles.imageWrapper}>
        <img src={item.image} alt={item.name} className={styles.produkImage} />

        <div className={styles.badgeWrapper}>
          <span className={styles.badgeType}>{item.type}</span>

          {/* 
            Ini persis seperti JasaCard: 
            Tetap merender badge, meskipun item.department kosong (null).
            Menggunakan inline style agar tidak perlu ubah CSS.
          */}
          <span
            style={{
              backgroundColor: '#ecfdf5',
              color: '#065f46',
              fontSize: '12px',
              fontWeight: '600',
              padding: '4px 10px',
              borderRadius: '4px',
              border: '1px solid #a7f3d0',
              width: 'fit-content',
              marginTop: '6px',
            }}
          >
            {item.department}
          </span>
        </div>

        {isPurchase && availabilityStatus && (
          <span className={styles.badgeAvailability}>
            {/custom/i.test(availabilityStatus)
              ? 'Pre-Order (Custom)'
              : /pre/i.test(availabilityStatus)
                ? 'Pre-Order'
                : 'Ready'}
          </span>
        )}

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

      {/* Produk Info */}
      <div className={styles.produkInfo}>
        <h3 className={styles.itemName}>{item.name}</h3>

        <div className={styles.metaRow}>
          <PackageSearch size={14} className={styles.metaIcon} />
          <span>{item.category}</span>
        </div>

        {item.location && (
          <div className={styles.metaRow}>
            <MapPin size={14} className={styles.metaIcon} />
            <span>{item.location}</span>
          </div>
        )}

        {/* Price & Orders */}
        <div className={styles.priceRow}>
          <span className="price">
            {/custom/i.test(availabilityStatus || '')
              ? 'Harga setelah konsultasi'
              : item.price}
          </span>
          <span className={styles.orders}>{item.orders}</span>
        </div>

        {/* Description */}
        <p className={styles.description}>{item.description}</p>
      </div>
    </Card>
  );
}
