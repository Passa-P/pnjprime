import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import apiClient from '@/lib/apiClient';
import { verifikasiPengajuanApi } from '@/features/order/services/orderService';
import styles from './LayananVerificationDetail.module.css';

const formatRupiah = (value) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`;

export default function LayananVerificationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    apiClient.get(`/pengajuan-layanan/${id}`)
      .then((res) => {
        setData(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Gagal memuat detail pengajuan');
        setLoading(false);
      });
  }, [id]);

  const handleVerifikasi = async (status) => {
    if (!window.confirm(`Yakin ingin mengubah status menjadi ${status}?`)) return;
    
    try {
      setIsSubmitting(true);
      await verifikasiPengajuanApi(id, { 
        status_pengajuan: status,
        catatan_verifikasi: status === 'Ditolak' ? 'Ditolak oleh Admin RTPU' : 'Disetujui oleh Admin RTPU'
      });
      alert(`Berhasil! Status berubah menjadi ${status}`);
      navigate('/pengajuan-layanan'); 
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal memverifikasi');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <p style={{ padding: '2rem', textAlign: 'center' }}>Memuat detail...</p>;
  if (error) return <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</p>;
  if (!data) return <p style={{ padding: '2rem', textAlign: 'center' }}>Data tidak ditemukan.</p>;

  return (
    <div className={styles.container}>
      <Button variant="outlineYellowDarkText" onClick={() => navigate(-1)} style={{ marginBottom: '1rem' }}>
        <ArrowLeft size={16} /> Kembali ke Daftar
      </Button>

      <Card variant="noBorder" className={styles.detailCard}>
        <h2>Detail Pengajuan: PRJ-{data.id_pengajuan}</h2>
        <hr style={{ margin: '1rem 0', border: '1px solid #eee' }} />
        
        <div style={{ marginBottom: '1rem' }}>
          <strong>Nama Pemesan:</strong> {data.user?.nama_user}
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <strong>Email:</strong> {data.user?.email}
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <strong>Total Tagihan:</strong> {formatRupiah(data.pembayaran?.jumlah_bayar)}
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <strong>Status Saat Ini:</strong> {data.status_pengajuan}
        </div>

        <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Produk yang Dibeli:</h3>
        <ul style={{ paddingLeft: '1.5rem', marginBottom: '2rem' }}>
          {data.detail_produks?.map((item, idx) => (
            <li key={idx}>
              {item.produk?.nama_produk} - {item.jumlah} barang
            </li>
          ))}
          {data.detail_produks?.length === 0 && <li>Tidak ada produk</li>}
        </ul>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <Button 
            variant="red" 
            onClick={() => handleVerifikasi('Ditolak')}
            disabled={isSubmitting || data.status_pengajuan === 'Ditolak' || data.status_pengajuan === 'Disetujui'}
          >
            Tolak Pesanan <XCircle size={16} />
          </Button>
          <Button 
            variant="green" 
            onClick={() => handleVerifikasi('Disetujui')}
            disabled={isSubmitting || data.status_pengajuan === 'Ditolak' || data.status_pengajuan === 'Disetujui'}
          >
            Setujui Pesanan <CheckCircle2 size={16} />
          </Button>
        </div>
      </Card>
    </div>
  );
}