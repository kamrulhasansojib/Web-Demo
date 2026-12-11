import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Benefits } from './components/Benefits';
import { Gallery } from './components/Gallery';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('enquiry-name');
      if (nameInput instanceof HTMLInputElement) {
        setTimeout(() => {
          nameInput.focus({ preventScroll: true });
        }, 400);
      }
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      scrollToContact();
    },
    [scrollToContact]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#202A35]">
      <Navbar onRequestEnquiry={scrollToContact} />
      <main className="flex-1">
        <Hero onGetInTouch={scrollToContact} />
        <Services onSelectService={handleSelectService} />
        <About />
        <Benefits />
        <Gallery />
        <Process />
        <Contact
          selectedService={selectedService}
          onClearSelectedService={() => setSelectedService('')}
        />
      </main>
      <Footer />
    </div>
  );
}
