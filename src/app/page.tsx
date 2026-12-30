import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { PortfolioSection } from '@/components/PortfolioSection';
import { ImpactSection } from '@/components/ImpactSection';
import { AdvantageSection } from '@/components/AdvantageSection';
import { ProjectsShowcase } from '@/components/ProjectsShowcase';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PortfolioSection />
        <ImpactSection />
        <AdvantageSection />
        <ProjectsShowcase />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
