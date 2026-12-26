import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  ACCOMMODATION_ITEMS,
  buildWhatsAppLink,
  isWhatsAppConfigured,
} from '../config/hotel';
import { HotelImage } from './HotelImage';
import { Reveal } from './Reveal';

interface AccommodationProps {
  onEnquireClick: (presetMessage: string) => void;
}

export function Accommodation({ onEnquireClick }: AccommodationProps) {
  const hasWhatsApp = isWhatsAppConfigured();

  return (
    <section
      id="accommodation"
      className="py-20 sm:py-28 lg:py-32 bg-[#FFFFFF] border-y border-[#E9E1D3]/80"
      aria-labelledby="accommodation-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#183D35] mb-4">
            Your Stay
          </p>
          <h2
            id="accommodation-heading"
            className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#183D35] mb-4"
          >
            Comfortable Spaces to Feel at Home.
          </h2>
          <p className="text-base sm:text-[17px] leading-[1.7] text-[#242824]/80">
            Discover a welcoming place to relax and enjoy your stay in Aligarh.
          </p>
        </Reveal>

        {/* Balanced 3-column layout across desktop & tablet */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {ACCOMMODATION_ITEMS.map((room, index) => {
            const roomWaUrl = hasWhatsApp
              ? buildWhatsAppLink(room.enquirySubject)
              : null;

            return (
              <Reveal key={room.id} delayMs={index * 70} className="flex">
                <article className="group flex flex-col w-full bg-[#F8F6F0] border border-[#E9E1D3] rounded-xl overflow-hidden transition-all duration-300 hover:border-[#A8B5A0] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(24,61,53,0.07)]">
                  {room.image && (
                    <HotelImage
                      src={room.image.src}
                      alt={room.image.alt}
                      className="aspect-[4/3]"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  )}
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#183D35]/70 mb-2">
                      {room.label}
                    </p>
                    <h3 className="font-serif text-[1.55rem] font-medium leading-snug text-[#183D35] mb-3">
                      {room.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#242824]/80 mb-5">
                      {room.description}
                    </p>
                    <p className="text-xs text-[#242824]/55 mb-6 mt-auto pt-4 border-t border-[#E9E1D3]">
                      {room.note}
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onEnquireClick(room.enquirySubject)}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#183D35] text-[#F8F6F0] text-sm font-medium hover:bg-[#112D27] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                      >
                        Enquire Now
                        <ArrowUpRight
                          className="w-4 h-4 stroke-[1.75]"
                          aria-hidden="true"
                        />
                      </button>

                      {roomWaUrl && (
                        <a
                          href={roomWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-md border border-[#183D35]/30 text-[#183D35] text-sm font-medium hover:border-[#183D35] hover:bg-[#E9E1D3]/50 transition-colors duration-200 whitespace-nowrap"
                        >
                          <MessageCircle
                            className="w-4 h-4 stroke-[1.75]"
                            aria-hidden="true"
                          />
                          WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* Balanced third enquiry card — zero invented categories */}
          <Reveal
            delayMs={140}
            className="flex md:col-span-2 lg:col-span-1"
          >
            <div className="flex flex-col justify-between w-full p-7 sm:p-8 rounded-xl bg-[#183D35] text-[#F8F6F0]">
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#A8B5A0] mb-4">
                  Direct Assistance
                </p>
                <h3 className="font-serif text-[1.75rem] font-medium leading-snug text-white mb-4">
                  Confirm Room Details Directly
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#F8F6F0]/82">
                  To keep all details accurate, confirmed room categories,
                  tariffs, and current availability are shared directly by our
                  team upon enquiry.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#F8F6F0]/15 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onEnquireClick(
                      'Hello, please share confirmed room categories, current availability, and tariff details for Hotel Gulmarg.'
                    )
                  }
                  className="w-full min-h-[44px] py-2.5 px-5 rounded-md bg-[#F8F6F0] text-[#183D35] text-sm font-medium hover:bg-[#E9E1D3] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  Ask Our Team
                </button>
                <p className="text-xs text-[#E9E1D3]/70 text-center">
                  No online prepayment required.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-7 text-xs text-[#242824]/60 leading-relaxed">
          Note: Photographs shown above are illustrative hospitality images and
          will be replaced once original Hotel Gulmarg room photographs are
          supplied.
        </p>
      </div>
    </section>
  );
}
