import HeroSection from '@/features/landingPage/components/HeroSection/HeroSection';
import PopularCatalog from '@/features/landingPage/components/PopularCatalog/PopularCatalog';
import ProdukCatalog from '@/features/landingPage/components/ProdukCatalog/ProdukCatalog';
import RuanganCatalog from '@/features/landingPage/components/RuanganCatalog/RuanganCatalog';
import JasaCatalog from '@/features/landingPage/components/JasaCatalog/JasaCatalog';

export default function LandingPage() {
  return (
    <div>
      <HeroSection />
      <PopularCatalog />
      <RuanganCatalog />
      <ProdukCatalog />
      <JasaCatalog />
    </div>
  );
}
