import { useRef, useState } from 'react';
import { Filter } from 'lucide-react';
import styles from './FilterDropdown.module.css';

export default function FilterDropdown({
  label = 'Filter',
  options = [],
  selectedValues = [],
  onChange,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleChange = (id) => {
    const exists = selectedValues.includes(id);

    if (exists) {
      onChange(selectedValues.filter((item) => item !== id));
    } else {
      onChange([...selectedValues, id]);
    }
  };

  return (
    <div
      className={styles.container}
      ref={dropdownRef}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        className={`${styles.trigger} ${
          selectedValues.length > 0 ? styles.active : ''
        }`}
      >
        <Filter size={16} />
        <span>{label}</span>

        {selectedValues.length > 0 && (
          <span className={styles.count}>{selectedValues.length}</span>
        )}
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          {options.map((option) => (
            <label key={option.id} className={styles.option}>
              <input
                type="checkbox"
                checked={selectedValues.includes(option.id)}
                onChange={() => handleChange(option.id)}
              />

              <span>{option.label}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
