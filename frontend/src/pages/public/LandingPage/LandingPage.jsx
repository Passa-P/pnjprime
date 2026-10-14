import HeroBanner from '@/features/LandingPage/components/HeroBanner/HeroBanner';
import OfferingsShortcut from '@/features/landingPage/components/OfferingsShortcut/OfferingsShortcut';
import PopularCatalog from '@/features/landingPage/components/PopularCatalog/PopularCatalog';
import ProductCatalog from '@/features/LandingPage/components/ProductCatalog/ProductCatalog';
import RoomCatalog from '@/features/LandingPage/components/RoomCatalog/RoomCatalog';
import ServiceCatalog from '@/features/landingPage/components/ServiceCatalog/ServiceCatalog';

export default function LandingPage() {
  return (
    <div>
      <HeroBanner />
      <OfferingsShortcut />
      <PopularCatalog />
      <RoomCatalog />
      <ProductCatalog />
      <ServiceCatalog />
    </div>
  );
}
