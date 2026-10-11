import { MessageCircleMore, Banknote, Tag } from 'lucide-react';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import styles from './ServiceDetailSummary.module.css';

export default function ServiceDetailSummary({ name, type, onOrder }) {
  return (
    <Card className={styles.summaryCard}>
      <h2 className={styles.title}>{name}</h2>

      <hr className={styles.divider} />

      <div className={styles.infoRow}>
        <div className={styles.iconBox}>
          <Tag size={16} />
        </div>
        <span className={styles.infoText}>{type}</span>
      </div>

      <div className={styles.priceNoticeBox}>
        <div className={styles.priceIconBox}>
          <Banknote size={16} />
        </div>
        <span>Harga ditentukan setelah project scope</span>
      </div>

      <Button
        variant="yellowDarkText"
        className={styles.buyButton}
        onClick={onOrder}
      >
        <MessageCircleMore size={18} />
        Konsultasi Sekarang
      </Button>
    </Card>
  );
}
