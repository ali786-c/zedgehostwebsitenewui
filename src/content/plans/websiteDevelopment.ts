import type { Plan, PlanSpec } from '../types';
import { site } from '../site';

/** WhatsApp order link for a package, with the package named in the message. */
const whatsappOrder = (message: string): string =>
  `${site.whatsapp}?text=${encodeURIComponent(message)}`;

const yes = (label: string): PlanSpec => ({ value: 'Yes', label });
const no = (label: string): PlanSpec => ({ value: 'No', label, included: false });

/** Spec rows shared by every website development package. */
const commonSpecs = (pages: string, domain: PlanSpec): PlanSpec[] => [
  { value: 'Dynamic', label: 'Website' },
  { value: pages, label: 'Pages' },
  domain,
  { value: 'Free', label: 'Hosting' },
  { value: 'Free', label: 'SSL Certificate' },
  yes('Mobile Responsive'),
  yes('Free Templates'),
  yes('Social Media Integration'),
];

/** Website development packages, as priced by ZedgeHost. */
export const websiteDevelopmentPlans: Plan[] = [
  {
    name: 'Starter',
    tagline: 'Dynamic website with 5 pages',
    price: 24999,
    pricePrefix: 'Starting at',
    billing: 'one-time',
    note: 'One-time payment',
    ctaHref: whatsappOrder(
      'Hi ZedgeHost, I want the Starter Website Development package (Rs 24,999).',
    ),
    ctaLabel: 'Contact Now',
    specs: [
      ...commonSpecs('5', { value: 'Free', label: 'Domain', highlight: true }),
      no('Custom Design'),
      yes('Ready to SEO'),
      no('Ecommerce Integration'),
      no('Payment Method'),
      no('Order Management System'),
      no('Inventory Management System'),
      yes('Admin Panel'),
    ],
    more: [],
  },
  {
    name: 'PRO',
    tagline: 'Dynamic website with 10 pages',
    price: 34999,
    pricePrefix: 'Starting at',
    billing: 'one-time',
    note: 'One-time payment',
    ctaHref: whatsappOrder(
      'Hi ZedgeHost, I want the PRO Website Development package (Rs 34,999).',
    ),
    ctaLabel: 'Contact Now',
    popular: true,
    badge: 'Most Popular',
    specs: [
      ...commonSpecs('10', { value: '1 Free', label: 'Domain', highlight: true }),
      no('Custom Design'),
      yes('Ready to SEO'),
      no('Ecommerce Integration'),
      no('Payment Method'),
      no('Order Management System'),
      no('Inventory Management System'),
      yes('Admin Panel'),
    ],
    more: [],
  },
  {
    name: 'Business',
    tagline: 'Dynamic website with 20 pages and online store features',
    price: 44999,
    pricePrefix: 'Starting at',
    billing: 'one-time',
    note: 'One-time payment',
    ctaHref: whatsappOrder(
      'Hi ZedgeHost, I want the Business Website Development package (Rs 44,999).',
    ),
    ctaLabel: 'Contact Now',
    specs: [
      ...commonSpecs('20', { value: '1 Free', label: 'Domain', highlight: true }),
      yes('Custom Design'),
      yes('Ready to SEO'),
      yes('Ecommerce Integration'),
      yes('Payment Method'),
      yes('Order Management System'),
      yes('Inventory Management System'),
      yes('Admin Panel'),
    ],
    more: [],
  },
  {
    name: 'Custom',
    tagline: 'Dynamic website with unlimited pages, built to your needs',
    price: 0,
    priceLabel: 'Contact Us',
    billing: 'one-time',
    note: 'Priced after discussion',
    ctaHref: whatsappOrder('Hi ZedgeHost, I want a custom website development package.'),
    ctaLabel: 'Contact Us',
    specs: [
      ...commonSpecs('Unlimited', { value: '1 Free', label: 'Domain', highlight: true }),
      yes('Custom Design'),
      yes('Ready to SEO'),
      yes('Ecommerce Integration'),
      yes('Payment Method'),
      yes('Order Management System'),
      yes('Inventory Management System'),
      yes('Admin Panel'),
    ],
    more: [],
  },
];
