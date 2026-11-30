import styles from './SplashScreen2.module.css';

import brandFragment from '../../../assets/images/splash/brand-fragment.svg';
import brandShadow from '../../../assets/images/splash/brand-fragment-shadow.svg';
import wordmarkFragment from '../../../assets/images/splash/wordmark-fragment.svg';
import lineFragment from '../../../assets/images/splash/line-fragment.svg';

function SplashScreen2({ isExiting }) {
  return (
    <main
      className={`${styles.splashScreen} ${isExiting ? styles.exiting : ''}`}
    >
      <div className={styles.scene}>
        <div className={styles.mainGroup}>
          <img
            src={wordmarkFragment}
            className={styles.wordmarkFragment}
            alt=""
          />

          <div className={styles.brandPosition}>
            <div className={styles.brandRotation}>
              <img src={brandFragment} alt="" />

              <img
                src={brandShadow}
                className={styles.brandShadowOverlay}
                alt=""
              />
            </div>
          </div>

          <div className={styles.accentCircle} />

          <img src={lineFragment} className={styles.lineFragment} alt="" />
        </div>
      </div>
    </main>
  );
}

export default SplashScreen2;
