import { useCallback, useState } from 'react';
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

export default function App() {
  const [presetMessage, setPresetMessage] = useState('');
  const [presetVersion, setPresetVersion] = useState(0);

  const handleEnquire = useCallback((message?: string) => {
    if (message) {
      setPresetMessage(message);
      setPresetVersion((prev) => prev + 1);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#242824]">
      <Navbar onEnquireClick={handleEnquire} />
      <main>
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
