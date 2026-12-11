import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DemoNoticeBar } from './components/DemoNoticeBar';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { SERVICES } from './data/siteContent';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  const scrollToContact = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1E1D1B]">
      <DemoNoticeBar />
      <Navbar onRequestEstimateClick={() => scrollToContact()} />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection onSelectService={(title) => scrollToContact(title)} />
        <GallerySection />
        <AboutSection />
        <WhyChooseSection />
        <ContactSection preselectedService={selectedService} />
      </main>

      <Footer />
    </div>
  );
}
