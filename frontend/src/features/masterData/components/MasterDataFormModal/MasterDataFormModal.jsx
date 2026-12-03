import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Save } from 'lucide-react';
import { FaPenToSquare } from 'react-icons/fa6';
import Input from '@/components/ui/Input/Input';
import Switch from '@/components/ui/Switch/Switch';
import Button from '@/components/ui/Button/Button';
import styles from './MasterDataFormModal.module.css';

export default function MasterDataFormModal({
  isOpen,
  mode = 'add', // 'add' | 'edit'
  categoryLabel = '',
  groupTitle = '',
  initialData = null,
  isSubmitting = false,
  showPersentase = false,
  onClose,
  onSubmit,
}) {
  const isEdit = mode === 'edit';

  const [name, setName] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [persentase, setPersentase] = useState('');
  const [persentaseError, setPersentaseError] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (isEdit && initialData) {
        setName(initialData.name || '');
        setIsActive(initialData.status === 'active');
        setPersentase(initialData.persentase != null ? String(initialData.persentase) : '');
      } else {
        setName('');
        setIsActive(true);
        setPersentase('');
      }
      setError('');
      setPersentaseError('');
    }
  }, [isOpen, isEdit, initialData]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose?.();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError('Nama data wajib diisi.');
      return;
    }

    let angka;
    if (showPersentase) {
      angka = Number(String(persentase).replace(',', '.'));
      if (String(persentase).trim() === '' || Number.isNaN(angka) || angka < 0 || angka > 100) {
        setPersentaseError('Persentase harus berupa angka 0 sampai 100.');
        return;
      }
    }

    onSubmit?.({
      id: isEdit ? initialData?.id : `md-${Date.now()}`,
      name: name.trim(),
      status: isActive ? 'active' : 'inactive',
      ...(showPersentase ? { persentase: angka } : {}),
    });
  };

  return createPortal(
    <div
      className={styles.overlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className={styles.modalContainer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="master-data-modal-title"
      >
        {/* Header */}
        <div className={styles.modalHeader}>
          <div className={styles.titleGroup}>
            <div className={styles.titleRow}>
              <h2 id="master-data-modal-title" className={styles.title}>
                {isEdit ? 'Edit data master' : 'Tambah data master'}
              </h2>
              {isEdit && (
                <FaPenToSquare size={18} className={styles.editTitleIcon} />
              )}
            </div>
            <p className={styles.subtitle}>
              {isEdit
                ? 'Edit & simpan pilihan dropdown.'
                : 'Tambahkan pilihan dropdown baru untuk katalog.'}
            </p>
          </div>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Tutup modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Context Info Box */}
        <div className={styles.contextBox}>
          <div className={styles.contextItem}>
            <span className={styles.contextLabel}>KATEGORI</span>
            <span className={styles.contextValue}>{categoryLabel}</span>
          </div>

          <div className={styles.contextItem}>
            <span className={styles.contextLabel}>KELOMPOK DATA</span>
            <span className={styles.contextValue}>{groupTitle}</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleFormSubmit} className={styles.form}>
          <Input
            label="Nama data"
            required
            placeholder={`Masukkan nama ${groupTitle.toLowerCase()}`}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            variant={isEdit ? 'edit' : 'default'}
            hint="Gunakan nama yang unik dan mudah dikenali."
            error={error}
          />

          {showPersentase && (
            <Input
              label="Persentase (%)"
              required
              placeholder="Contoh: 11"
              inputMode="decimal"
              value={persentase}
              onChange={(e) => {
                setPersentase(e.target.value);
                if (persentaseError) setPersentaseError('');
              }}
              variant={isEdit ? 'edit' : 'default'}
              hint="Angka 0 sampai 100. Isi 0 untuk bebas pajak."
              error={persentaseError}
            />
          )}

          <div className={styles.switchSection}>
            <Switch
              label="Status data"
              checked={isActive}
              onChange={setIsActive}
              variant={isEdit ? 'edit' : 'default'}
            />
            <p className={styles.switchHint}>
              Hanya data aktif yang ditampilkan pada dropdown.
            </p>
          </div>

          {/* Footer */}
          <div className={styles.modalFooter}>
            <Button
              type="button"
              variant="outlineYellowDarkText"
              onClick={onClose}
            >
              Batal
            </Button>

            {isEdit ? (
              <Button type="submit" variant="purple" disabled={isSubmitting}>
                <Save size={16} />
                <span>{isSubmitting ? 'Menyimpan...' : 'Simpan perubahan'}</span>
              </Button>
            ) : (
              <Button type="submit" variant="yellowDarkText" disabled={isSubmitting}>
                {isSubmitting ? 'Menyimpan...' : 'Simpan'}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}