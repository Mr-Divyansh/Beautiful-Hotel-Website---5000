import { useCallback, useState } from 'react';
import { SmoothScrollProvider, useSmoothScroll } from './components/SmoothScrollProvider';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Accommodation } from './components/Accommodation';
import { Facilities } from './components/Facilities';
import { Gatherings } from './components/Gatherings';
import { Gallery } from './components/Gallery';
import { Location } from './components/Location';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function HotelPage() {
  const [presetMessage, setPresetMessage] = useState('');
  const [presetVersion, setPresetVersion] = useState(0);
  const { scrollToTarget } = useSmoothScroll();

  const handleEnquire = useCallback(
    (message?: string) => {
      if (message) {
        setPresetMessage(message);
        setPresetVersion((prev) => prev + 1);
      }
      scrollToTarget('contact');
    },
    [scrollToTarget]
  );

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#242824]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar onEnquireClick={handleEnquire} />
      <main id="main-content">
        <Hero />
        <About />
        <Accommodation onEnquireClick={handleEnquire} />
        <Facilities />
        <Gatherings onEnquireEvents={handleEnquire} />
        <Gallery />
        <Location />
        <Contact presetMessage={presetMessage} presetVersion={presetVersion} />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <HotelPage />
    </SmoothScrollProvider>
  );
}
