'use client';

import { useState } from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { YogaFaqData } from '@/types/templates.types';

interface FaqProps {
  data: YogaFaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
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

          <h2 className="font-display-title text-4xl sm:text-5xl lg:text-[52px] font-bold text-[var(--color-heading)] mt-3 leading-[1.12]">
            <span className="block">{data.titlePrefix}</span>
            <span className="block italic font-semibold text-[var(--color-accent)]">
              {data.titleHighlight}
            </span>
          </h2>
        </div>

        {/* Full-Width Single-Column Accordion */}
        <div className="max-w-4xl mx-auto space-y-4">
          {data.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={`${item.id}-${idx}`}
                className={`rounded-2xl transition-all duration-200 ${
                  isOpen
                    ? 'bg-[var(--color-primary)] text-white shadow-md'
                    : 'bg-[#fdf4f5] hover:bg-[#fae9ec] text-[var(--color-heading)] border border-[var(--color-border)]/60'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 sm:px-8 sm:py-5 text-left"
                >
                  <span
                    className={`font-display-title text-lg sm:text-[22px] font-bold leading-snug ${
                      isOpen ? 'text-white' : 'text-[var(--color-heading)]'
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-white text-[var(--color-primary)]'
                        : 'bg-[#fadadd] text-[var(--color-heading)]'
                    }`}
                  >
                    {isOpen ? <FiMinus size={18} /> : <FiPlus size={18} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 sm:px-8 sm:pb-6 -mt-1">
                    <p className="text-sm sm:text-[15px] text-white/90 leading-relaxed max-w-3xl">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
