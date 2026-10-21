import {
  Building2,
  PackageSearch,
  FileCheck,
  MapPin,
  Mail,
  Phone,
} from 'lucide-react';
import { FaInstagram, FaYoutube, FaFacebookF } from 'react-icons/fa6';
import logoImage from '@/assets/images/logo-2.png';
import livinLogo from '@/assets/images/livin-logo.png';
import bcaLogo from '@/assets/images/bca-logo.png';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand & Deskripsi */}
          <div className={styles.brandCol}>
            <div className={styles.logo}>
              <img src={logoImage} alt="Logo" className={styles.logoImage} />
              <div className={styles.logoText}>
                <span className={styles.logoTitle}>PNJ PRIME</span>
                <span>Politeknik Negeri Jakarta</span>
              </div>
            </div>
            <p className={styles.description}>
              Platform terintegrasi untuk layanan Politeknik Negeri Jakarta
              dengan teknologi terdepan dan inovasi berkelanjutan.
            </p>
            <div className={styles.socialIcons}>
              <a href="#" className={styles.socialBtn} aria-label="Instagram">
                <FaInstagram size={18} />
              </a>
              <a href="#" className={styles.socialBtn} aria-label="Youtube">
                <FaYoutube size={18} />
              </a>
              <a href="#" className={styles.socialBtn} aria-label="Facebook">
                <FaFacebookF size={18} />
              </a>
            </div>
          </div>

          {/* Layanan Kami */}
          <div className={styles.navCol}>
            <h4 className={styles.colTitle}>Layanan Kami</h4>
            <ul className={styles.linkList}>
              <li>
                <a href="#" className={styles.OfferingsLink}>
                  <div className={styles.iconWrapper}>
                    <Building2 size={18} />
                  </div>
                  <span>Ruangan</span>
                </a>
              </li>
              <li>
                <a href="#" className={styles.OfferingsLink}>
                  <div className={styles.iconWrapper}>
                    <PackageSearch size={18} />
                  </div>
                  <span>Produk</span>
                </a>
              </li>
              <li>
                <a href="#" className={styles.OfferingsLink}>
                  <div className={styles.iconWrapper}>
                    <FileCheck size={18} />
                  </div>
                  <span>Pengujian</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Pembayaran */}
          <div className={styles.navCol}>
            <h4 className={styles.colTitle}>Pembayaran</h4>
            <div className={styles.paymentLogos}>
              <img
                src={livinLogo}
                alt="Livin' by Mandiri"
                className={styles.paymentImg}
              />
              <img src={bcaLogo} alt="BCA" className={styles.paymentImgBca} />
            </div>
          </div>

          {/* Kontak Kami */}
          <div className={styles.navCol}>
            <h4 className={styles.colTitle}>Kontak Kami</h4>
            <ul className={styles.contactList}>
              <li>
                <MapPin size={18} className={styles.contactIcon} />
                <span>
                  Jl. Prof. Dr. G.A. Siwabessy, Kampus UI Depok, Jawa Barat
                  16425
                </span>
              </li>
              <li>
                <Mail size={18} className={styles.contactIcon} />
                <span>pnjprime@sch.ac.id</span>
              </li>
              <li>
                <Phone size={18} className={styles.contactIcon} />
                <span>(021) 39338840</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Hak Cipta / Copyright */}
        <div className={styles.copyright}>
          <p>
            © 2026 PNJ PRIME Politeknik Negeri Jakarta. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
