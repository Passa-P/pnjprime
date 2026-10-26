import { ChevronRight } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import styles from './UserAccessRightsCard.module.css';

export default function UserAccessRightsCard({ modules = [] }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Hak Akses</h3>

      <hr className={styles.divider} />

      <div className={styles.section}>
        <span className={styles.label}>MODUL TERAKSES</span>
        <div className={styles.chipGroup}>
          {modules.map((mod, idx) => (
            <span key={idx} className={styles.chip}>
              {mod}
            </span>
          ))}
        </div>
      </div>

      <Button variant="lightBlue" className={styles.matrixBtn}>
        <span>Lihat Matriks Hak Akses</span>
        <ChevronRight size={16} />
      </Button>
    </div>
  );
}
