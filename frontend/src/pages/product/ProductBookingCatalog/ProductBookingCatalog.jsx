import ProductCatalog from '@/features/product/components/shared/ProductCatalog/ProductCatalog';
import bookingProducts from '@/features/product/data/bookingProducts';

export default function ProductBookingCatalog() {
  return (
    <ProductCatalog
      products={bookingProducts}
    />
  );
}
