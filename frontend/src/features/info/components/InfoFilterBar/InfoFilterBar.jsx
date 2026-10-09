import { useState } from 'react';
import ChipButton from '@/components/ui/ChipButton/ChipButton';
import styles from './InfoFilterBar.module.css';

const categories = [
  'Semua',
  'Produk',
  'Layanan',
  'Pemberitahuan',
];

const InfoFilterBar = () => {
  const [activeCategory, setActiveCategory] = useState('Semua');

  return (
    <div className={styles.filterBar}>
      {categories.map((category) => (
        <ChipButton
          key={category}
          label={category}
          isActive={activeCategory === category}
          onClick={() => setActiveCategory(category)}
        />
      ))}
    </div>
  );
};

export default InfoFilterBar;