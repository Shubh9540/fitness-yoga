import Image from 'next/image';
import { PracticeItem, YogaPracticeData } from '@/types/templates.types';

interface PracticeProps {
  data: YogaPracticeData;
}

function renderPracticeIcon(icon: PracticeItem['icon']) {
  switch (icon) {
    case 'lotus':
      return (
        <svg viewBox="0 0 32 32" className="w-14 h-14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 6.5c-2.8 3.5-4.2 7.2-4.2 10.5 0 2.5 1.8 4.8 4.2 5.5 2.4-.7 4.2-3 4.2-5.5 0-3.3-1.4-7-4.2-10.5z" />
          <path d="M11.8 18.5C8.5 16.5 6.8 13.5 7 9.5c3.2 1 5.4 3.2 6.5 6" />
          <path d="M20.2 18.5c3.3-2 5-5 4.8-9-3.2 1-5.4 3.2-6.5 6" />
          <path d="M16 22.5c-5.5 0-10-2.5-11.5-6.5 3.5 0 6.5 1.2 8.5 3.2" />
          <path d="M16 22.5c5.5 0 10-2.5 11.5-6.5-3.5 0-6.5 1.2-8.5 3.2" />
        </svg>
      );
    case 'meditation':
      return (
        <svg viewBox="0 0 32 32" className="w-[60px] h-[60px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="16" cy="6.2" r="2.6" />
          <path d="M12.5 11.2c1-.8 2.2-1.2 3.5-1.2s2.5.4 3.5 1.2l2.2 6.5c.4 1.2-.2 2.3-1.4 2.6l-2.5.5" />
          <path d="M12.5 11.2l-2.2 6.5c-.4 1.2.2 2.3 1.4 2.6l2.5.5" />
          <path d="M13 13.5v6.5h6v-6.5" />
          <path d="M8.5 22.5c-1.5 0-2.2 1.2-1.2 2.2 1.8 1.5 5 2 8.7 2s6.9-.5 8.7-2c1-1 .3-2.2-1.2-2.2-2 0-4.2.8-7.5 1.8-3.3-1-5.5-1.8-7.5-1.8z" />
        </svg>
      );
    case 'sunrise':
      return (
        <svg viewBox="0 0 32 32" className="w-14 h-14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 20.5a6 6 0 0 1 12 0" />
          <path d="M16 7.5v3.5" />
          <path d="M8.5 11.5l2.5 2.5" />
          <path d="M23.5 11.5l-2.5 2.5" />
          <path d="M5.5 18.5h3" />
          <path d="M23.5 18.5h3" />
          <path d="M5 23.5c3.8-2.2 7.5-3 11-3s7.2.8 11 3" />
        </svg>
      );
    case 'leaves':
      return (
        <svg viewBox="0 0 32 32" className="w-14 h-14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 25.5c-3.5-4.5-4.5-9.5 0-17 4.5 7.5 3.5 12.5 0 17z" />
          <path d="M16 25.5c-5.8-1-9.2-5-9-11.5 5.2.8 8.2 4.2 9 11.5z" />
          <path d="M16 25.5c5.8-1 9.2-5 9-11.5-5.2.8-8.2 4.2-9 11.5z" />
          <path d="M16 25.5c1-3.2 2.2-5.5 4.2-7.5" />
        </svg>
      );
  }
}

export function Practice({ data }: PracticeProps) {
  return (
    <section
      id="practice"
      className="relative w-full bg-[var(--color-bg-main)] overflow-hidden py-8 lg:py-14"
    >
      {/* Bottom-right soft blush lotus petal illustration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-0 w-44 sm:w-56 lg:w-64 max-w-[30vw]"
      >
        <Image
          src={data.flowerImage}
          alt={data.flowerImageAlt}
          width={800}
          height={520}
          unoptimized
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8">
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

          <h2 className="font-display-title text-4xl sm:text-5xl lg:text-[58px] font-bold text-[var(--color-heading)] mt-3 leading-tight">
            {data.titlePrefix}{' '}
            <span className="italic font-semibold text-[var(--color-accent)]">
              {data.titleHighlight}
            </span>
          </h2>
        </div>

        {/* 4-Column Yoga Practices Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[var(--color-border)]">
          {data.items.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flex flex-col items-center text-center px-4 lg:px-5"
            >
              <div className="w-20 h-20 rounded-full bg-[#fceaea] flex items-center justify-center text-[var(--color-heading)] shrink-0">
                {renderPracticeIcon(item.icon)}
              </div>

              <h3 className="font-display-title text-[26px] sm:text-[30px] font-bold text-[var(--color-heading)] mt-4">
                {item.title}
              </h3>

              <p className="mt-2 text-[15px] text-[var(--color-text)] leading-snug max-w-[265px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

