import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants.js';

import Card from '@/components/ui/Card/Card';
import logo from '@/assets/images/logo-2.png';
import styles from './About.module.css';

const About = () => {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to={ROUTES.HOME} className={styles.breadcrumbHome}>
            Beranda
          </Link>

          <span className={styles.separator}>/</span>

          <span>Tentang Kami</span>
        </nav>

        <section className={styles.hero}>
          <img src={logo} alt="PNJ PRIME" className={styles.logo} />
        </section>

        <section className={styles.content}>
          <h1 className={styles.title}>Tentang PNJ PRIME</h1>

          <Card variant="greenTinted">
            <div className={styles.descriptionGrid}>
              <div className={styles.column}>
                <p>
                  PNJ PRIME (Products, Research, Innovation, and Market
                  Excellence) hadir sebagai platform yang menjembatani potensi
                  inovasi Politeknik Negeri Jakarta dengan kebutuhan industri
                  dan masyarakat. Platform ini menjadi wadah terpusat untuk
                  memperkenalkan, menyalurkan, dan mendukung hilirisasi produk
                  serta hasil penelitian dan inovasi yang dikembangkan di
                  lingkungan PNJ.
                </p>

                <p>
                  PNJ PRIME berkomitmen untuk membangun ekosistem inovasi yang
                  terhubung, di mana hasil penelitian dan produk unggulan PNJ
                  dapat dikenal, dimanfaatkan, dan dikembangkan lebih luas untuk
                  memberikan dampak nyata bagi industri dan masyarakat.
                </p>
              </div>

              <div className={styles.column}>
                <p>
                  Rekayasa Teknologi dan Pusat Unggulan (RTPU) berperan dalam
                  mendukung pengelolaan dan pengembangan PNJ PRIME sebagai
                  bagian dari upaya mendorong hilirisasi hasil penelitian dan
                  inovasi. Melalui kolaborasi antara sivitas akademika,
                  industri, dan masyarakat, PNJ PRIME diharapkan dapat
                  memperluas pemanfaatan inovasi serta menciptakan nilai yang
                  nyata.
                </p>

                <p>
                  Dengan mengintegrasikan produk, penelitian, inovasi, dan akses
                  pasar, PNJ PRIME berkomitmen menjadi jembatan antara
                  keunggulan akademik PNJ dengan kebutuhan dunia industri dan
                  masyarakat.
                </p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
};

export default About;
