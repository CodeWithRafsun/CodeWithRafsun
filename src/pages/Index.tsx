import { useEffect, useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { PlatformSection } from '@/components/PlatformSection';
import { InitiativeSection } from '@/components/InitiativeSection';
import { EducationSection } from '@/components/EducationSection';
import { VisionSection } from '@/components/VisionSection';
import { SocialSection } from '@/components/SocialSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { HireModal } from '@/components/HireModal';

const Index = () => {
  const [hireOpen, setHireOpen] = useState(false);

  useEffect(() => {
    const open = () => setHireOpen(true);
    window.addEventListener('open-hire-modal', open);
    return () => window.removeEventListener('open-hire-modal', open);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <PlatformSection />
        <InitiativeSection />
        <EducationSection />
        <VisionSection />
        <SocialSection />
        <ContactSection />
      </main>
      <Footer />
      <HireModal open={hireOpen} onClose={() => setHireOpen(false)} />
    </div>
  );
};

export default Index;
