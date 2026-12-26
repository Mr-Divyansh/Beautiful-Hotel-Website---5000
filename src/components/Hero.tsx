import { ArrowDown } from 'lucide-react';
import { HOTEL_IMAGES } from '../config/hotel';
import { HotelImage } from './HotelImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#183D35]"
      aria-label="Welcome to Hotel Gulmarg"
    >
      {/* Full-bleed background photography */}
      <div className="absolute inset-0">
        <HotelImage
          src={HOTEL_IMAGES.hero.src}
          alt={HOTEL_IMAGES.hero.alt}
          loading="eager"
          className="w-full h-full"
          imgClassName="scale-[1.01]"
        />
        {/* Measured scrim for crisp WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#112D27]/70 via-[#112D27]/50 to-[#112D27]/80"
        />
      </div>

      {/* Centered Editorial Hero Copy */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center pt-20 pb-24">
        <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.22em] uppercase text-[#E9E1D3] mb-6">
          Welcome to Hotel Gulmarg
        </p>

        <h1 className="font-serif text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#FFFFFF] mb-6">
          Your Comfort, Our Priority.
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-[#F8F6F0]/90 mb-10">
          Experience a warm welcome, comfortable accommodation, and convenient
          hospitality at Hotel Gulmarg, Aligarh.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#about"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-md bg-[#F8F6F0] text-[#183D35] text-sm font-medium tracking-wide hover:bg-[#E9E1D3] transition-colors duration-200 whitespace-nowrap"
          >
            Explore Our Hotel
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-md border border-[#F8F6F0]/75 text-[#FFFFFF] text-sm font-medium tracking-wide hover:bg-[#F8F6F0]/12 transition-colors duration-200 whitespace-nowrap"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Animated scroll-down indicator */}
      <a
        href="#about"
        aria-label="Scroll to About Hotel Gulmarg"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#E9E1D3]/90 hover:text-white transition-colors"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase font-medium">
          Scroll
        </span>
        <span className="animate-scroll-cue inline-flex">
          <ArrowDown className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}
