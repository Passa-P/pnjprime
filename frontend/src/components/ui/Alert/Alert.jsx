import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import styles from './Alert.module.css';

const icons = {
  error: AlertCircle,
  success: CheckCircle,
  info: Info,
  warning: AlertTriangle,
};

export default function Alert({
  type = 'error',
  children,
  icon,
  className = '',
}) {
  const Icon = icon || icons[type] || AlertCircle;

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={`${styles.alert} ${styles[type]} ${className}`}
    >
      <Icon size={17} className={styles.icon} />
      <div className={styles.message}>{children}</div>
    </div>
  );
}
