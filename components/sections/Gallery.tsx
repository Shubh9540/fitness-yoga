'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { YogaGalleryData } from '@/types/templates.types';

interface GalleryProps {
  data: YogaGalleryData;
}

export function Gallery({ data }: GalleryProps) {
  const [activeTab, setActiveTab] = useState<string>(data.allTabId);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeTab === data.allTabId) return data.items;
    return data.items.filter((item) => item.category === activeTab);
  }, [activeTab, data.allTabId, data.items]);

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null || filteredItems.length === 0) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length, lightboxIndex]);

  const handleNext = useCallback(() => {
    if (lightboxIndex === null || filteredItems.length === 0) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  }, [filteredItems.length, lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, lightboxIndex]);

  const currentItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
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

          {/* Filter Tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {data.tabs.map((tab, idx) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={`${tab.id}-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-5 py-2 text-sm font-medium border transition-colors ${
                    isActive
                      ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-sm'
                      : 'bg-[var(--color-primary-soft)] text-[var(--color-heading)] border-[var(--color-border)] hover:border-[var(--color-accent)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Gallery Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${
            activeTab === data.allTabId
              ? 'lg:grid-cols-4 lg:auto-rows-[210px]'
              : 'lg:grid-cols-3 lg:auto-rows-[250px]'
          }`}
        >
          {filteredItems.map((item, idx) => {
            const isTallFeature =
              activeTab === data.allTabId && idx === 0;
            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative w-full overflow-hidden rounded-2xl bg-[var(--color-bg-soft)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                  isTallFeature
                    ? 'h-[320px] sm:h-[360px] lg:h-full lg:row-span-2'
                    : 'h-[220px] lg:h-full'
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={1200}
                  height={900}
                  unoptimized
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {currentItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label={data.closeLabel}
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors z-10"
          >
            <FiX size={24} />
          </button>

          {filteredItems.length > 1 && (
            <button
              type="button"
              aria-label={data.prevLabel}
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors z-10"
            >
              <FiChevronLeft size={26} />
            </button>
          )}

          <div
            className="relative max-w-[90vw] max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentItem.image}
              alt={currentItem.imageAlt}
              width={1400}
              height={1000}
              unoptimized
              className="max-w-full max-h-[85vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
            />
          </div>

          {filteredItems.length > 1 && (
            <button
              type="button"
              aria-label={data.nextLabel}
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors z-10"
            >
              <FiChevronRight size={26} />
            </button>
          )}
        </div>
      )}
    </section>
  );
}

