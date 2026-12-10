import { createPortal } from 'react-dom';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import styles from './ActionModal.module.css';

export default function ActionModal({
  open,
  type = 'confirmation',
  variant = 'danger',
  icon: CustomIcon,
  title,
  message,
  confirmText = 'Konfirmasi',
  cancelText = 'Batal',
  backText = 'Kembali',
  onConfirm,
  onClose,
  actions,
  isLoading = false,
}) {
  if (!open) return null;

  const isSuccess = variant === 'success';

  const DefaultIcon =
    type === 'confirmation'
      ? AlertTriangle
      : isSuccess
        ? CheckCircle2
        : AlertTriangle;
  const Icon = CustomIcon || DefaultIcon;

  const defaultActions =
    type === 'confirmation'
      ? [
          {
            label: cancelText,
            color: 'neutral',
            onClick: onClose,
          },
          {
            label: confirmText,
            color: isSuccess ? 'success' : 'danger',
            onClick: onConfirm,
            loading: true,
          },
        ]
      : [
          {
            label: backText,
            color: isSuccess ? 'success' : 'danger',
            onClick: onClose,
          },
        ];

  const modalActions = actions ?? defaultActions;

  return createPortal(
    <div
      className={styles.overlay}
      onMouseDown={isLoading ? undefined : onClose}
    >
      <div
        className={styles.modal}
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="action-modal-title"
      >
        <div
          className={`${styles.iconWrapper} ${
            isSuccess ? styles.success : styles.danger
          }`}
        >
          <Icon size={30} />
        </div>

        <h3 id="action-modal-title" className={styles.title}>
          {title}
        </h3>

        <p className={styles.message}>{message}</p>

        <div className={styles.actions}>
          {modalActions.map((action, index) => {
            const color = action.color || 'neutral';

            return (
              <Button
                key={`${action.label}-${index}`}
                variant={
                  color === 'success'
                    ? 'green'
                    : color === 'danger'
                      ? 'red'
                      : 'subtle'
                }
                className={`${styles.actionButton}`}
                onClick={action.onClick}
                loading={isLoading && action.loading}
                disabled={isLoading || action.disabled}
              >
                {action.label}
              </Button>
            );
          })}
        </div>
      </div>
    </div>,
    document.body
  );
}
