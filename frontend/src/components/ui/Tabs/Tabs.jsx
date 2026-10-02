import styles from './Tabs.module.css';

export default function Tabs({ items = [], activeTab, onChange }) {
  return (
    <div className={styles.tabHeader}>
      {items.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`${styles.tabButton} ${
            activeTab === tab.id ? styles.activeTab : ''
          }`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
