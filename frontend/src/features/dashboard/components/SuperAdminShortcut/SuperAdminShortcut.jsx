import styles from './SuperAdminShortcut.module.css';

export default function SuperAdminShortcut({ shortcuts = [] }) {
  return (
    <div className={styles.grid}>
      {shortcuts.map((item) => {
        const IconComponent = item.icon;
        return (
          <div key={item.id} className={styles.card}>
            <div
              className={styles.iconBox}
              style={{
                backgroundColor: item.iconBg,
                color: item.iconColor,
              }}
            >
              <IconComponent size={24} />
            </div>
            <div className={styles.textGroup}>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.description}>{item.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}