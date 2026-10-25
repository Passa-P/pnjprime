import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import { MessageCircleMore, Banknote, Tag, GraduationCap } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import styles from './JasaDetailSummary.module.css';

export default function JasaDetailSummary({ name, type, department, onOrder }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const handleOrder = () => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN, {
        state: {
          from: {
            pathname: location.pathname,
            search: location.search,
            hash: location.hash,
          },
        },
      });
      return;
    }

    onOrder?.();
  };

  return (
    <Card className={styles.summaryCard} variant="noBorder">
      <h2 className={styles.title}>{name}</h2>

      <hr className={styles.divider} />

      <div className={styles.infoRow}>
        <div className={styles.iconBox}>
          <Tag size={16} />
        </div>
        <span className={styles.infoText}>{type}</span>
      </div>

      <div className={styles.infoRow}>
        <div className={styles.iconBox}>
          <GraduationCap size={16} />
        </div>
        <span className={styles.infoText}>{department}</span>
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
        onClick={handleOrder}
      >
        {isAuthenticated ? (
          <>
            <MessageCircleMore size={18} />
            Konsultasi Sekarang
          </>
        ) : (
          'Login untuk Konsultasi'
        )}
      </Button>
    </Card>
  );
}
