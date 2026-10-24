import HeroBanner from '@/features/LandingPage/components/HeroBanner/HeroBanner';
import LayananShortcut from '@/features/landingPage/components/LayananShortcut/LayananShortcut';
import PopularCatalog from '@/features/landingPage/components/PopularCatalog/PopularCatalog';
import ProdukCatalog from '@/features/landingPage/components/ProdukCatalog/ProdukCatalog';
import RuanganCatalog from '@/features/landingPage/components/RuanganCatalog/RuanganCatalog';
import JasaCatalog from '@/features/landingPage/components/JasaCatalog/JasaCatalog';

export default function LandingPage() {
  return (
    <div>
      <HeroBanner />
      <LayananShortcut />
      <PopularCatalog />
      <RuanganCatalog />
      <ProdukCatalog />
      <JasaCatalog />
    </div>
  );
}
