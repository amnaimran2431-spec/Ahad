import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Packages } from './components/Packages';
import { Services } from './components/Services';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { TransformationGallery } from './components/TransformationGallery';
import { WhyChooseUs } from './components/WhyChooseUs';

export function App() {
  const [preselectedService, setPreselectedService] = useState<string>('');

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectServiceOrPackage = useCallback(
    (label: string) => {
      setPreselectedService(label);
      scrollToSection('booking');
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08090B] text-white">
        <Navbar onNavigate={scrollToSection} />

        <main>
          <Hero
            onBookClick={() => scrollToSection('booking')}
            onExploreClick={() => scrollToSection('services')}
          />

          <About />

          <Services onSelectService={handleSelectServiceOrPackage} />

          <TransformationGallery />

          <Packages onSelectPackage={handleSelectServiceOrPackage} />

          <WhyChooseUs />

          <TestimonialsAndFaq />

          <BookingSection preselectedService={preselectedService} />

          <ContactSection />
        </main>

        <Footer
          onNavigate={scrollToSection}
          onSelectService={handleSelectServiceOrPackage}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
