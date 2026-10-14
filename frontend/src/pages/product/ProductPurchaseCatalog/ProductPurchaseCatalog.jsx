import ProductCatalog from '@/features/product/components/shared/ProductCatalog/ProductCatalog';
import purchaseProducts from '@/features/product/data/purchaseProducts';

export default function ProductPurchaseCatalog() {
  return <ProductCatalog products={purchaseProducts} />;
}
