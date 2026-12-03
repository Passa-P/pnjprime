import { FaPenToSquare, FaTrashCan } from 'react-icons/fa6';
import { Plus } from 'lucide-react';
import Button from '@/components/ui/Button/Button';
import styles from './MasterDataGroupCard.module.css';

export default function MasterDataGroupCard({
  title,
  items = [],
  totalItemsCount,
  showPersentase = false,
  onAdd,
  onEdit,
  onDelete,
  onToggleStatus,
}) {
  const displayTotal = totalItemsCount ?? items.length;

  return (
    <div className={styles.card}>
      {/* Card Header */}
      <div className={styles.cardHeader}>
        <div className={styles.headerText}>
          <h3 className={styles.title}>{title}</h3>
          <span className={styles.subtitle}>
            {displayTotal} pilihan tersedia
          </span>
        </div>

        <Button variant="yellowDarkText" onClick={onAdd}>
          <Plus size={16} />
          <span>Tambah</span>
        </Button>
      </div>

      {/* Mini Table */}
      <div className={styles.tableResponsive}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.colNo}>NO</th>
              <th>NAMA DATA</th>
              {showPersentase && <th>PERSENTASE</th>}
              <th>STATUS</th>
              <th className={styles.right}>AKSI</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? (
              items.map((item, index) => (
                <tr
                  key={item.id}
                  className={styles.clickableRow}
                  onClick={() => onEdit?.(item)}
                >
                  <td className={styles.noCell}>
                    {String(index + 1).padStart(2, '0')}
                  </td>
                  <td className={styles.bold}>{item.name}</td>
                  {showPersentase && (
                    <td>{item.persentase != null ? `${item.persentase}%` : '-'}</td>
                  )}
                  <td>
                    <span
                      className={
                        item.status === 'active'
                          ? styles.statusActive
                          : styles.statusInactive
                      }
                      style={{ cursor: onToggleStatus ? 'pointer' : 'default' }}
                      title={onToggleStatus ? 'Klik untuk mengubah status' : undefined}
                      onClick={(e) => {
                        if (onToggleStatus) {
                          e.stopPropagation();
                          onToggleStatus(item);
                        }
                      }}
                    >
                      ● {item.status === 'active' ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionCell}>
                      <button
                        type="button"
                        className={styles.iconBtnPurple}
                        title="Edit Data"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEdit?.(item);
                        }}
                      >
                        <FaPenToSquare size={17} />
                      </button>
                      <button
                        type="button"
                        className={styles.iconBtnRed}
                        title="Hapus Data"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete?.(item);
                        }}
                      >
                        <FaTrashCan size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={showPersentase ? 5 : 4} className={styles.emptyCell}>
                  Tidak ada data yang cocok dengan pencarian
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Card Footer */}
      <div className={styles.cardFooter}>
        Menampilkan {items.length} dari {displayTotal} data
      </div>
    </div>
  );
}
