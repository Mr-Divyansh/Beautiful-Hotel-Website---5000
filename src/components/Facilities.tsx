import { BedDouble, Bell, MapPin, UtensilsCrossed } from 'lucide-react';
import { FACILITY_ITEMS, type FacilityItem } from '../config/hotel';
import { Reveal } from './Reveal';

const ICON_MAP: Record<FacilityItem['icon'], typeof BedDouble> = {
  bed: BedDouble,
  concierge: Bell,
  mapPin: MapPin,
  utensils: UtensilsCrossed,
};

export function Facilities() {
  return (
    <section
      id="facilities"
      className="py-20 sm:py-28 lg:py-32 bg-[#F8F6F0]"
      aria-labelledby="facilities-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#183D35] mb-4">
              Our Hospitality
            </p>
            <h2
              id="facilities-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#183D35]"
            >
              Everything You Need for a Comfortable Stay.
            </h2>
          </div>
          <p className="text-sm text-[#242824]/65 max-w-xs md:text-right leading-relaxed">
            Amenity entries remain editable until confirmed directly with Hotel
            Gulmarg.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {FACILITY_ITEMS.map((item, index) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.id} delayMs={index * 55} className="flex">
                <article className="w-full p-7 rounded-xl bg-[#FFFFFF] border border-[#E9E1D3] flex flex-col transition-all duration-300 hover:border-[#A8B5A0] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(24,61,53,0.06)]">
                  <div className="w-11 h-11 rounded-lg bg-[#E9E1D3]/65 text-[#183D35] flex items-center justify-center mb-6 shrink-0">
                    <Icon className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                  </div>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#183D35]/65 mb-2">
                    {item.statusNote}
                  </p>
                  <h3 className="font-serif text-[1.45rem] font-medium leading-snug text-[#183D35] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#242824]/75">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
