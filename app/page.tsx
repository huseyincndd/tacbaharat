import Hero from '@/components/Hero';
import Features from '@/components/Features';
import ProductSection from '@/components/ProductSection';
import AboutSection from '@/components/AboutSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-cream font-sans">
      <main>
        <Hero />
        <Features />
        <ProductSection />
        <AboutSection />
      </main>
    </div>
  );
}
