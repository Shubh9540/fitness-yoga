import { YogaAboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: YogaAboutUsData;
}

export function AboutUs({ data }: AboutUsProps) {
  return (
    <section
      id="about"
      className="relative w-full bg-[var(--color-bg-main)] overflow-hidden py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          {/* Top Lotus Emblem with Horizontal Accent Lines */}
          <div className="flex items-center justify-center gap-5 w-full max-w-md">
            <span
              aria-hidden="true"
              className="h-[1.5px] flex-1 bg-[var(--color-accent)]"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 80 48"
              className="w-24 h-14 shrink-0"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Outer 2 wide coral petals */}
              <path
                d="M40 42C24 44 12 37 7 23c10-2 19 2 25 11"
                stroke="var(--color-accent)"
                strokeWidth="1.9"
              />
              <path
                d="M40 42c16 2 28-5 33-19-10-2-19 2-25 11"
                stroke="var(--color-accent)"
                strokeWidth="1.9"
              />
              {/* Inner 3 wide deep burgundy petals */}
              <path
                d="M40 42C27 38 19 27 19 13c10 2 17 11 21 29z"
                stroke="var(--color-heading)"
                strokeWidth="1.9"
              />
              <path
                d="M40 42c13-4 21-15 21-29-10 2-17 11-21 29z"
                stroke="var(--color-heading)"
                strokeWidth="1.9"
              />
              <path
                d="M40 5c-6.5 8-9 17-9 25 0 5.5 3.5 9.5 9 12 5.5-2.5 9-6.5 9-12 0-8-2.5-17-9-25z"
                stroke="var(--color-heading)"
                strokeWidth="1.9"
              />
            </svg>
            <span
              aria-hidden="true"
              className="h-[1.5px] flex-1 bg-[var(--color-accent)]"
            />
          </div>

          <span className="mt-3 text-lg sm:text-xl lg:text-2xl font-semibold tracking-[0.40em] uppercase text-[var(--color-heading)]">
            {data.eyebrow}
          </span>

          {/* Centered Editorial Statement */}
          <h2
            style={{ lineHeight: 1.9 }}
            className="mt-7 text-xl sm:text-2xl lg:text-[28px] font-normal text-[var(--color-heading)] tracking-[0.02em] w-full"
          >
            {data.brandPrefix ? (
              <>
                <span className="font-display-title font-semibold tracking-wider uppercase text-3xl sm:text-4xl lg:text-[42px]">
                  {data.brandPrefix}
                </span>{' '}
              </>
            ) : null}
            <span>{data.leadText}</span>{' '}
            <span className="font-display-title italic font-semibold text-[var(--color-accent)] text-2xl sm:text-[28px] lg:text-[34px]">
              {data.highlightText}
            </span>{' '}
            <span>{data.continuationText}</span>
          </h2>

          {/* Bottom Coral Accent Line */}
          <span
            aria-hidden="true"
            className="mt-7 block h-[2px] w-24 bg-[var(--color-accent)]"
          />
        </div>
      </div>
    </section>
  );
}
