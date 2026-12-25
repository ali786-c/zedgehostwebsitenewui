import type { FaqItem, Feature, HeroData, Plan, ProductPageData } from './types';
import {
  contactHref,
  industryFeatures,
  performanceSection,
  securitySection,
  supportCta,
  supportLinkCta,
  whyChooseFeatures,
} from './blocks';
import { sharedHostingPlans } from './plans/shared';
import { seo } from './seo';

const hero: HeroData = {
  eyebrow: 'Special Offer',
  title: 'Cheap Web Hosting in Pakistan starting from Rs. 1,499/Year',
  subtitle:
    'Get reliable and cheap web hosting in Pakistan with fast NVMe SSD performance, cPanel control panel, 99.9% uptime, free SSL certificate, and instant 24/7 local support for small businesses and startups.',
  priceFrom: 1499,
  priceSuffix: 'year',
  chips: [
    { icon: 'gauge', label: '99.99% Uptime Guarantee' },
    { icon: 'lock', label: 'Free SSL Certificate' },
    { icon: 'globe', label: 'Unlimited Bandwidth' },
    { icon: 'sparkles', label: '1-Click App Installer' },
    { icon: 'backup', label: 'Weekly Backups' },
    { icon: 'headset', label: '24/7 Local Support' },
  ],
  primaryCta: { label: 'Get Started Now', href: '#plans' },
  secondaryCta: { label: 'Talk to an Expert', href: contactHref },
  image: { src: '/assets/img/hero-shared.webp', alt: 'ZedgeHost shared web hosting in Pakistan' },
  transparentImage: true,
  variant: 'dark',
};

const plans = {
  eyebrow: 'Shared Hosting Plans',
  title: 'Affordable Web Hosting Plans in Pakistan',
  subtitle:
    'Experience ultra-fast loading speeds globally for seamless performance and reliability anywhere in the world.',
  note: 'All plans include free SSL, cPanel and 24/7 support.',
  plans: sharedHostingPlans.map<Plan>((plan) => ({ ...plan, ctaLabel: 'Get Started' })),
};

const introFaqs: FaqItem[] = [
  {
    q: 'Where can I get cheap web hosting in Pakistan?',
    a: 'ZedgeHost offers cheap web hosting in Pakistan starting from Rs 1,499 per year, with NVMe storage, free cPanel, free SSL, weekly backups and local PKR payment through JazzCash, Easypaisa, Raast or bank transfer.',
  },
  {
    q: 'How much does web hosting cost in Pakistan?',
    a: 'ZedgeHost shared hosting costs Rs 1,499 per year for Starter, Rs 2,999 for Standard, Rs 3,999 for Business and Rs 4,999 for Enterprise. The Starter plan works out to about Rs 125 per month, billed yearly.',
  },
  {
    q: 'Does the price increase when I renew?',
    a: 'No. Each plan renews at the same yearly price shown on this page: Rs 1,499, Rs 2,999, Rs 3,999 or Rs 4,999 depending on the plan you choose.',
  },
  {
    q: 'Can I pay for hosting with JazzCash or Easypaisa?',
    a: 'Yes. You can pay in Pakistani rupees through JazzCash, Easypaisa, Raast or bank transfer. You do not need a dollar card or an international payment method.',
  },
  {
    q: 'Is cheap web hosting good for a small business in Pakistan?',
    a: 'Yes. Shared hosting suits business websites, portfolios, blogs and small online stores that need fast NVMe storage, free SSL, business email and 24/7 support at a low yearly price.',
  },
  {
    q: 'Do I get a free domain with hosting?',
    a: 'Business and Enterprise plans include a free .com domain for the first year. You can also register a .pk domain for Rs 4,999 for two years, or connect a domain you already own.',
  },
  {
    q: 'Can you move my existing website for free?',
    a: 'Yes. Free website migration is included with every shared hosting plan. Our team moves your files, database and email, and checks the site after the move.',
  },
  {
    q: 'Which shared hosting plan should I choose?',
    a: 'Choose Starter for one website, Standard for up to five websites, Business for up to twenty websites with a free .com domain, and Enterprise for unlimited websites and storage.',
  },
];

const pakistanFeatures: Feature[] = [
  {
    icon: 'card',
    title: 'Pay in PKR, No Dollar Card',
    text: 'Pay through JazzCash, Easypaisa, Raast or bank transfer. Prices are in Pakistani rupees, so there is no currency conversion surprise at checkout or renewal.',
  },
  {
    icon: 'refresh',
    title: 'Free Website Migration',
    text: 'Already hosted somewhere else? We move your website, database and email to ZedgeHost for free and check everything after the move.',
  },
  {
    icon: 'bolt',
    title: 'NVMe Storage and LiteSpeed',
    text: 'Every plan runs on NVMe storage with the LiteSpeed web server, so pages load fast for visitors in Pakistan and abroad.',
  },
  {
    icon: 'globe',
    title: '.pk and .com Domains',
    text: 'Register a .pk domain for Rs 4,999 for two years, or get a free .com domain for the first year on Business and Enterprise plans.',
  },
  {
    icon: 'mail',
    title: 'Business Email Included',
    text: 'Create professional email addresses on your own domain from cPanel, with webmail access included on every plan.',
  },
  {
    icon: 'headset',
    title: '24/7 Local Support',
    text: 'Get help day and night from a Pakistan based support team that understands local payment, domain and hosting questions.',
  },
];

export const sharedHostingPage: ProductPageData = {
  seo: seo.sharedHosting,
  hero,
  plans,
  sections: [
    {
      kind: 'split',
      data: performanceSection(
        '/assets/img/split-infrastructure.webp',
        'Shared hosting infrastructure by ZedgeHost',
      ),
    },
    {
      kind: 'features',
      eyebrow: 'Features',
      title: 'Reliable Hosting Backed by Industry-Leading Features',
      subtitle:
        'All hosting types with the features you’ll need. One platform. Ready to deploy, scale, and grow.',
      features: industryFeatures,
    },
    {
      kind: 'split',
      data: securitySection(
        '/assets/img/split-security.webp',
        'Advanced security for shared hosting',
      ),
    },
    {
      kind: 'features',
      eyebrow: 'Benefits',
      title: 'Why Choose Us?',
      subtitle:
        'Choose our hosting for unmatched speed, reliable uptime, advanced security, and 24/7 expert support designed to keep your website running at its best.',
      features: whyChooseFeatures,
      tone: 'mint',
    },
    {
      kind: 'comparison',
      data: {
        eyebrow: 'Compare Plans',
        title: 'Compare Cheap Web Hosting Plans in Pakistan',
        subtitle:
          'Every plan includes free SSL, free cPanel, weekly backups, free migration and 24/7 support. Renewal prices are the same as the prices shown here.',
      },
    },
    {
      kind: 'features',
      eyebrow: 'Made for Pakistan',
      title: 'Why Pakistani Businesses Choose ZedgeHost',
      subtitle:
        'Cheap hosting should not mean missing basics. These are the things Pakistani website owners ask for most, included from the first plan.',
      features: pakistanFeatures,
    },
    {
      kind: 'prose',
      data: {
        eyebrow: 'Honest Pricing',
        title: 'What Cheap Web Hosting in Pakistan Should Cost',
        paragraphs: [
          'Cheap web hosting in Pakistan should be judged on the full yearly bill, not only the first offer. ZedgeHost Starter costs Rs 1,499 per year, which is about Rs 125 per month, and it renews at the same Rs 1,499. Standard is Rs 2,999 per year, Business is Rs 3,999 per year with a free .com domain for the first year, and Enterprise is Rs 4,999 per year with unlimited websites and storage.',
          'Every plan includes the basics a real website needs: NVMe storage, free cPanel, a free SSL certificate, weekly backups, business email, a one click WordPress installer and free website migration. You pay in Pakistani rupees through JazzCash, Easypaisa, Raast or bank transfer, and support is available 24/7 from a local team.',
          'Shared hosting is the right starting point for a business website, portfolio, blog or small online store. When your traffic grows, you can move to a bigger shared plan, cloud hosting or a VPS without changing your domain or rebuilding your website.',
        ],
      },
    },
    {
      kind: 'steps',
      data: {
        eyebrow: 'Get Started',
        title: 'Get Your Website Online in Three Steps',
        items: [
          {
            title: 'Choose your plan',
            text: 'Pick Starter for one website, or Business if you want a free .com domain and room for up to twenty websites.',
          },
          {
            title: 'Pay in PKR',
            text: 'Pay through JazzCash, Easypaisa, Raast or bank transfer. No dollar card is needed.',
          },
          {
            title: 'Build or migrate',
            text: 'Install WordPress in one click from cPanel, or ask our team to migrate your existing website for free.',
          },
        ],
      },
    },
  ],
  cta: supportCta,
  faq: {
    title: 'Frequently Asked Questions',
    subtitle:
      'Explore our FAQ to find quick answers to the most common questions about our products and services.',
    items: introFaqs,
    cta: supportLinkCta,
  },
};
