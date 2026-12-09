import styles from './SplashScreen3.module.css';
import splashVideo from '@/assets/videos/splash-screen.mp4';

export default function SplashScreen3({ isExiting = false }) {
  return (
    <div
      className={`${styles.splashScreen} ${isExiting ? styles.exiting : ''}`}
    >
      <video className={styles.video} autoPlay muted playsInline preload="auto">
        <source src={splashVideo} type="video/mp4" />
      </video>
    </div>
  );
}
