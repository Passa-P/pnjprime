import { useState } from 'react';
import styles from './Input.module.css';
import { Eye, EyeOff, Search } from 'lucide-react';

export default function Input({
  label,
  labelAction,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  leftIcon,
  rightIcon,
  hint,
  error,
  required = false,
  disabled = false,
  autoComplete,
  variant = 'default',
  customInputWrapper,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === 'password' ? (showPassword ? 'text' : 'password') : type;

  const renderLeftIcon = () => {
    if (leftIcon) return leftIcon;
    if (type === 'search') return <Search />;
    return null;
  };

  return (
    <div className={styles.container}>
      {label && (
        <div className={styles.labelWrapper}>
          <label className={styles.label}>
            {label}
            {required && <span className={styles.required}> *</span>}
          </label>
          {labelAction && (
            <div className={styles.labelAction}>{labelAction}</div>
          )}
        </div>
      )}

      <div
        className={`${styles.inputWrapper} ${
          type === 'search' ? styles.searchWrapper : ''
        } ${error ? styles.errorBorder : ''} ${
          variant === 'edit' ? styles.editVariant : ''
        } ${disabled ? styles.disabledWrapper : ''} ${customInputWrapper}`}
      >
        {renderLeftIcon() && (
          <span className={styles.leftIcon}>{renderLeftIcon()}</span>
        )}

        <input
          type={inputType}
          name={name}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          required={required}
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
