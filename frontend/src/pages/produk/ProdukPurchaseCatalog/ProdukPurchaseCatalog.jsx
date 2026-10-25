import ProdukCatalog from '@/features/produk/components/shared/ProdukCatalog/ProdukCatalog';
import purchaseProduk from '@/features/produk/data/purchaseProduk';
import { PURCHASE_FILTERS } from '@/constants/filterOptions';

export default function ProdukPurchaseCatalog() {
  return (
    <ProdukCatalog produk={purchaseProduk} filterOptions={PURCHASE_FILTERS} />
  );
}
