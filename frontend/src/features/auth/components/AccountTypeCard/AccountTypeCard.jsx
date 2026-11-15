import { UserRound, BuildingComplex, GraduationCap, Check } from 'lucide-react';
import Card from '@/components/ui/Card/Card';
import styles from './AccountTypeCard.module.css';

const ACCOUNT_OPTIONS = [
  {
    id: 'perorangan',
    title: 'Perorangan',
    desc: 'Pendaftaran atas nama pribadi.',
    icon: UserRound,
  },
  {
    id: 'industri',
    title: 'Industri / Perusahaan',
    desc: 'Pendaftaran sebagai badan usaha.',
    icon: BuildingComplex,
  },
  {
    id: 'institusi',
    title: 'Institusi Pendidikan',
    desc: 'Sekolah, kampus, atau lembaga pendidikan.',
    icon: GraduationCap,
  },
];

export default function AccountTypeCard({ selectedType, onSelect }) {
  return (
    <Card variant="noBorder" className={styles.typeCard}>
      <div
        className={`${styles.cardHeader} ${styles.animateItem} slide-down`}
        style={{ animationDelay: '0.9s' }}
      >
        <h3>Pilih pendaftaran</h3>
        <p>
          Pilihan ini menentukan informasi dan dokumen yang perlu Anda lengkapi.
        </p>
      </div>

      <div className={styles.optionList}>
        {ACCOUNT_OPTIONS.map((opt) => {
          const IconComponent = opt.icon;
          const isActive = selectedType === opt.id;

          return (
            <div
              key={opt.id}
              className={`${styles.optionItem} ${styles.animateItem} slide-down ${isActive ? styles.activeOption : ''}`}
              style={{
                animationDelay: `${1.2 + ACCOUNT_OPTIONS.indexOf(opt) * 0.3}s`,
              }}
              onClick={() => onSelect(opt.id)}
            >
              <div className={styles.optionIconWrapper}>
                <IconComponent size={18} />
              </div>
              <div className={styles.optionContent}>
                <div className={styles.optionTitleRow}>
                  <h3 className={styles.optionTitle}>{opt.title}</h3>
                  {isActive && <Check size={16} className={styles.checkIcon} />}
                </div>
                <p className={styles.optionDesc}>{opt.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
