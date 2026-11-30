'use client';

import { useCallback } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { ClassCardItem, YogaClassesData } from '@/types/templates.types';

interface ClassesProps {
  data: YogaClassesData;
}

function ClassCard({ item }: { item: ClassCardItem }) {
  return (
    <div className="bg-[#fdf1f2] rounded-t-[999px] rounded-b-3xl overflow-hidden flex flex-col shadow-sm">
      <div className="relative w-full aspect-[4/4.3] overflow-hidden rounded-t-[999px] bg-[var(--color-bg-soft)]">
        <Image
          src={item.image}
          alt={item.imageAlt}
          width={1000}
          height={1080}
          unoptimized
          className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
        />
      </div>

      <div className="py-6 px-4 text-center flex flex-col items-center">
        <h3 className="font-display-title text-2xl sm:text-[26px] font-bold text-[var(--color-heading)] leading-snug">
          {item.title}
        </h3>
        <span
          aria-hidden="true"
          className="mt-3 block h-[1.5px] w-10 bg-[var(--color-accent)]"
        />
      </div>
    </div>
  );
}

export function Classes({ data }: ClassesProps) {
  const isSlider = data.items.length > 3;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section
      id="classes"
      className="relative w-full bg-[var(--color-bg-main)] overflow-hidden py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 lg:mb-10">
          <div className="flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-[1px] w-8 sm:w-12 bg-[var(--color-accent)] shrink-0"
            />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[var(--color-heading)]">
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
        </div>

        {/* Conditional Static Grid vs Embla Slider */}
        {!isSlider ? (
          <div
            className={`grid grid-cols-1 gap-6 lg:gap-8 mx-auto ${
              data.items.length === 1
                ? 'max-w-sm'
                : data.items.length === 2
                  ? 'sm:grid-cols-2 max-w-3xl'
                  : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {data.items.map((item, idx) => (
              <ClassCard key={`${item.id}-${idx}`} item={item} />
            ))}
          </div>
        ) : (
          <div className="relative flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              aria-label={data.prevLabel}
              onClick={scrollPrev}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#fceaea] text-[var(--color-heading)] hover:bg-[var(--color-accent)] hover:text-white transition-colors flex items-center justify-center shrink-0 shadow-sm"
            >
              <FiChevronLeft size={18} />
            </button>

            <div className="overflow-hidden flex-1 min-w-0" ref={emblaRef}>
              <div className="flex -ml-4 lg:-ml-6">
                {data.items.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="pl-4 lg:pl-6 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.3333%] min-w-0"
                  >
                    <ClassCard item={item} />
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
        )}
      </div>
    </section>
  );
}

