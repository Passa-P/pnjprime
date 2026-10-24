import ProdukCatalog from '@/features/produk/components/shared/ProdukCatalog/ProdukCatalog';
import bookingProduk from '@/features/produk/data/bookingProduk';

export default function ProdukBookingCatalog() {
  return <ProdukCatalog produk={bookingProduk} />;
}
