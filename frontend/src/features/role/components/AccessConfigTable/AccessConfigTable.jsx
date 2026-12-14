import { Fragment, useState, useEffect, useMemo } from 'react';
import { ArrowLeft, Save, Check } from 'lucide-react';
import Button from '@/components/ui/Button/Button';
import styles from './AccessConfigTable.module.css';

export default function AccessConfigTable({
  roles = [],
  modules = [],
  initialPermissions = {},
  isSaving = false,
  onSave,
  isInView = false,
  animationDelay = 0.15,
}) {
  const [permissions, setPermissions] = useState(initialPermissions);

  // Pastikan setiap role hanya muncul 1 kolom (mencegah duplikasi tampilan)
  const uniqueRoles = useMemo(() => {
    const seen = new Set();
    return (roles || []).filter((role) => {
      const nameKey = (role.roleName || role.nama_role || '')
        .trim()
        .toLowerCase();
      if (!nameKey || seen.has(nameKey)) return false;
      seen.add(nameKey);
      return true;
    });
  }, [roles]);

  useEffect(() => {
    setPermissions(initialPermissions);
  }, [initialPermissions]);

  const handleTogglePermission = (roleId, featureId) => {
    setPermissions((prev) => {
      const currentList = prev[roleId] || [];
      const isChecked = currentList.includes(featureId);

      const updatedList = isChecked
        ? currentList.filter((id) => id !== featureId)
        : [...currentList, featureId];

      return {
        ...prev,
        [roleId]: updatedList,
      };
    });
  };

  const handleReset = () => {
    setPermissions(initialPermissions);
  };

  const handleSave = () => {
    onSave?.(permissions);
  };

  return (
    <div
      className={`${styles.container} ${styles.animationItem} ${
        isInView ? 'slide-down' : ''
      }`}
      style={{ animationDelay: `${animationDelay}s` }}
    >
      <div className={styles.headerRow}>
        <div className={styles.titleGroup}>
          <h2 className={styles.title}>Konfigurasi Hak Akses</h2>
          <p className={styles.subtitle}>
            Tentukan modul dan fitur yang dapat di akses setiap role.
          </p>
        </div>

        <div className={styles.actionGroup}>
          <Button variant="outlineYellowDarkText" onClick={handleReset}>
            <ArrowLeft size={16} />
            Batal
          </Button>

          <Button variant="blue" onClick={handleSave} disabled={isSaving}>
            <Save size={16} />
            {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </Button>
        </div>
      </div>

      {/* Table Matrix */}
      <div className={styles.tableResponsive}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.moduleCol}>MODUL & FITUR</th>
              {uniqueRoles.map((role) => (
                <th key={role.id}>{role.roleName.toUpperCase()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {modules.map((mod, modIndex) => (
              <Fragment key={mod.category}>
                {/* Category Grouping Row */}
                <tr
                  className={`${styles.categoryRow} ${styles.animatedRow} ${
                    isInView ? 'slide-down' : ''
                  }`}
                  style={{
                    animationDelay: `${animationDelay + modIndex * 0.15}s`,
                  }}
                >
                  {/* Sticky Category Column */}
                  <td className={styles.categoryTitle}>{mod.category}</td>

                  {/* Background untuk sisa kolom role */}
                  <td
                    colSpan={uniqueRoles.length}
                    className={styles.categoryFill}
                    aria-hidden="true"
                  />
                </tr>

                {/* Feature Rows */}
                {mod.features.map((feature, featureIndex) => (
                  <tr
                    key={feature.id}
                    className={`${styles.featureRow} ${styles.animatedRow} ${
                      isInView ? 'slide-down' : ''
                    }`}
                    style={{
                      animationDelay: `${
                        animationDelay + (modIndex + featureIndex + 1) * 0.15
                      }s`,
                    }}
                  >
                    <td className={styles.featureNameCell}>
                      <div className={styles.featureContent}>
                        <span className={styles.featureName}>
                          {feature.name}
                        </span>
                        {feature.badge && (
                          <span className={styles.featureBadge}>
                            {feature.badge}
                          </span>
                        )}
                      </div>
                    </td>

                    {uniqueRoles.map((role) => {
                      const isChecked =
                        permissions[role.id]?.includes(feature.id) || false;

                      return (
                        <td
                          key={`${role.id}-${feature.id}`}
                          className={styles.checkCell}
                        >
                          <label className={styles.checkboxWrapper}>
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() =>
                                handleTogglePermission(role.id, feature.id)
                              }
                            />
                            <span className={styles.customCheckbox}>
                              {isChecked && <Check size={14} strokeWidth={3} />}
                            </span>
                          </label>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Legend */}
      <div className={styles.footerLegend}>
        <div className={styles.legendGroup}>
          <div className={styles.legendItem}>
            <span
              className={`${styles.legendIndicator} ${styles.activeIndicator}`}
            />
            <span>Memiliki Akses</span>
          </div>

          <div className={styles.legendItem}>
            <span
              className={`${styles.legendIndicator} ${styles.inactiveIndicator}`}
            />
            <span>Tidak Memiliki Akses</span>
          </div>
        </div>

        <span className={styles.disclaimerText}>
          * Perubahan akan segera berlaku setelah tombol Simpan ditekan.
        </span>
      </div>
    </div>
  );
}
