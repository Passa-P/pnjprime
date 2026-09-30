import { useState } from 'react';
import styles from './Input.module.css';
import { Eye, EyeOff } from 'lucide-react';

export default function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  leftIcon,
  rightIcon,
  hint,
  error,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === 'password' ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={styles.container}>
      {label && <label className={styles.label}>{label}</label>}

      <div
        className={`${styles.inputWrapper} ${error ? styles.errorBorder : ''}`}
      >
        {leftIcon && <span className={styles.leftIcon}>{leftIcon}</span>}

        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={styles.input}
        />

        {type === 'password' ? (
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className={styles.rightIcon} />
            ) : (
              <Eye className={styles.rightIcon} />
            )}
          </button>
        ) : (
          rightIcon && <span className={styles.rightIcon}>{rightIcon}</span>
        )}
      </div>

      {error ? (
        <p className={styles.errorText}>{error}</p>
      ) : (
        hint && <p className={styles.hintText}>{hint}</p>
      )}
    </div>
  );
}
