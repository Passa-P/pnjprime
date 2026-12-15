import { useState, useMemo, useEffect, useCallback } from 'react';
import { Trash2 } from 'lucide-react';

import ActionModal from '@/components/ui/ActionModal/ActionModal';
import useInView from '@/hooks/useInView';
import MasterDataFilterBar from '@/features/masterData/components/MasterDataFilterBar/MasterDataFilterBar';
import MasterDataGroupCard from '@/features/masterData/components/MasterDataGroupCard/MasterDataGroupCard';
import MasterDataGroupCardSkeleton from '@/features/masterData/components/MasterDataGroupCard/MasterDataGroupCardSkeleton';
import MasterDataFormModal from '@/features/masterData/components/MasterDataFormModal/MasterDataFormModal';
import Alert from '@/components/ui/Alert/Alert';
import {
  MASTER_DATA_CATEGORIES,
  MOCK_MASTER_DATA,
} from '@/features/masterData/data/masterDataMock';
import {
  getMasterDataApi,
  createMasterDataItemApi,
  updateMasterDataItemApi,
  toggleMasterDataStatusApi,
  deleteMasterDataItemApi,
} from '@/features/masterData/services/masterDataService';
import styles from './MasterDataPage.module.css';

export default function MasterDataPage() {
  const [masterData, setMasterData] = useState(MOCK_MASTER_DATA);
  const [activeCategory, setActiveCategory] = useState('umum');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [actionModal, setActionModal] = useState(null);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const { ref: sectionRef, isInView } = useInView();

  const alertDelay = 0.05;
  const filterDelay = 0.15;
  const groupDelay = 0.3;
  const infoDelay = 0.6;

  // Modal State
  const [modalState, setModalState] = useState({
    isOpen: false,
    mode: 'add', // 'add' | 'edit'
    groupId: null,
    groupTitle: '',
    item: null,
  });

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await getMasterDataApi();
      if (res?.data?.groups) {
        setMasterData(res.data.groups);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal memuat data master dari server.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (!successMsg) return;
    const timer = setTimeout(() => setSuccessMsg(''), 4000);
    return () => clearTimeout(timer);
  }, [successMsg]);

  const handleSelectCategory = (categoryKey) => {
    setActiveCategory(categoryKey);
    setSearchQuery('');
  };

  // Hitung ulang badgeCount kategori secara dinamis berdasarkan state
  const dynamicCategories = useMemo(
    () =>
      MASTER_DATA_CATEGORIES.map((cat) => {
        const groups = masterData[cat.key] || [];
        const total = groups.reduce(
          (acc, g) => acc + (g.items?.length || 0),
          0
        );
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
    return currentGroups.map((group) => {
      const items = group.items || [];
      return {
        ...group,
        totalItemsCount: items.length,
        items: query
          ? items.filter((item) => item.name.toLowerCase().includes(query))
          : items,
      };
    });
  }, [currentGroups, searchQuery]);

  const totalValuesCount = useMemo(
    () =>
      currentGroups.reduce((acc, group) => acc + (group.items?.length || 0), 0),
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

  const handleSaveMasterData = async (formData) => {
    setIsSubmitting(true);
    setError('');
    try {
      if (modalState.mode === 'add') {
        const payload = {
          category: activeCategory,
          group_id: modalState.groupId,
          name: formData.name,
          status: formData.status || 'active',
          ...(formData.persentase !== undefined ? { persentase: formData.persentase } : {}),
          ...(formData.nilai !== undefined
            ? { nilai: formData.nilai, jenis_nilai: formData.jenis_nilai }
            : {}),
        };
        const res = await createMasterDataItemApi(payload);
        setSuccessMsg(res.message || 'Data master berhasil ditambahkan.');
      } else {
        const itemId = modalState.item.raw_id || modalState.item.id;
        const payload = {
          name: formData.name,
          status: formData.status,
          ...(formData.persentase !== undefined ? { persentase: formData.persentase } : {}),
          ...(formData.nilai !== undefined
            ? { nilai: formData.nilai, jenis_nilai: formData.jenis_nilai }
            : {}),
        };
        const res = await updateMasterDataItemApi(itemId, payload);
        setSuccessMsg(res.message || 'Data master berhasil diperbarui.');
      }

      await fetchData();
      handleCloseModal();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menyimpan data master.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleStatus = async (item) => {
    setError('');
    try {
      const itemId = item.raw_id || item.id;
      const res = await toggleMasterDataStatusApi(itemId);
      setSuccessMsg(res.message || 'Status data berhasil diubah.');
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal mengubah status data master.'
      );
    }
  };

  const handleDeleteMasterData = (item) => {
    setError('');

    setActionModal({
      type: 'confirmation',
      variant: 'danger',
      icon: Trash2,
      title: 'Hapus Data?',
      message: `Apakah Anda yakin ingin menghapus "${item.name}" dari ${activeCategoryLabel}?`,
      confirmText: 'Hapus',
      action: async () => {
        setError('');

        try {
          const itemId = item.raw_id || item.id;

          await deleteMasterDataItemApi(itemId);
          await fetchData();

          setActionModal(null);
        } catch (err) {
          console.error(
            'Gagal menghapus data master:',
            err.response?.data || err.message,
          );

          setActionModal(null);
          setError(
            err.response?.data?.message || 'Gagal menghapus data master.',
          );
        }
      },
    });
  };

  const handleModalConfirm = async () => {
    if (actionModal?.type === 'feedback') {
      setActionModal(null);
      return;
    }

    if (!actionModal?.action) return;

    setIsActionLoading(true);

    try {
      await actionModal.action();
    } finally {
      setIsActionLoading(false);
    }
  };

  return (
    <div ref={sectionRef} className={styles.pageContainer}>
      {/* Alerts */}
      {(successMsg || error) && (
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: `${alertDelay}s` }}
        >
          {successMsg && <Alert type="success">{successMsg}</Alert>}
          {error && <Alert type="error">{error}</Alert>}
        </div>
      )}

      {/* Filter Bar */}
      <div
        className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: `${filterDelay}s` }}
      >
        <MasterDataFilterBar
          categories={dynamicCategories}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          groupCount={currentGroups.length}
          totalValuesCount={totalValuesCount}
        />
      </div>

      {/* Grid Kelompok Mini Table */}
      {isLoading ? (
        <div
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          } ${styles.groupsGrid}`}
          style={{ animationDelay: `${groupDelay}s` }}
        >
          <MasterDataGroupCardSkeleton rows={4} />
          <MasterDataGroupCardSkeleton rows={3} />
        </div>
      ) : filteredGroups.length > 0 ? (
        <div className={styles.groupsGrid}>
          {filteredGroups.map((group, index) => (
            <div
              key={group.id}
              className={`${styles.animationItem} ${
                isInView ? 'slide-down' : ''
              }`}
              style={{
                animationDelay: `${groupDelay + index * 0.15}s`,
              }}
            >
              <MasterDataGroupCard
                title={group.title}
                items={group.items}
                showPersentase={group.id === 'pajak'}
                totalItemsCount={group.totalItemsCount}
                onAdd={() => handleOpenAddModal(group)}
                onEdit={(item) => handleOpenEditModal(group, item)}
                onToggleStatus={handleToggleStatus}
                onDelete={handleDeleteMasterData}
              />
            </div>
          ))}
        </div>
      ) : (
        <div
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          } ${styles.emptyStateCard}`}
          style={{ animationDelay: `${groupDelay}s` }}
        >
          <p>Data untuk kategori ini sedang dalam pengembangan.</p>
        </div>
      )}

      {/* Container Informasi Terpusat Pilihan Dropdown */}
      <div
        className={`${styles.animationItem} ${
          isInView ? 'slide-down' : ''
        } ${styles.infoBanner}`}
        style={{ animationDelay: `${infoDelay}s` }}
      >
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
        isSubmitting={isSubmitting}
        showPersentase={modalState.groupId === 'pajak'}
        showNilai={modalState.groupId === 'biaya-tambahan'}  
        onClose={handleCloseModal}
        onSubmit={handleSaveMasterData}
      />

      <ActionModal
        open={!!actionModal}
        type={actionModal?.type}
        variant={actionModal?.variant}
        icon={actionModal?.icon}
        title={actionModal?.title}
        message={actionModal?.message}
        confirmText={actionModal?.confirmText}
        onConfirm={handleModalConfirm}
        onClose={() => {
          if (!isActionLoading) {
            setActionModal(null);
          }
        }}
        isLoading={isActionLoading}
      />
    </div>
  );
}
