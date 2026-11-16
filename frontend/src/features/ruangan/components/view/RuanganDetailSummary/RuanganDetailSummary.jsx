import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import { BuildingComplex, Tag, UserGroup, MapPin } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import styles from './RuanganDetailSummary.module.css';
import Card from '@/components/ui/Card/Card';

export default function RuanganDetailSummary({
  name,
  duration = 'Full Day',
  timeRange = '07:00 - 17:00',
  price,
  ruanganInfo,
  onBooking,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const isCustomer = user?.role === 'customer';

  const handleBooking = () => {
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

    if (!isCustomer) return;

    onBooking?.();
  };

  return (
    <div className={styles.summaryCard}>
      <Card variant="noBorder">
        <h2>{name}</h2>

        <div className={styles.durationMeta}>
          <span className={styles.durationTitle}>{duration}</span>
          <span className={styles.timeRange}>{timeRange}</span>
        </div>

        <hr className={styles.divider} />

        <div className={styles.priceTag}>{price}</div>

        <Button
          variant="yellowDarkText"
          className={styles.bookingButton}
          onClick={handleBooking}
          disabled={isAuthenticated && !isCustomer}
        >
          {!isAuthenticated
            ? 'Login untuk Booking'
            : !isCustomer
              ? 'Khusus Customer'
              : 'Booking Sekarang'}
        </Button>
      </Card>

      {ruanganInfo && (
        <Card className={styles.infoCard}>
          <div className={styles.infoCardHeader}>
            <h3>Informasi Ruangan</h3>
          </div>

          <div className={styles.infoList}>
            {/* {ruanganInfo.facility && (
              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <BuildingComplex size={20} className={styles.iconBuilding} />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>FASILITAS</span>
                  <span className={styles.infoValue}>
                    {ruanganInfo.facility}
                  </span>
                </div>
              </div>
            )} */}

            {ruanganInfo.type && (
              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <Tag size={20} className={styles.iconTag} />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>JENIS RUANG</span>
                  <span className={styles.infoValue}>{ruanganInfo.type}</span>
                </div>
              </div>
            )}

            {ruanganInfo.capacity && (
              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <UserGroup size={20} className={styles.iconUsers} />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>KAPASITAS</span>
                  <span className={styles.infoValue}>
                    {ruanganInfo.capacity}
                  </span>
                </div>
              </div>
            )}

            {ruanganInfo.location && (
              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <MapPin size={20} className={styles.iconLocation} />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>LOKASI</span>
                  <span className={styles.infoValue}>
                    {ruanganInfo.location}
                  </span>
                </div>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
