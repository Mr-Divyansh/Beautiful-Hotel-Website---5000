import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotel';
import { Reveal } from './Reveal';

export function Location() {
  return (
    <section
      id="location"
      className="py-20 sm:py-28 lg:py-32 bg-[#F8F6F0]"
      aria-labelledby="location-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Location Information */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#183D35] mb-4">
                Location
              </p>
              <h2
                id="location-heading"
                className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#183D35] mb-5"
              >
                Find Us in Aligarh.
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.75] text-[#242824]/85 mb-8">
                Visit Hotel Gulmarg near AMU Gate, Aligarh, Uttar Pradesh.
              </p>

              <div className="divide-y divide-[#E9E1D3] border-y border-[#E9E1D3] mb-8">
                <div className="py-4 flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#183D35] shrink-0 mt-0.5 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#183D35]/70 font-medium mb-1">
                      Landmark
                    </p>
                    <p className="text-sm sm:text-[15px] text-[#242824]">
                      {HOTEL_CONFIG.landmark}
                    </p>
                  </div>
                </div>
                <div className="py-4 flex items-start gap-3.5">
                  <Navigation
                    className="w-5 h-5 text-[#183D35] shrink-0 mt-0.5 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#183D35]/70 font-medium mb-1">
                      Coordinates
                    </p>
                    <p className="text-sm sm:text-[15px] text-[#242824] tabular-nums">
                      {HOTEL_CONFIG.coordinates.label}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={HOTEL_CONFIG.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-md bg-[#183D35] text-[#F8F6F0] text-sm font-medium hover:bg-[#112D27] transition-colors duration-200 whitespace-nowrap"
              >
                Get Directions
                <ExternalLink className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </a>
              <a
                href={HOTEL_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 rounded-md border border-[#183D35]/35 text-[#183D35] text-sm font-medium hover:border-[#183D35] hover:bg-[#E9E1D3]/50 transition-colors duration-200 whitespace-nowrap"
              >
                Open Map Place
              </a>
            </div>
          </Reveal>

          {/* Embedded Map */}
          <Reveal delayMs={80} className="lg:col-span-7 flex">
            <div className="w-full min-h-[340px] sm:min-h-[420px] rounded-xl overflow-hidden border border-[#E9E1D3] bg-[#E9E1D3]/50 relative">
              <iframe
                title="Map showing Hotel Gulmarg near AMU Gate, Aligarh, Uttar Pradesh"
                src={HOTEL_CONFIG.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
