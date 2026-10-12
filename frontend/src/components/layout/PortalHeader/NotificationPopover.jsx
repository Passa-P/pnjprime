import { useEffect, useRef } from 'react';
import { CheckCheck, MessageSquare, Bell, X } from 'lucide-react';
import styles from './NotificationPopover.module.css';

const NOTIFICATIONS = [
  {
    id: 1,
    title: 'Pembaruan status pesanan',
    description: 'Status pesanan Anda berhasil diperbarui.',
    date: 'Hari ini',
    isNew: true,
  },
  {
    id: 2,
    title: 'Informasi PNJ PRIME',
    description: 'Periksa informasi terbaru mengenai layanan.',
    date: 'Kemarin',
    isNew: false,
  },
];

const MESSAGES = [
  {
    id: 1,
    title: 'Layanan PNJ PRIME',
    description: 'Terima kasih telah menggunakan layanan kami.',
    date: 'Hari ini',
    isNew: true,
  },
  {
    id: 2,
    title: 'Informasi layanan',
    description: 'Silakan hubungi bantuan jika membutuhkan bantuan.',
    date: 'Kemarin',
    isNew: false,
  },
];

export default function NotificationPopover({
  type = 'notifications',
  onClose,
}) {
  const popoverRef = useRef(null);
  const isMessages = type === 'messages';
  const items = isMessages ? MESSAGES : NOTIFICATIONS;

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target)
      ) {
        onClose?.();
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose?.();
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  return (
    <section ref={popoverRef} className={styles.popover}>
      <div className={styles.header}>
        <div className={styles.heading}>
          {isMessages ? (
            <MessageSquare size={18} />
          ) : (
            <Bell size={18} />
          )}
          <h3>{isMessages ? 'Pesan' : 'Notifikasi'}</h3>
        </div>

        <button
          type="button"
          className={styles.closeButton}
          aria-label="Tutup"
          onClick={onClose}
        >
          <X size={17} />
        </button>
      </div>

      <div className={styles.list}>
        {items.map((item) => (
          <article key={item.id} className={styles.item}>
            <span
              className={`${styles.statusDot} ${
                item.isNew ? styles.newDot : styles.readDot
              }`}
            />

            <div className={styles.itemContent}>
              <div className={styles.itemTitle}>
                <strong>{item.title}</strong>
                {item.isNew && (
                  <span className={styles.badge}>Baru</span>
                )}
              </div>

              <p>{item.description}</p>
              <small>{item.date}</small>
            </div>
          </article>
        ))}
      </div>

      <button
        type="button"
        className={styles.footerButton}
        onClick={onClose}
      >
        <CheckCheck size={16} />
        Tutup
      </button>
    </section>
  );
}