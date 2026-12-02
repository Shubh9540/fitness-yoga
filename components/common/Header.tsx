'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi';
import { YogaHeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: YogaHeaderData;
}

export function Header({ data }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(
    data.navLinks[0]?.href ?? '/'
  );

  useEffect(() => {
    const sectionHrefs = [
      ...data.navLinks.filter((l) => l.href.includes('#')).map((l) => l.href),
      ...(data.ctaHref.includes('#') ? [data.ctaHref] : []),
    ];

    const updateActiveSection = () => {
      if (window.scrollY < 120) {
        setActiveHref(data.navLinks[0]?.href ?? '/');
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom && data.ctaHref.includes('#')) {
        setActiveHref(data.ctaHref);
        return;
      }

      const offset = 150;
      let currentHref = data.navLinks[0]?.href ?? '/';

      for (const href of sectionHrefs) {
        const id = href.split('#')[1];
        if (!id) continue;
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) {
          currentHref = href;
        }
      }

      setActiveHref(currentHref);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [data.ctaHref, data.navLinks]);

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--color-bg-main)] border-b border-[var(--color-border)] shadow-sm">
      <div className="max-w-[1280px] mx-auto px-3 lg:px-5 py-2.5 flex items-center justify-between gap-4 lg:gap-6">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          onClick={() => setActiveHref(data.navLinks[0]?.href ?? '/')}
          className="flex items-center shrink-0 lg:-ml-2"
        >
          <Image
            src={data.logo}
            alt={data.logoAlt}
            width={420}
            height={120}
            unoptimized
            priority
            className="h-14 sm:h-16 lg:h-[84px] w-auto object-contain"
          />
        </Link>

        {/* Right Group: Navigation Links + Contact Us Pill Button */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-7">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-5 xl:gap-6 text-[15px] font-medium text-[var(--color-heading)]"
          >
            {data.navLinks.map((link, idx) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={`${link.id}-${idx}`}
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  className={`whitespace-nowrap transition-colors py-1.5 border-b-2 ${
                    isActive
                      ? 'text-[var(--color-accent)] font-semibold border-[var(--color-accent)]'
                      : 'border-transparent hover:text-[var(--color-accent)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href={data.ctaHref}
            onClick={() => setActiveHref(data.ctaHref)}
            className={`inline-flex items-center gap-2.5 rounded-full px-6 py-2.5 text-[15px] font-medium text-white shadow-sm transition-all shrink-0 whitespace-nowrap ${
              activeHref === data.ctaHref
                ? 'bg-[var(--color-primary)] ring-2 ring-[var(--color-accent)] ring-offset-2'
                : 'bg-[var(--color-accent)] hover:opacity-90'
            }`}
          >
            <span>{data.ctaLabel}</span>
            <FiArrowRight size={16} className="shrink-0" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileOpen ? data.closeMenuLabel : data.mobileMenuLabel}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-[var(--color-heading)] hover:text-[var(--color-primary)] transition-colors"
        >
          {mobileOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 z-50 bg-[var(--color-bg-main)] border-t border-[var(--color-border)] shadow-lg px-4 py-5 space-y-4">
          <nav className="flex flex-col gap-3">
            {data.navLinks.map((link, idx) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={`${link.id}-${idx}`}
                  href={link.href}
                  onClick={() => {
                    setActiveHref(link.href);
                    setMobileOpen(false);
                  }}
                  className={`text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--color-accent)] font-semibold'
                      : 'text-[var(--color-heading)] hover:text-[var(--color-accent)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[var(--color-border)]">
            <Link
              href={data.ctaHref}
              onClick={() => {
                setActiveHref(data.ctaHref);
                setMobileOpen(false);
              }}
              className={`inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3 text-base font-medium text-white shadow-sm transition-all ${
                activeHref === data.ctaHref
                  ? 'bg-[var(--color-primary)] ring-2 ring-[var(--color-accent)] ring-offset-2'
                  : 'bg-[var(--color-accent)] hover:opacity-90'
              }`}
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight size={17} className="shrink-0" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
