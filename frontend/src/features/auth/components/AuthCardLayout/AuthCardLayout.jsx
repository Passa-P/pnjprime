import { Outlet } from 'react-router-dom';

import styles from './AuthCardLayout.module.css';
import authIllustration from '@/assets/images/auth-illustration.png';

export default function AuthCardLayout() {
  return (
    <div className={`container ${styles.loginContainer}`}>
      <div className={`${styles.formSection}`}>
        <Outlet />
      </div>

      <div
        className={`${styles.illustrationSection} ${styles.illustrationAnimate}`}
      >
        <div className={styles.ellipseLayer1} />
        <div className={styles.ellipseLayer2} />
        <div className={styles.ellipseLayer3} />

        <img
          src={authIllustration}
          alt="PNJ Prime Auth Decoration"
          className={styles.illustrationImage}
        />
      </div>
    </div>
  );
}
