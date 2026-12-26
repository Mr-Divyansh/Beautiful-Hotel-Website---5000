import { ArrowUpRight } from 'lucide-react';
import { ACCOMMODATION_ITEMS } from '../config/hotel';
import { HotelImage } from './HotelImage';
import { Reveal } from './Reveal';

interface AccommodationProps {
  onEnquireClick: (presetMessage: string) => void;
}

export function Accommodation({ onEnquireClick }: AccommodationProps) {
  return (
    <section
      id="accommodation"
      className="py-20 sm:py-28 lg:py-32 bg-[#FFFFFF] border-y border-[#E9E1D3]/80"
      aria-labelledby="accommodation-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-2xl mb-14 lg:mb-16">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {ACCOMMODATION_ITEMS.map((room, index) => (
            <Reveal
              key={room.id}
              delayMs={index * 100}
              className="lg:col-span-5 flex"
            >
              <article className="group flex flex-col w-full bg-[#F8F6F0] border border-[#E9E1D3] rounded-xl overflow-hidden transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(24,61,53,0.07)]">
                {room.image && (
                  <HotelImage
                    src={room.image.src}
                    alt={room.image.alt}
                    className="aspect-[4/3]"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#183D35]/70 mb-2">
                    {room.label}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#183D35] mb-3">
                    {room.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#242824]/80 mb-5">
                    {room.description}
                  </p>
                  <p className="text-xs text-[#242824]/55 mb-6 mt-auto pt-4 border-t border-[#E9E1D3]">
                    {room.note}
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={() => onEnquireClick(room.enquirySubject)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#183D35] text-[#F8F6F0] text-sm font-medium hover:bg-[#112D27] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                    >
                      Enquire Now
                      <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {/* Third Editorial Enquiry Column — zero fabricated categories */}
          <Reveal delayMs={200} className="lg:col-span-2 flex">
            <div className="flex flex-col justify-between w-full p-6 sm:p-8 lg:p-6 rounded-xl bg-[#183D35] text-[#F8F6F0]">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A8B5A0] mb-4">
                  Direct Assistance
                </p>
                <h3 className="font-serif text-2xl font-medium leading-snug text-white mb-4">
                  Confirm Room Details
                </h3>
                <p className="text-sm leading-relaxed text-[#F8F6F0]/80">
                  Room categories, rates, and availability are shared directly
                  by our team upon enquiry.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onEnquireClick(
                    'Hello, please share confirmed room categories, current availability, and tariff details for Hotel Gulmarg.'
                  )
                }
                className="mt-8 w-full py-2.5 px-4 rounded-md border border-[#E9E1D3]/60 text-sm font-medium text-[#F8F6F0] hover:bg-[#F8F6F0] hover:text-[#183D35] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                Ask Our Team
              </button>
            </div>
          </Reveal>
        </div>

        <p className="mt-6 text-xs text-[#242824]/60">
          Note: Photographs shown above are illustrative hospitality images and
          can be replaced with original Hotel Gulmarg room photography at any
          time.
        </p>
      </div>
    </section>
  );
}
