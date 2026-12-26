import { HOTEL_IMAGES } from '../config/hotel';
import { HotelImage } from './HotelImage';
import { Reveal } from './Reveal';

const HIGHLIGHTS = [
  {
    index: '01',
    title: 'Welcoming Hospitality',
    text: 'Warm, attentive service focused on making every guest feel genuinely cared for.',
  },
  {
    index: '02',
    title: 'Comfortable Stay',
    text: 'Thoughtfully calm spaces designed for rest after travel or a busy day in the city.',
  },
  {
    index: '03',
    title: 'Convenient Location',
    text: 'Easy to reach near AMU Gate, Aligarh, Uttar Pradesh.',
  },
];

export function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 lg:py-32 bg-[#F8F6F0]"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Copy */}
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#183D35] mb-4">
              About Us
            </p>
            <h2
              id="about-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#183D35] mb-6"
            >
              A Welcoming Stay in the Heart of Aligarh.
            </h2>
            <p className="text-base sm:text-[17px] leading-[1.75] text-[#242824]/85 max-w-[60ch] mb-10">
              Hotel Gulmarg welcomes guests looking for a comfortable and
              convenient stay in Aligarh. With a focus on hospitality and guest
              comfort, we aim to make every visit a pleasant experience.
            </p>

            {/* Three highlights separated cleanly with hairlines */}
            <div className="divide-y divide-[#E9E1D3] border-y border-[#E9E1D3]">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.index}
                  className="py-5 grid grid-cols-[2.25rem_1fr] gap-4 items-baseline"
                >
                  <span className="text-xs font-medium tracking-[0.12em] text-[#183D35]/70 tabular-nums">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#183D35] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#242824]/75">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Large Architectural Photograph */}
          <Reveal variant="image" delayMs={120} className="lg:col-span-6">
            <figure className="relative">
              <div className="rounded-xl overflow-hidden border border-[#E9E1D3]">
                <HotelImage
                  src={HOTEL_IMAGES.about.src}
                  alt={HOTEL_IMAGES.about.alt}
                  className="aspect-[4/3] group"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#242824]/60">
                {HOTEL_IMAGES.about.caption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
