import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { YogaTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { Practice } from '@/components/sections/Practice';
import { AboutUs } from '@/components/sections/AboutUs';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Classes } from '@/components/sections/Classes';
import { Testimonials } from '@/components/sections/Testimonials';
import { Gallery } from '@/components/sections/Gallery';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as YogaTemplateData;
  const sections = data.categories.Yoga.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.YogaHero2} />,
    Practice: <Practice data={sections.Practice.variants.YogaPractice2} />,
    AboutUs: <AboutUs data={sections.AboutUs.variants.YogaAboutUs2} />,
    WhyChooseUs: <WhyChooseUs data={sections.WhyChooseUs.variants.YogaWhyChooseUs2} />,
    Classes: <Classes data={sections.Classes.variants.YogaClasses2} />,
    Testimonials: <Testimonials data={sections.Testimonials.variants.YogaTestimonials2} />,
    Gallery: <Gallery data={sections.Gallery.variants.YogaGallery2} />,
    Faq: <Faq data={sections.Faq.variants.YogaFaq2} />,
    Contact: <Contact data={sections.Contact.variants.YogaContact2} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
