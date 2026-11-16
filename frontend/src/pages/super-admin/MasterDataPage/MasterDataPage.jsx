import { useState, useMemo } from 'react';
import MasterDataFilterBar from '@/features/masterData/components/MasterDataFilterBar/MasterDataFilterBar';
import MasterDataGroupCard from '@/features/masterData/components/MasterDataGroupCard/MasterDataGroupCard';
import MasterDataFormModal from '@/features/masterData/components/MasterDataFormModal/MasterDataFormModal';
import {
  MASTER_DATA_CATEGORIES,
  MOCK_MASTER_DATA,
} from '@/features/masterData/data/masterDataMock';
import styles from './MasterDataPage.module.css';

export default function MasterDataPage() {
  const [masterData, setMasterData] = useState(MOCK_MASTER_DATA);
  const [activeCategory, setActiveCategory] = useState('umum');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal State
  const [modalState, setModalState] = useState({
    isOpen: false,
    mode: 'add', // 'add' | 'edit'
    groupId: null,
    groupTitle: '',
    item: null,
  });

  const handleSelectCategory = (categoryKey) => {
    setActiveCategory(categoryKey);
    setSearchQuery('');
  };

  // Hitung ulang badgeCount kategori secara dinamis berdasarkan state
  const dynamicCategories = useMemo(
    () =>
      MASTER_DATA_CATEGORIES.map((cat) => {
        const groups = masterData[cat.key] || [];
        const total = groups.reduce((acc, g) => acc + g.items.length, 0);
        return {
          ...cat,
          badgeCount: total,
        };
      }),
    [masterData]
  );

  const currentGroups = useMemo(
    () => masterData[activeCategory] || [],
    [masterData, activeCategory]
  );

  const filteredGroups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return currentGroups.map((group) => ({
      ...group,
      totalItemsCount: group.items.length,
      items: query
        ? group.items.filter((item) => item.name.toLowerCase().includes(query))
        : group.items,
    }));
  }, [currentGroups, searchQuery]);

  const totalValuesCount = useMemo(
    () => currentGroups.reduce((acc, group) => acc + group.items.length, 0),
    [currentGroups]
  );

  const activeCategoryObj = dynamicCategories.find(
    (cat) => cat.key === activeCategory
  );
  const activeCategoryLabel = activeCategoryObj?.label || 'Umum';

  // Handlers Modal
  const handleOpenAddModal = (group) => {
    setModalState({
      isOpen: true,
      mode: 'add',
      groupId: group.id,
      groupTitle: group.title,
      item: null,
    });
  };

  const handleOpenEditModal = (group, item) => {
    setModalState({
      isOpen: true,
      mode: 'edit',
      groupId: group.id,
      groupTitle: group.title,
      item,
    });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const handleSaveMasterData = (savedItem) => {
    setMasterData((prev) => {
      const updatedGroups = (prev[activeCategory] || []).map((group) => {
        if (group.id !== modalState.groupId) return group;

        if (modalState.mode === 'add') {
          return {
            ...group,
            items: [...group.items, savedItem],
          };
        }

        return {
          ...group,
          items: group.items.map((item) =>
            item.id === savedItem.id ? savedItem : item
          ),
        };
      });

      return {
        ...prev,
        [activeCategory]: updatedGroups,
      };
    });

    handleCloseModal();
  };

  return (
    <div className={styles.pageContainer}>
      {/* Filter Bar */}
      <MasterDataFilterBar
        categories={dynamicCategories}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        groupCount={currentGroups.length}
        totalValuesCount={totalValuesCount}
      />

      {/* Grid Kelompok Mini Table */}
      {filteredGroups.length > 0 ? (
        <div className={styles.groupsGrid}>
          {filteredGroups.map((group) => (
            <MasterDataGroupCard
              key={group.id}
              title={group.title}
              items={group.items}
              totalItemsCount={group.totalItemsCount}
              onAdd={() => handleOpenAddModal(group)}
              onEdit={(item) => handleOpenEditModal(group, item)}
              onDelete={(item) => console.log('Hapus item:', item)}
            />
          ))}
        </div>
      ) : (
        <div className={styles.emptyStateCard}>
          <p>Data untuk kategori ini sedang dalam pengembangan.</p>
        </div>
      )}

      {/* Container Informasi Terpusat Pilihan Dropdown */}
      <div className={styles.infoBanner}>
        <h4 className={styles.infoBannerTitle}>
          Data terpusat untuk pilihan dropdown
        </h4>
        <p className={styles.infoBannerDesc}>
          Perubahan pada kategori {activeCategoryLabel.toLowerCase()} digunakan
          pada formulir katalog terkait.
        </p>
        <p className={styles.infoBannerDesc}>
          Nonaktifkan data yang tidak lagi dipakai; data yang sudah digunakan
          tetap tersimpan pada katalog.
        </p>
      </div>

      {/* Modal Tambah & Edit Data Master */}
      <MasterDataFormModal
        isOpen={modalState.isOpen}
        mode={modalState.mode}
        categoryLabel={activeCategoryLabel}
        groupTitle={modalState.groupTitle}
        initialData={modalState.item}
        onClose={handleCloseModal}
        onSubmit={handleSaveMasterData}
      />
    </div>
  );
}