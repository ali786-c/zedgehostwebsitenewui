import type { FaqItem, HeroData, ProductPageData } from './types';
import { contactHref, supportCta } from './blocks';
import { websiteDevelopmentPlans } from './plans/websiteDevelopment';
import { seo } from './seo';
import { site } from './site';

const hero: HeroData = {
  eyebrow: 'Website Development',
  title: 'Website Development Services in Pakistan',
  subtitle:
    'ZedgeHost builds dynamic, mobile-responsive websites for businesses in Pakistan, with a free domain, free hosting, free SSL and an admin panel included in every package.',
  chips: [
    { icon: 'lock', label: 'Free SSL Certificate' },
    { icon: 'globe', label: 'Free Domain Included' },
    { icon: 'layers', label: 'Mobile Responsive Design' },
    { icon: 'check-circle', label: 'Admin Panel Included' },
  ],
  primaryCta: { label: 'View Packages', href: '#plans' },
  secondaryCta: { label: 'Chat on WhatsApp', href: site.whatsapp },
  image: { src: '/assets/img/hero-builder.webp', alt: 'Website development services in Pakistan' },
  variant: 'dark',
};

const faqs: FaqItem[] = [
  {
    q: 'How do I order a website development package?',
    a: 'Choose a package and tap Contact Now. You will be taken to WhatsApp with a message about the package you selected, and our team will confirm the details with you.',
  },
  {
    q: 'Is domain and hosting really free with these packages?',
    a: 'Yes. Every website development package includes a free domain, free hosting and a free SSL certificate.',
  },
  {
    q: 'What is the difference between the packages?',
    a: 'The packages differ by the number of pages and whether they include custom design, ecommerce, payment methods, order management and inventory management. The Custom package has unlimited pages and includes everything.',
  },
];

export const websiteDevelopmentPage: ProductPageData = {
  seo: seo.websiteDevelopment,
  hero,
  plans: {
    eyebrow: 'Website Development Packages',
    title: 'Website Development Packages in Pakistan',
    subtitle:
      'Choose the package that fits your business. Every package is a dynamic website with free domain, free hosting, free SSL and an admin panel.',
    note: 'All packages include free hosting, free SSL and an admin panel.',
    plans: websiteDevelopmentPlans,
  },
  sections: [
    {
      kind: 'features',
      eyebrow: 'Included',
      title: 'Everything Included in Every Package',
      subtitle:
        'Every website development package comes with the essentials your business needs to get online.',
      features: [
        {
          icon: 'globe',
          title: 'Free Domain & Hosting',
          text: 'Every package includes a free domain, free hosting and a free SSL certificate.',
        },
        {
          icon: 'layers',
          title: 'Mobile Responsive',
          text: 'Your website looks and works on phones, tablets and desktops.',
        },
        {
          icon: 'sparkles',
          title: 'SEO Ready',
          text: 'Every package is built ready for search engines.',
        },
        {
          icon: 'check-circle',
          title: 'Admin Panel',
          text: 'Manage your website content from an admin panel included in every package.',
        },
      ],
    },
  ],
  cta: supportCta,
  faq: {
    title: 'Frequently Asked Questions',
    subtitle:
      'Explore our FAQ to find quick answers to the most common questions about website development.',
    items: faqs,
    cta: { label: 'Contact our support team', href: contactHref },
  },
};
