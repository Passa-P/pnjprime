import ProdukCatalog from '@/features/produk/components/shared/ProdukCatalog/ProdukCatalog';
import purchaseProduk from '@/features/produk/data/purchaseProduk';

export default function ProdukPurchaseCatalog() {
  return <ProdukCatalog produk={purchaseProduk} />;
}
