import { WhyChooseUsItem, YogaWhyChooseUsData } from '@/types/templates.types';

interface WhyChooseUsProps {
  data: YogaWhyChooseUsData;
}

function renderWhyIcon(icon: WhyChooseUsItem['icon']) {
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
    case 'leaf':
      return (
        <svg viewBox="0 0 32 32" className="w-14 h-14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 23C9 14 14.5 8 24 7c-1 9.5-7 15-15 16z" />
          <path d="M7 25L20 12" />
        </svg>
      );
    case 'users':
      return (
        <svg viewBox="0 0 32 32" className="w-14 h-14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="16" cy="11" r="3.4" />
          <path d="M9.5 24c0-3.6 2.9-6.2 6.5-6.2s6.5 2.6 6.5 6.2H9.5z" />
          <circle cx="8.5" cy="13" r="2.4" />
          <path d="M4.2 22.5c0-2.6 1.8-4.5 4.3-4.8" />
          <circle cx="23.5" cy="13" r="2.4" />
          <path d="M27.8 22.5c0-2.6-1.8-4.5-4.3-4.8" />
        </svg>
      );
    case 'calendar':
      return (
        <svg viewBox="0 0 32 32" className="w-14 h-14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6.5" y="8" width="19" height="17" rx="2.5" />
          <path d="M6.5 13.5h19" />
          <path d="M11.5 5.5v4" />
          <path d="M20.5 5.5v4" />
        </svg>
      );
  }
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section
      id="why-us"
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

          <h2 className="font-display-title text-4xl sm:text-5xl lg:text-[54px] font-bold text-[var(--color-heading)] mt-3 leading-tight">
            {data.titlePrefix}{' '}
            <span className="italic font-semibold text-[var(--color-accent)]">
              {data.titleHighlight}
            </span>
          </h2>

          <p className="mt-3 text-base text-[var(--color-text)] max-w-lg mx-auto leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* 4-Column Grid with Vertical Dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[var(--color-border)]">
          {data.items.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flex flex-col items-center text-center px-4 lg:px-6"
            >
              <div className="w-20 h-20 rounded-full bg-[#fceaea] flex items-center justify-center text-[var(--color-heading)] shrink-0">
                {renderWhyIcon(item.icon)}
              </div>

              <h3 className="font-display-title text-[26px] sm:text-[28px] font-bold text-[var(--color-heading)] mt-4 leading-tight max-w-[145px]">
                {item.title}
              </h3>

              <span
                aria-hidden="true"
                className="my-3 block h-[1.5px] w-8 bg-[var(--color-accent)]"
              />

              <p className="text-[15px] text-[var(--color-text)] leading-snug max-w-[235px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
