import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/landing/HeroSection";
import { AboutSection } from "../components/landing/AboutSection";
import { ConcertsSection } from "../components/landing/ConcertsSection";
import { CTAFooterSection } from "../components/landing/CTAFooterSection";
import { useData } from "../context/DataContext";

export function LandingPage() {
  const { concerts } = useData();
  const visibleConcerts = concerts.filter(c => c.status !== "archived");
  const newConcerts = visibleConcerts.slice(0, 8);
  const featuredConcerts = visibleConcerts.slice(8, 12);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900 font-sans">
      {/* Unified Navbar - Floating pill style */}
      <Navbar />
      
      {/* Hero Section - Auto-rotating carousel with concerts from DB */}
      <HeroSection concerts={concerts} />
      
      {/* About Section - Vinyl record visual */}
      <AboutSection />
      
      {/* New Concerts Section - Album grid style */}
      <ConcertsSection concerts={newConcerts} title="new concerts" />
      
      {/* Featured Concerts Section */}
      {featuredConcerts.length > 0 && (
        <ConcertsSection concerts={featuredConcerts} title="featured" />
      )}
      
      {/* CTA Banner + Footer with Newsletter */}
      <CTAFooterSection />
    </div>
  );
}
