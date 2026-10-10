import styles from './Sidebar.module.css';

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.placeholderText}>
        Sidebar Placeholder
      </div>
    </aside>
  );
}