import { FaWhatsapp } from 'react-icons/fa';
import styles from './WhatsAppFloating.module.css';

export default function WhatsAppFloating() {
  return (
    <a
      href="https://wa.me/628xxxxxxxxxx"
      target="_blank"
      rel="noopener noreferrer"
      className={styles.whatsappFloating}
      aria-label="Hubungi kami melalui WhatsApp"
    >
      <FaWhatsapp className={styles.whatsappIcon} />
    </a>
  );
}