import { useLayoutEffect, useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';

import styles from './HomeTransition.module.css';
import SplashScreen from '@/features/splashScreen3/components/SplashScreen3';
import useAuth from '@/features/auth/hooks/useAuth';

const SPLASH_SESSION_KEY = 'pnjprime_splash_shown';

function HomeTransition() {
  const { isLoading } = useAuth();

  const [shouldShowSplash] = useState(
    () => sessionStorage.getItem(SPLASH_SESSION_KEY) !== 'true'
  );

  const [isSplashVisible, setIsSplashVisible] = useState(shouldShowSplash);
  const [isExiting, setIsExiting] = useState(false);
  const [isLandingVisible, setIsLandingVisible] = useState(!shouldShowSplash);

  const [isAnimationComplete, setIsAnimationComplete] = useState(false);

  useLayoutEffect(() => {
    if (!shouldShowSplash) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [shouldShowSplash]);

  useEffect(() => {
    if (!shouldShowSplash) return;

    const animationTimer = setTimeout(() => {
      setIsAnimationComplete(true);
    }, 4450);

    return () => clearTimeout(animationTimer);
  }, [shouldShowSplash]);

  useEffect(() => {
    if (!shouldShowSplash || !isAnimationComplete || isLoading) return;

    setIsExiting(true);
    setIsLandingVisible(true);

    const removeTimer = setTimeout(() => {
      sessionStorage.setItem(SPLASH_SESSION_KEY, 'true');
      setIsSplashVisible(false);
    }, 1800);

    return () => clearTimeout(removeTimer);
  }, [shouldShowSplash, isAnimationComplete, isLoading]);

  return (
    <div
      className={`${styles.homeTransition} ${
        isSplashVisible ? styles.splashActive : ''
      } ${isLandingVisible ? styles.landingVisible : ''}`}
    >
      <div className={styles.landingContent}>
        <Outlet context={{ isLandingVisible }} />
      </div>

      {isSplashVisible && <SplashScreen isExiting={isExiting} />}
    </div>
  );
}

export default HomeTransition;
