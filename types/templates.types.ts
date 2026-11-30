export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinkItem {
  id: string;
  platform: 'facebook' | 'instagram' | 'linkedin' | 'youtube' | 'tiktok' | 'whatsapp';
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  description: string;
  quickLinksTitle: string;
  quickLinks: NavLinkItem[];
  moreLinksTitle: string;
  moreLinks: NavLinkItem[];
  contactInfoTitle: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  address: string;
  socialLinks: SocialLinkItem[];
  followLabel: string;
  copyright: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByHref: string;
}

export interface YogaHeaderData {
  logo: string;
  logoAlt: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
  mobileMenuLabel: string;
  closeMenuLabel: string;
}

export interface YogaHeroData {
  eyebrow: string;
  titleLine1Prefix: string;
  titleLine1Highlight: string;
  titleLine2: string;
  description: string;
  image: string;
  imageAlt: string;
  flowerImage: string;
  flowerImageAlt: string;
}

export interface YogaAboutUsData {
  eyebrow: string;
  brandPrefix: string;
  leadText: string;
  highlightText: string;
  continuationText: string;
}

export interface WhyChooseUsItem {
  id: string;
  icon: 'lotus' | 'leaf' | 'users' | 'calendar';
  title: string;
  description: string;
}

export interface YogaWhyChooseUsData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  items: WhyChooseUsItem[];
}

export interface ClassCardItem {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
}

export interface YogaClassesData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  prevLabel: string;
  nextLabel: string;
  items: ClassCardItem[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorSubtitle: string;
  avatar: string;
  avatarAlt: string;
  rating: number;
}

export interface YogaTestimonialsData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  prevLabel: string;
  nextLabel: string;
  items: TestimonialItem[];
}

export interface YogaContactData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  addressLabel: string;
  address: string;
  callLabel: string;
  phone: string;
  phoneHref: string;
  emailLabel: string;
  email: string;
  emailHref: string;
  hoursLabel: string;
  hoursLine1: string;
  hoursLine2: string;
  formTitle: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  servicePlaceholder: string;
  serviceOptions: string[];
  messagePlaceholder: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface YogaFaqData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  items: FaqItem[];
}

export interface PracticeItem {
  id: string;
  icon: 'lotus' | 'meditation' | 'sunrise' | 'leaves';
  title: string;
  description: string;
}

export interface YogaPracticeData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  flowerImage: string;
  flowerImageAlt: string;
  items: PracticeItem[];
}

export interface GalleryTabItem {
  id: string;
  label: string;
}

export interface GalleryImageItem {
  id: string;
  category: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface YogaGalleryData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  allTabId: string;
  prevLabel: string;
  nextLabel: string;
  closeLabel: string;
  tabs: GalleryTabItem[];
  items: GalleryImageItem[];
}

export interface HomeComponentEntry {
  key: 'Hero' | 'Practice' | 'AboutUs' | 'Classes' | 'WhyChooseUs' | 'Testimonials' | 'Gallery' | 'Faq' | 'Contact';
  component: string;
}

export interface YogaTemplateData {
  common: {
    theme: {
      fontFamily: string;
      displayFontFamily: string;
    };
    Footer: FooterData;
  };
  categories: {
    Yoga: {
      sections: {
        Header: {
          variants: {
            YogaHeader2: YogaHeaderData;
          };
        };
        Hero: {
          variants: {
            YogaHero2: YogaHeroData;
          };
        };
        Practice: {
          variants: {
            YogaPractice2: YogaPracticeData;
          };
        };
        AboutUs: {
          variants: {
            YogaAboutUs2: YogaAboutUsData;
          };
        };
        WhyChooseUs: {
          variants: {
            YogaWhyChooseUs2: YogaWhyChooseUsData;
          };
        };
        Classes: {
          variants: {
            YogaClasses2: YogaClassesData;
          };
        };
        Testimonials: {
          variants: {
            YogaTestimonials2: YogaTestimonialsData;
          };
        };
        Gallery: {
          variants: {
            YogaGallery2: YogaGalleryData;
          };
        };
        Faq: {
          variants: {
            YogaFaq2: YogaFaqData;
          };
        };
        Contact: {
          variants: {
            YogaContact2: YogaContactData;
          };
        };
      };
    };
  };
  pages: {
    home: {
      components: HomeComponentEntry[];
    };
  };
}
