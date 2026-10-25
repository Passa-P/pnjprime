import ProdukCatalog from '@/features/produk/components/shared/ProdukCatalog/ProdukCatalog';
import bookingProduk from '@/features/produk/data/bookingProduk';
import { JURUSAN_FILTERS } from '@/constants/filterOptions';

export default function ProdukBookingCatalog() {
  return (
    <ProdukCatalog produk={bookingProduk} filterOptions={JURUSAN_FILTERS} />
  );
}
