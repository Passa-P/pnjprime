import { FaPhone } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";
import { FaMapMarkerAlt } from "react-icons/fa";

import styles from './ContactInfo.module.css';

export default function ContactInfo() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Informasi Kontak Kami</h1>
      <p className={styles.description}>
        Tim PNJ PRIME,{' '}
        <strong>Products, Research, Innovation, and Market Excellence</strong>{' '}
        siap melayani Anda. Jangan ragu untuk menghubungi kami melalui cara-cara
        berikut:
      </p>

      <div className={styles.contactList}>
        <div className={styles.contactItem}>
          <div className={styles.iconWrapper}>
            <FaPhone size={20} />
          </div>
          <div className={styles.contactText}>
            <h3>Telepon/WhatsApp</h3>
            <p className={styles.detail}>+082341212</p>
            <span className={styles.hint}>
              Jam Operasional: Senin - Jumat, 08:00 - 15:00 WIB
            </span>
          </div>
        </div>

        <div className={styles.contactItem}>
          <div className={styles.iconWrapper}>
            <IoMail size={22} />
          </div>
          <div className={styles.contactText}>
            <h3>Email</h3>
            <p className={styles.detail}>pnjprime@sch.id</p>
          </div>
        </div>

        <div className={styles.contactItem}>
          <div className={styles.iconWrapper}>
            <FaMapMarkerAlt size={22} />
          </div>
          <div className={styles.contactText}>
            <h3>Alamat</h3>
            <p className={styles.detail}>
              Gedung Rektorat, Kampus Politeknik Negeri Jakarta Depok, Jawa
              Barat, Indonesia
            </p>
            <span className={styles.hint}>Kunjungi kami pada jam operasional.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
