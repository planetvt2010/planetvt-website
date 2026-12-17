/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TurnkeySuitesSection } from './components/TurnkeySuitesSection';
import { EquipmentAndServicesSection } from './components/EquipmentAndServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LightboxModal } from './components/LightboxModal';

interface LightboxState {
  src: string | null;
  alt: string;
  caption: string;
}

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState('');
  const [lightbox, setLightbox] = useState<LightboxState>({
    src: null,
    alt: '',
    caption: '',
  });

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectInterest = (topic: string) => {
    setSelectedTopic(topic);
    scrollToContact();
  };

  const handleInspectImage = (src: string, alt: string, caption: string) => {
    setLightbox({ src, alt, caption });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onRequestQuote={scrollToContact} />

      <main className="flex-1">
        <HeroSection
          onRequestQuote={scrollToContact}
          onInspectImage={handleInspectImage}
        />

        <TurnkeySuitesSection onSelectInterest={handleSelectInterest} />

        <EquipmentAndServicesSection
          onSelectInterest={handleSelectInterest}
          onInspectImage={handleInspectImage}
        />

        <ContactSection
          selectedTopic={selectedTopic}
          onInspectImage={handleInspectImage}
        />
      </main>

      <Footer />

      <FloatingWhatsApp />

      <LightboxModal
        imageSrc={lightbox.src}
        imageAlt={lightbox.alt}
        caption={lightbox.caption}
        onClose={() => setLightbox({ src: null, alt: '', caption: '' })}
      />
    </div>
  );
}
