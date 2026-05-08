import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/landing/HeroSection';
// import { StatsSection } from '../components/landing/StatsSection';
// import { AboutSection } from '../components/landing/AboutSection';
import { FeaturesSection } from '../components/landing/FeaturesSection';
import { BenefitsSection } from '../components/landing/BenefitsSection';
// import { PartnersSection } from '../components/landing/PartnersSection';
import { TestimonialsSection } from '../components/landing/TestimonialsSection';
import { CTAFooterSection } from '../components/landing/CTAFooterSection';
import { useData } from '../context/DataContext';

export function LandingPage() {
  const { concerts } = useData();

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900 font-sans overflow-x-hidden">
      {/* Unified Navbar - Floating pill style */}
      <Navbar />

      {/* Hero Section - Finguard style with floating vinyls & tickets */}
      <HeroSection concerts={concerts} />

      {/* Stats Section - 3 stat cards (500K+, 98%, 100+) */}
      {/* <StatsSection /> */}

      {/* About Section - Vinyl record with scroll-triggered rotation */}
      {/* <AboutSection /> */}

      {/* Features Section - 4 numbered features with ticket mockup */}
      <FeaturesSection />

      {/* Benefits Section - Vinyl stack with benefits list */}
      <BenefitsSection />

      {/* Partners Section - Bento grid with placeholder logos */}
      {/* <PartnersSection /> */}

      {/* Testimonials Section - Quote carousel */}
      <TestimonialsSection />

      {/* CTA Banner + Footer with 3D typography */}
      <CTAFooterSection />
    </div>
  );
}
