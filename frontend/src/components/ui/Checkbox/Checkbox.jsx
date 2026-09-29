import styles from "./Checkbox.module.css";

export default function Checkbox({
  label,
  checked,
  onChange,
  id,
}) {
  return (
    <div className={styles.container}>
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={onChange}
        className={styles.checkbox}
      />

      <label
        htmlFor={id}
        className={styles.label}
      >
        {label}
      </label>
    </div>
  );
}