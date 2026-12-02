import { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import Badge from '@/components/ui/Badge/Badge';
import apiClient from '@/lib/apiClient';
import styles from './UserDocumentsCard.module.css';

const EXT = {
  'application/pdf': 'pdf',
  'image/png': 'png',
  'image/jpeg': 'jpg',
};

const linkButton = {
  background: 'none',
  border: 0,
  padding: 0,
  cursor: 'pointer',
  font: 'inherit',
};

export default function UserDocumentsCard({ documents = [] }) {
  const [previews, setPreviews] = useState({});
  const [openId, setOpenId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');
  const urlsRef = useRef([]);

  // Bersihkan object URL saat komponen dilepas
  useEffect(
    () => () => {
      urlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    },
    []
  );

  // Dokumen diperbarui (misalnya setelah upload): buang preview lama
  useEffect(() => {
    setPreviews({});
    setOpenId(null);
  }, [documents]);

  const fetchBlob = async (doc) => {
    const res = await apiClient.get(doc.fileUrl, { responseType: 'blob' });
    return res.data;
  };

  const handleToggle = async (doc) => {
    setError('');

    if (openId === doc.id) {
      setOpenId(null);
      return;
    }

    if (previews[doc.id]) {
      setOpenId(doc.id);
      return;
    }

    setBusyId(doc.id);
    try {
      const blob = await fetchBlob(doc);
      const url = URL.createObjectURL(blob);
      urlsRef.current.push(url);
      setPreviews((prev) => ({ ...prev, [doc.id]: { url, type: blob.type } }));
      setOpenId(doc.id);
    } catch {
      setError('Gagal membuka dokumen.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDownload = async (doc) => {
    setError('');
    setBusyId(doc.id);
    try {
      const blob = await fetchBlob(doc);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${doc.name}.${EXT[blob.type] || 'bin'}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setError('Gagal mengunduh dokumen.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Dokumen Saya</h3>

      <div className={styles.documentList}>
        {documents.length === 0 ? (
          <div className={styles.emptyState}>
            <ImageIcon size={28} color="var(--color-blue)" />
            <span>Belum ada dokumen yang diunggah.</span>
          </div>
        ) : (
          documents.map((doc) => {
            const isOpen = openId === doc.id;
            const preview = previews[doc.id];

            return (
              <div key={doc.id}>
                <div className={styles.docItem}>
                  <div className={styles.docLeft}>
                    <div className={styles.iconBox}>
                      <ImageIcon size={20} color="var(--color-blue)" />
                    </div>
                    <div className={styles.docInfo}>
                      <span className={styles.docName}>{doc.name}</span>
                      <span className={styles.docNumber}>
                        No: {doc.docNumber}
                      </span>
                      <span className={styles.fileStatus}>
                        {doc.fileAvailable
                          ? 'File tersedia'
                          : 'File tidak tersedia'}
                      </span>
                    </div>
                  </div>

                  <div className={styles.docRight}>
                    <Badge variant="success" className={styles.badgeSuccess}>
                      {doc.status}
                    </Badge>
                    {doc.fileUrl && (
                      <>
                        <button
                          type="button"
                          className={styles.downloadLink}
                          style={linkButton}
                          disabled={busyId === doc.id}
                          onClick={() => handleToggle(doc)}
                        >
                          {isOpen ? 'Tutup' : 'Lihat'}
                        </button>
                        <button
                          type="button"
                          className={styles.downloadLink}
                          style={linkButton}
                          disabled={busyId === doc.id}
                          onClick={() => handleDownload(doc)}
                        >
                          Download
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {isOpen && preview && (
                  <div style={{ marginTop: 8 }}>
                    {preview.type === 'application/pdf' ? (
                      <iframe
                        src={preview.url}
                        title={doc.name}
                        style={{ width: '100%', height: 480, border: 0 }}
                      />
                    ) : (
                      <img
                        src={preview.url}
                        alt={doc.name}
                        style={{
                          width: '100%',
                          maxHeight: 360,
                          objectFit: 'contain',
                          display: 'block',
                        }}
                      />
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {error && <p style={{ color: 'crimson', marginTop: 8 }}>{error}</p>}
    </div>
  );
}