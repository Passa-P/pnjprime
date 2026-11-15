import { useLayoutEffect, useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';

import styles from './HomeTransition.module.css';
import SplashScreen from '@/features/splashScreen/components/SplashScreen';

function HomeTransition() {
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [isLandingVisible, setIsLandingVisible] = useState(false);

  useLayoutEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    // Animasi selesai: 2450ms
    // Jeda: 2000ms
    const landingTimer = setTimeout(() => {
      setIsLandingVisible(true);
    }, 4450);

    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 4450);

    // Durasi transisi: 1400ms
    const removeTimer = setTimeout(() => {
      setIsSplashVisible(false);
    }, 5950);

    return () => {
      clearTimeout(landingTimer);
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  return (
    <div
      className={`${styles.homeTransition} ${
        isSplashVisible ? styles.splashActive : ''
      } ${isLandingVisible ? styles.landingVisible : ''}`}
    >
      <div className={styles.landingContent}>
        <Outlet />
      </div>

      {isSplashVisible && <SplashScreen isExiting={isExiting} />}
    </div>
  );
}

export default HomeTransition;
