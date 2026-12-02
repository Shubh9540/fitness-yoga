'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  FiArrowRight,
  FiCheck,
  FiCheckCircle,
  FiChevronDown,
  FiClock,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiUser,
} from 'react-icons/fi';
import { YogaContactData } from '@/types/templates.types';

interface ContactProps {
  data: YogaContactData;
}

export function Contact({ data }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [serviceOpen, setServiceOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServiceOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServiceOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServiceOpen(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setService('');
    setServiceOpen(false);
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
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

          <p className="mt-3 text-base text-[var(--color-text)] max-w-xl mx-auto leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 lg:border-r lg:border-[var(--color-border)] lg:pr-8 space-y-6 py-2">
            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#fceaea] flex items-center justify-center text-[var(--color-primary)] shrink-0">
                <FiMapPin size={21} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display-title text-xl font-bold text-[var(--color-heading)]">
                  {data.addressLabel}
                </h3>
                <p className="mt-1 text-sm sm:text-[15px] text-[var(--color-text)] leading-relaxed">
                  {data.address}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#fceaea] flex items-center justify-center text-[var(--color-primary)] shrink-0">
                <FiPhone size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display-title text-xl font-bold text-[var(--color-heading)]">
                  {data.callLabel}
                </h3>
                <a
                  href={data.phoneHref}
                  className="mt-1 inline-block text-sm sm:text-[15px] text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
                >
                  {data.phone}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#fceaea] flex items-center justify-center text-[var(--color-primary)] shrink-0">
                <FiMail size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display-title text-xl font-bold text-[var(--color-heading)]">
                  {data.emailLabel}
                </h3>
                <a
                  href={data.emailHref}
                  className="mt-1 inline-block text-sm sm:text-[15px] text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors break-all"
                >
                  {data.email}
                </a>
              </div>
            </div>

            {/* Working Hours */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#fceaea] flex items-center justify-center text-[var(--color-primary)] shrink-0">
                <FiClock size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display-title text-xl font-bold text-[var(--color-heading)]">
                  {data.hoursLabel}
                </h3>
                <p className="mt-1 text-sm sm:text-[15px] text-[var(--color-text)] leading-relaxed">
                  <span className="block">{data.hoursLine1}</span>
                  <span className="block">{data.hoursLine2}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 min-w-0">
            <div className="bg-[#fdf4f5] rounded-3xl p-6 sm:p-8 border border-[var(--color-border)]/70">
              <h3 className="font-display-title text-2xl sm:text-[28px] font-bold text-[var(--color-heading)] mb-6">
                {data.formTitle}
              </h3>

              {submitted ? (
                <div className="bg-white rounded-2xl p-6 sm:p-8 text-center border border-[var(--color-border)]">
                  <div className="w-12 h-12 rounded-full bg-[#fceaea] text-[var(--color-primary)] flex items-center justify-center mx-auto">
                    <FiCheckCircle size={24} />
                  </div>
                  <h4 className="font-display-title text-2xl font-bold text-[var(--color-heading)] mt-4">
                    {data.successTitle}
                  </h4>
                  <p className="mt-2 text-sm sm:text-base text-[var(--color-text)] max-w-md mx-auto">
                    {data.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-6 py-2.5 text-sm font-medium text-white transition-colors"
                  >
                    {data.resetLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Your Name */}
                    <label className="bg-white rounded-xl border border-[var(--color-border)] px-4 py-3 flex items-center gap-3 focus-within:border-[var(--color-accent)] transition-colors">
                      <FiUser size={17} className="text-[var(--color-accent)] shrink-0" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={data.namePlaceholder}
                        className="w-full bg-transparent text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
                      />
                    </label>

                    {/* Your Email */}
                    <label className="bg-white rounded-xl border border-[var(--color-border)] px-4 py-3 flex items-center gap-3 focus-within:border-[var(--color-accent)] transition-colors">
                      <FiMail size={17} className="text-[var(--color-accent)] shrink-0" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={data.emailPlaceholder}
                        className="w-full bg-transparent text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
                      />
                    </label>

                    {/* Your Phone */}
                    <label className="bg-white rounded-xl border border-[var(--color-border)] px-4 py-3 flex items-center gap-3 focus-within:border-[var(--color-accent)] transition-colors">
                      <FiPhone size={17} className="text-[var(--color-accent)] shrink-0" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={data.phonePlaceholder}
                        className="w-full bg-transparent text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
                      />
                    </label>

                    {/* Select Service Custom Dropdown */}
                    <div ref={dropdownRef} className="relative">
                      <button
                        type="button"
                        aria-haspopup="listbox"
                        aria-expanded={serviceOpen}
                        onClick={() => setServiceOpen((prev) => !prev)}
                        className={`w-full bg-white rounded-xl border px-4 py-3 flex items-center gap-3 text-left transition-colors ${
                          serviceOpen
                            ? 'border-[var(--color-accent)]'
                            : 'border-[var(--color-border)] hover:border-[var(--color-accent)]/70'
                        }`}
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="w-[18px] h-[18px] text-[var(--color-accent)] shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 5c-2 2.5-3 5.2-3 7.5 0 1.8 1.3 3.3 3 3.8 1.7-.5 3-2 3-3.8 0-2.3-1-5-3-7.5z" />
                          <path d="M9 13.5c-2.5-1.4-3.8-3.5-3.6-6.2 2.3.7 3.9 2.2 4.6 4.2" />
                          <path d="M15 13.5c2.5-1.4 3.8-3.5 3.6-6.2-2.3.7-3.9 2.2-4.6 4.2" />
                        </svg>
                        <span
                          className={`flex-1 text-sm truncate ${
                            service
                              ? 'text-[var(--color-heading)]'
                              : 'text-[var(--color-text-muted)]'
                          }`}
                        >
                          {service || data.servicePlaceholder}
                        </span>
                        <FiChevronDown
                          size={16}
                          className={`text-[var(--color-heading)] shrink-0 transition-transform duration-200 ${
                            serviceOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {serviceOpen && (
                        <ul
                          role="listbox"
                          className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-white rounded-xl border border-[var(--color-border)] shadow-lg py-1.5 max-h-60 overflow-y-auto"
                        >
                          {data.serviceOptions.map((opt, idx) => {
                            const isSelected = service === opt;
                            return (
                              <li key={`${opt}-${idx}`}>
                                <button
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => {
                                    setService(opt);
                                    setServiceOpen(false);
                                  }}
                                  className={`w-full px-4 py-2.5 text-sm text-left flex items-center justify-between gap-2 transition-colors ${
                                    isSelected
                                      ? 'bg-[var(--color-primary)] text-white font-medium'
                                      : 'text-[var(--color-heading)] hover:bg-[var(--color-primary-soft)]'
                                  }`}
                                >
                                  <span>{opt}</span>
                                  {isSelected && <FiCheck size={15} className="shrink-0" />}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Your Message */}
                  <label className="bg-white rounded-xl border border-[var(--color-border)] px-4 py-3 flex items-start gap-3 focus-within:border-[var(--color-accent)] transition-colors">
                    <FiMessageSquare
                      size={17}
                      className="text-[var(--color-accent)] shrink-0 mt-0.5"
                    />
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={data.messagePlaceholder}
                      className="w-full bg-transparent text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none resize-none"
                    />
                  </label>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-8 py-3 text-sm sm:text-base font-medium text-white shadow-sm transition-colors"
                    >
                      <span>{data.submitLabel}</span>
                      <FiArrowRight size={17} className="shrink-0" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
