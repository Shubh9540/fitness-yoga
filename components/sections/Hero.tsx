import Image from 'next/image';
import { YogaHeroData } from '@/types/templates.types';

interface HeroProps {
  data: YogaHeroData;
}

export function Hero({ data }: HeroProps) {
  return (
    <section
      id="hero"
      className="hero-surface relative w-full overflow-hidden"
    >
      {/* Bottom-left botanical lotus flower image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-10 w-40 sm:w-56 lg:w-72 max-w-[35vw]"
      >
        <Image
          src={data.flowerImage}
          alt={data.flowerImageAlt}
          width={1000}
          height={860}
          unoptimized
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Desktop: Right-bleed photo touching the right edge of the viewport */}
      <div className="hidden lg:block absolute top-6 bottom-6 right-0 w-[53%] z-10 pointer-events-none">
        <div className="relative w-full h-full overflow-hidden bg-[var(--color-bg-soft)]">
          <Image
            src={data.image}
            alt={data.imageAlt}
            width={1400}
            height={800}
            unoptimized
            priority
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>

      <div className="relative z-20 max-w-[1280px] mx-auto px-4 lg:px-8 pt-4 pb-10 lg:pt-10 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0">
          {/* Left Content Column */}
          <div className="lg:col-span-6 relative z-20 min-w-0 text-center lg:text-left flex flex-col items-center lg:items-start py-2 lg:py-8">
            <div className="flex items-center justify-center lg:justify-start gap-3 w-full max-w-md">
              <span
                aria-hidden="true"
                className="h-[1px] flex-1 max-w-[56px] bg-[var(--color-accent)] shrink-0"
              />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-[var(--color-heading)] whitespace-nowrap">
                {data.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] flex-1 max-w-[56px] bg-[var(--color-accent)] shrink-0"
              />
            </div>

            <h1 className="font-display-title text-5xl sm:text-7xl lg:text-[98px] xl:text-[108px] font-semibold tracking-tight leading-[0.95] text-[var(--color-heading)] mt-3">
              <span className="block">
                {data.titleLine1Prefix}{' '}
                <span className="italic font-normal text-[var(--color-accent)]">
                  {data.titleLine1Highlight}
                </span>
              </span>
              <span className="block mt-1 lg:whitespace-nowrap">
                {data.titleLine2}
              </span>
            </h1>

            <div className="mt-5 flex flex-col items-center max-w-[340px] w-full lg:ml-24">
              <p className="text-base sm:text-[17px] text-[var(--color-text)] text-center leading-snug">
                {data.description}
              </p>

              <span
                aria-hidden="true"
                className="mt-4 block h-[2px] w-16 bg-[var(--color-accent)]"
              />
            </div>
          </div>

          {/* Mobile/Tablet Photo Column */}
          <div className="lg:hidden relative z-10 min-w-0">
            <div className="relative w-full overflow-hidden bg-[var(--color-bg-soft)]">
              <Image
                src={data.image}
                alt={data.imageAlt}
                width={1400}
                height={800}
                unoptimized
                priority
                className="w-full h-[260px] sm:h-[360px] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
