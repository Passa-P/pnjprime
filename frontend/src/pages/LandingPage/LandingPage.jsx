import HeroBanner from '@/features/LandingPage/components/HeroBanner/HeroBanner';
import ServiceShortcut from '@/features/LandingPage/components/ServiceShortcut/ServiceShortcut';
import ProductCatalog from '@/features/LandingPage/components/ProductCatalog/ProductCatalog';
import RoomCatalog from '@/features/LandingPage/components/RoomCatalog/RoomCatalog';

export default function LandingPage() {
  return (
    <div>
      <HeroBanner />
      <ServiceShortcut />
      <ProductCatalog />
      <RoomCatalog />
    </div>
  );
}
