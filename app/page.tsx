import VerifyCard from '@/components/VerifyCard';
import Banners from '@/components/Banners';
import ProductGrid from '@/components/ProductGrid';
import Gallery from '@/components/Gallery';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main>
      <header className="hero">
        <div className="hero-image" role="img" aria-label="Fitness athletes and sports nutrition products in a bright colourful gym-inspired scene" />
        <div className="hero-content">
          <div className="hero-copy"><span className="hero-chip"><span /> ORIGINAL. AUTHENTIC. VERIFIED.</span><h1>YOUR FITNESS.<br /><span className="gradient-text">YOUR TRUST.</span></h1><p>Make sure every scoop starts with the real thing.</p></div>
          <VerifyCard />
        </div>
        <div className="hero-bottom-glow" />
      </header>
      <Banners />
      <ProductGrid />
      <Gallery />
      <Footer />
    </main>
  );
}
