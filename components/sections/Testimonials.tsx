'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { TestimonialItem, YogaTestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data: YogaTestimonialsData;
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <div className="bg-[var(--color-card)] rounded-3xl p-6 sm:p-7 shadow-[0_8px_28px_var(--color-shadow)] border border-[var(--color-border)]/60 flex flex-col justify-between h-full">
      <div>
        <div className="w-11 h-11 rounded-full bg-[#fceaea] flex items-center justify-center text-[var(--color-heading)]">
          <FaQuoteLeft size={18} />
        </div>

        <p className="mt-4 text-sm sm:text-[15px] text-[var(--color-text)] leading-relaxed">
          {item.quote}
        </p>
      </div>

      <div className="mt-6 pt-2 flex items-center gap-4">
        <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 bg-[#fceaea] border border-[var(--color-border)]">
          <Image
            src={item.avatar}
            alt={item.avatarAlt}
            width={240}
            height={240}
            unoptimized
            className="w-full h-full object-cover object-center"
          />
        </div>

        <span
          aria-hidden="true"
          className="h-12 w-[1px] bg-[var(--color-border)] shrink-0"
        />

        <div className="min-w-0">
          <h3 className="font-display-title text-lg sm:text-xl font-bold text-[var(--color-heading)] leading-tight truncate">
            {item.authorName}
          </h3>
          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--color-text-muted)] mt-0.5 truncate">
            {item.authorSubtitle}
          </p>
          <div className="flex items-center gap-1 mt-1.5 text-[var(--color-accent)]">
            {Array.from({ length: item.rating }).map((_, starIdx) => (
              <FaStar key={`${item.id}-star-${starIdx}`} size={13} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials({ data }: TestimonialsProps) {
  const isSlider = data.items.length > 3;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();

    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', () => {
      setScrollSnaps(emblaApi.scrollSnapList());
      onSelect();
    });

    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section
      id="testimonials"
      className="relative w-full bg-[var(--color-bg-soft)] overflow-hidden py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 lg:mb-10">
          <div className="flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-[1px] w-8 sm:w-12 bg-[var(--color-accent)] shrink-0"
            />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-[var(--color-heading)]">
              {data.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="h-[1px] w-8 sm:w-12 bg-[var(--color-accent)] shrink-0"
            />
          </div>

          <h2 className="font-display-title text-4xl sm:text-5xl lg:text-[52px] font-bold text-[var(--color-heading)] mt-3 leading-tight">
            {data.titlePrefix}{' '}
            <span className="italic font-semibold text-[var(--color-accent)]">
              {data.titleHighlight}
            </span>
          </h2>

          <p className="mt-3 text-base text-[var(--color-text)] max-w-lg mx-auto leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* Conditional Static Grid (<= 3) vs Embla Slider (> 3) */}
        {!isSlider ? (
          <div
            className={`grid grid-cols-1 gap-6 lg:gap-8 mx-auto ${
              data.items.length === 1
                ? 'max-w-md'
                : data.items.length === 2
                  ? 'sm:grid-cols-2 max-w-4xl'
                  : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {data.items.map((item, idx) => (
              <TestimonialCard key={`${item.id}-${idx}`} item={item} />
            ))}
          </div>
        ) : (
          <div>
            <div className="relative flex items-center gap-2 sm:gap-4">
              <button
                type="button"
                aria-label={data.prevLabel}
                onClick={scrollPrev}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#fceaea] text-[var(--color-heading)] hover:bg-[var(--color-accent)] hover:text-white transition-colors flex items-center justify-center shrink-0 shadow-sm"
              >
                <FiChevronLeft size={18} />
              </button>

              <div className="overflow-hidden flex-1 min-w-0 py-2" ref={emblaRef}>
                <div className="flex -ml-4 lg:-ml-6 items-stretch">
                  {data.items.map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      className="pl-4 lg:pl-6 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.3333%] min-w-0"
                    >
                      <TestimonialCard item={item} />
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                aria-label={data.nextLabel}
                onClick={scrollNext}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#fceaea] text-[var(--color-heading)] hover:bg-[var(--color-accent)] hover:text-white transition-colors flex items-center justify-center shrink-0 shadow-sm"
              >
                <FiChevronRight size={18} />
              </button>
            </div>

            {/* Pagination Dots */}
            {scrollSnaps.length > 1 && (
              <div className="mt-6 flex items-center justify-center gap-2.5">
                {scrollSnaps.map((_, snapIdx) => (
                  <button
                    key={`snap-${snapIdx}`}
                    type="button"
                    aria-label={`Slide ${snapIdx + 1}`}
                    onClick={() => emblaApi?.scrollTo(snapIdx)}
                    className={`rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                      selectedIndex === snapIdx
                        ? 'w-3 h-3 bg-[var(--color-primary)]'
                        : 'w-2.5 h-2.5 bg-[var(--color-accent)] opacity-40 hover:opacity-80'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
