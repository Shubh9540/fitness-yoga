import Image from 'next/image';
import Link from 'next/link';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from 'react-icons/fa';
import { FiChevronRight, FiMail, FiMapPin, FiPhoneCall } from 'react-icons/fi';
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

function SocialIcon({ platform }: { platform: SocialLinkItem['platform'] }) {
  switch (platform) {
    case 'facebook':
      return <FaFacebookF size={14} />;
    case 'instagram':
      return <FaInstagram size={15} />;
    case 'linkedin':
      return <FaLinkedinIn size={14} />;
    case 'youtube':
      return <FaYoutube size={15} />;
    case 'whatsapp':
      return <FaWhatsapp size={15} />;
    default:
      return <FaTiktok size={14} />;
  }
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="relative w-full bg-[var(--color-primary-dark)] text-white/90 pt-12 pb-7 overflow-hidden">
      {/* Subtle layered maroon wave accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="pointer-events-none select-none absolute bottom-12 left-0 w-full h-24 text-[#6d1439]/35"
        fill="currentColor"
      >
        <path d="M0,45 C260,115 540,15 860,75 C1120,122 1300,35 1440,15 L1440,140 L0,140 Z" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none select-none absolute bottom-0 left-0 w-full h-20 text-[#2b0614]/65"
        fill="currentColor"
      >
        <path d="M0,65 C360,10 720,105 1080,45 C1260,15 1380,45 1440,60 L1440,120 L0,120 Z" />
      </svg>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Top 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Column 1: Footer Logo + Tagline + Social Icons */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={420}
                height={120}
                unoptimized
                className="h-16 sm:h-20 lg:h-[86px] w-auto object-contain"
              />
            </Link>

            <p className="text-[15px] leading-relaxed text-white/80 mt-4 max-w-xs">
              {data.description}
            </p>

            <div className="mt-5 flex items-center gap-3">
              {data.socialLinks.map((social, idx) => (
                <a
                  key={`${social.id}-${idx}`}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full border border-[var(--color-accent)]/70 text-white flex items-center justify-center hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links (2 Sub-Columns) */}
          <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8">
            <h3 className="font-display-title text-xl font-bold text-white">
              {data.quickLinksTitle}
            </h3>
            <div
              aria-hidden="true"
              className="w-8 h-[2px] bg-[var(--color-accent)] mt-2 mb-5"
            />
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-[15px]">
              <ul className="space-y-3">
                {data.quickLinks.map((item, idx) => (
                  <li key={`${item.id}-${idx}`}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                    >
                      <FiChevronRight
                        size={15}
                        className="text-white/75 shrink-0"
                      />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {data.moreLinks.map((item, idx) => (
                  <li key={`${item.id}-${idx}`}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                    >
                      <FiChevronRight
                        size={15}
                        className="text-white/75 shrink-0"
                      />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Contact Info */}
          <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8">
            <h3 className="font-display-title text-xl font-bold text-white">
              {data.contactInfoTitle}
            </h3>
            <div
              aria-hidden="true"
              className="w-8 h-[2px] bg-[var(--color-accent)] mt-2 mb-5"
            />
            <div className="space-y-4 text-[15px]">
              <div className="flex items-start gap-3">
                <FiMapPin
                  size={18}
                  className="text-[var(--color-accent)] shrink-0 mt-0.5"
                />
                <span className="text-white/85 leading-snug">
                  {data.address}
                </span>
              </div>

              <a
                href={data.phoneHref}
                className="group flex items-center gap-3"
              >
                <FiPhoneCall
                  size={17}
                  className="text-[var(--color-accent)] shrink-0"
                />
                <span className="text-white/85 group-hover:text-white transition-colors">
                  {data.phone}
                </span>
              </a>

              <a
                href={data.emailHref}
                className="group flex items-center gap-3"
              >
                <FiMail
                  size={17}
                  className="text-[var(--color-accent)] shrink-0"
                />
                <span className="text-white/85 group-hover:text-white transition-colors break-all">
                  {data.email}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-5 border-t border-white/25 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-white/80 text-center sm:text-left">
            {data.copyright} | {data.poweredByPrefix}{' '}
            <a
              href={data.poweredByHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-[var(--color-accent)] underline underline-offset-2 transition-colors"
            >
              {data.poweredByLabel}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
