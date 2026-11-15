import styles from './SplashScreen.module.css';

import brandFragment from '../../../assets/images/splash/brand-fragment.svg';
import wordmarkFragment from '../../../assets/images/splash/wordmark-fragment.svg';
import lineFragment from '../../../assets/images/splash/line-fragment.svg';

function SplashScreen({ isExiting }) {
  return (
    <main
      className={`${styles.splashScreen} ${isExiting ? styles.exiting : ''}`}
    >
      <div className={styles.scene}>
        <img
          src={wordmarkFragment}
          className={styles.wordmarkFragment}
          alt=""
        />

        <div className={styles.brandViewport}>
          <img src={brandFragment} className={styles.brandFragment} alt="" />
        </div>

        <div className={styles.accentCircle} />

        <img src={lineFragment} className={styles.lineFragment} alt="" />
      </div>
    </main>
  );
}

export default SplashScreen;
