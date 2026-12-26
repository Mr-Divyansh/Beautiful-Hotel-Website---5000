import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  HOTEL_IMAGES,
  buildWhatsAppLink,
  isWhatsAppConfigured,
} from '../config/hotel';
import { HotelImage } from './HotelImage';
import { Reveal } from './Reveal';

interface GatheringsProps {
  onEnquireEvents: (presetMessage: string) => void;
}

const EVENT_MESSAGE =
  'Hello, I would like to enquire about event or gathering arrangements and availability at Hotel Gulmarg.';

export function Gatherings({ onEnquireEvents }: GatheringsProps) {
  const eventWaUrl = isWhatsAppConfigured()
    ? buildWhatsAppLink(EVENT_MESSAGE)
    : null;

  return (
    <section
      id="gatherings"
      className="py-20 sm:py-28 bg-[#E9E1D3]/75 border-y border-[#E9E1D3]"
      aria-labelledby="gatherings-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal variant="image" className="lg:col-span-7">
            <figure>
              <div className="rounded-xl overflow-hidden border border-[#183D35]/12 bg-[#FFFFFF]">
                <HotelImage
                  src={HOTEL_IMAGES.banquet.src}
                  alt={HOTEL_IMAGES.banquet.alt}
                  className="aspect-[16/10] group"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#242824]/60">
                {HOTEL_IMAGES.banquet.caption}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#183D35] mb-4">
              Experiences &amp; Gatherings
            </p>
            <h2
              id="gatherings-heading"
              className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#183D35] mb-5"
            >
              Make Your Special Moments Memorable.
            </h2>
            <p className="text-base sm:text-[17px] leading-[1.75] text-[#242824]/85 mb-8">
              Looking for a welcoming venue for a special gathering? Get in
              touch with Hotel Gulmarg to enquire about event arrangements and
              availability.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onEnquireEvents(EVENT_MESSAGE)}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-md bg-[#183D35] text-[#F8F6F0] text-sm font-medium hover:bg-[#112D27] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                Enquire About Events
                <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>

              {eventWaUrl && (
                <a
                  href={eventWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 rounded-md border border-[#183D35]/40 text-[#183D35] text-sm font-medium hover:border-[#183D35] hover:bg-[#F8F6F0]/60 transition-colors duration-200 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  WhatsApp
                </a>
              )}
            </div>
            <p className="mt-5 text-xs text-[#242824]/60 leading-relaxed">
              Venue capacity, services, and arrangements are confirmed directly
              by the hotel upon enquiry.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
