import type { FaqItem, Feature, HeroData, Plan, ProductPageData } from './types';
import {
  contactHref,
  industryFeatures,
  supportCta,
  supportLinkCta,
} from './blocks';
import { seo } from './seo';

const websiteSpec = (value: string) => ({ value, label: 'WordPress Website' });
const storageSpec = (value: string) => ({ value, label: 'NVMe Storage' });
const bandwidthSpec = { value: 'Unmetered', label: 'Bandwidth' };
const emailSpec = (value: string) => ({ value, label: 'Professional Emails' });
const databaseSpec = (value: string) => ({ value, label: 'MySQL Databases' });

const plans: Plan[] = [
  {
    name: 'Starter Plan',
    tagline: 'Essential WordPress hosting for single sites',
    price: 1499,
    billing: 'yearly',
    note: 'Rs 1,499 when you renew this plan',
    ctaHref: 'https://my.zedgehost.com/index.php?rp=/store/wordpress/wordpress-starter',
    specs: [
      websiteSpec('1'),
      storageSpec('20 GB'),
      bandwidthSpec,
      emailSpec('5'),
      databaseSpec('10'),
      { value: 'Free', label: 'SSL Certificate' },
      { value: '24/7', label: 'WordPress Support' },
      { value: '1-Click', label: 'WordPress Install' },
      { value: 'Automatic', label: 'WP Core Updates' },
      { value: 'LiteSpeed', label: 'Cache for WP' },
    ],
    more: [
      'Free cPanel Control Panel',
      'Free WordPress Migration',
      '99.9% Uptime Guarantee',
      'LiteSpeed Web Server',
      'phpMyAdmin Database Manager',
      'Automated Weekly Backups',
      'DDoS & WP Brute-Force Shield',
      'Webmail Suite (Roundcube)',
      'WP Staging & Cronjobs',
    ],
  },
  {
    name: 'Standard Plan',
    tagline: 'Optimized WordPress hosting for growing sites',
    price: 2999,
    billing: 'yearly',
    note: 'Rs 2,999 when you renew this plan',
    ctaHref: 'https://my.zedgehost.com/index.php?rp=/store/wordpress/wordpress-standard',
    specs: [
      websiteSpec('5'),
      storageSpec('50 GB'),
      bandwidthSpec,
      emailSpec('10'),
      databaseSpec('20'),
      { value: 'Free', label: 'SSL Certificate' },
      { value: '24/7', label: 'WordPress Support' },
      { value: '1-Click', label: 'WordPress Install' },
      { value: 'Automatic', label: 'WP Core Updates' },
      { value: 'LiteSpeed', label: 'Cache for WP' },
    ],
    more: [
      'Free cPanel Control Panel',
      'Free WordPress Migration',
      '99.9% Uptime Guarantee',
      'LiteSpeed Web Server',
      'phpMyAdmin Database Manager',
      'Automated Weekly Backups',
      'DDoS & WP Brute-Force Shield',
      'Webmail Suite (Roundcube)',
      'WP Staging & Cronjobs',
    ],
  },
  {
    name: 'Business Plan',
    tagline: 'High-performance WordPress for stores & agencies',
    price: 3999,
    billing: 'yearly',
    note: 'Rs 3,999 when you renew this plan',
    ctaHref: 'https://my.zedgehost.com/index.php?rp=/store/wordpress/wordpress-business',
    popular: true,
    badge: 'Popular',
    specs: [
      websiteSpec('20'),
      storageSpec('100 GB'),
      bandwidthSpec,
      emailSpec('50'),
      databaseSpec('Unlimited'),
      { value: 'Free', label: '.com Domain', highlight: true },
      { value: 'Free', label: 'SSL Certificate' },
      { value: '24/7', label: 'Dedicated WP Support' },
      { value: 'WooCommerce', label: 'Optimized' },
      { value: '2X Faster', label: 'LiteSpeed Turbo' },
      { value: 'Automatic', label: 'WP Core Updates' },
    ],
    more: [
      'Free cPanel Control Panel',
      'Free WordPress Migration',
      '99.9% Uptime Guarantee',
      'CloudLinux Resource Isolation',
      'phpMyAdmin Database Manager',
      'Automated Weekly Backups',
      'Advanced DDoS & Malware Scanner',
      'WP-CLI & SSH Terminal Access',
      '1-Click WordPress Staging',
      'Unlimited Subdomains & Cronjobs',
    ],
  },
  {
    name: 'Enterprise Plan',
    tagline: 'Maximum power for high-traffic WooCommerce & WP',
    price: 4999,
    wasPrice: 9999,
    billing: 'yearly',
    note: 'Rs 4,999 when you renew this plan',
    ctaHref: 'https://my.zedgehost.com/index.php?rp=/store/wordpress/wordpress-enterprise',
    badge: 'Ultimate',
    specs: [
      websiteSpec('Unlimited'),
      storageSpec('Unlimited'),
      bandwidthSpec,
      emailSpec('Unlimited'),
      databaseSpec('Unlimited'),
      { value: 'Free', label: '.com Domain', highlight: true },
      { value: 'Free', label: 'SSL Certificate' },
      { value: '24/7 Priority', label: 'VIP WP Support' },
      { value: 'High-Traffic', label: 'WooCommerce Ready' },
      { value: '4X Faster', label: 'LiteSpeed Turbo' },
      { value: 'Automatic', label: 'WP Core Updates' },
    ],
    more: [
      'Free cPanel Control Panel',
      'VIP White-Glove WP Migration',
      '99.99% Uptime SLA',
      'Max Dedicated CPU & RAM',
      'CloudLinux Account Isolation',
      'phpMyAdmin Database Manager',
      'Weekly Backups & 1-Click Restore',
      'Enterprise DDoS & Imunify360',
      'WP-CLI, Git & SSH Terminal',
      'Unlimited WordPress Staging Sites',
      'Unlimited Subdomains & Cronjobs',
    ],
  },
];

const hero: HeroData = {
  eyebrow: 'Special Offer',
  title: 'WordPress Hosting in Pakistan | Fast & Cheap Managed WP Hosting',
  subtitle:
    'Optimize your WordPress website with fast managed hosting in Pakistan, NVMe SSD speed, free SSL, 1-click installer, and 24/7 local PKR support.',
  priceFrom: 1499,
  priceSuffix: 'year',
  chips: [
    { icon: 'bolt', label: 'Optimized for WordPress' },
    { icon: 'lock', label: 'Free SSL Certificate' },
    { icon: 'sparkles', label: '1-Click WordPress Install' },
    { icon: 'backup', label: 'Automatic Weekly Backups' },
    { icon: 'gauge', label: 'LiteSpeed Cache Enabled' },
    { icon: 'headset', label: '24/7 WordPress Support' },
  ],
  primaryCta: { label: 'Launch Your WordPress Site', href: '#plans' },
  secondaryCta: { label: 'Contact Us', href: contactHref },
  image: { src: '/assets/img/hero-wordpress.webp', alt: 'Managed WordPress hosting by ZedgeHost' },
  transparentImage: true,
  variant: 'dark',
};

const autoFeatures: Feature[] = [
  {
    icon: 'sparkles',
    title: 'Auto-Setup',
    text: 'No need for any legwork - Your WordPress hosting comes pre-configured with the latest version of WordPress and is ready-to-use the moment you buy it.',
  },
  {
    icon: 'refresh',
    title: 'Auto-Updates',
    text: 'Any patches or version upgrades released by WordPress are automatically installed for your packages, not only making your sites future-proof but also more secure.',
  },
  {
    icon: 'bolt',
    title: 'Auto-Caching',
    text: 'LiteSpeed Cache is enabled for WordPress, so cached pages are served quickly and your site stays fast for visitors on mobile data.',
  },
  {
    icon: 'backup',
    title: 'Auto-Backups',
    text: 'Automated weekly backups protect your WordPress files and database, so a bad update or mistake does not mean starting again.',
  },
];

const faqs: FaqItem[] = [
  {
    q: 'What is the best WordPress hosting in Pakistan?',
    a: 'The best WordPress hosting in Pakistan combines fast NVMe storage, LiteSpeed caching, free SSL, weekly backups, free migration and PKR payment. ZedgeHost WordPress hosting starts at Rs 1,499 per year with all of these included.',
  },
  {
    q: 'How much does WordPress hosting cost in Pakistan?',
    a: 'ZedgeHost WordPress hosting costs Rs 1,499 per year for Starter, Rs 2,999 for Standard, Rs 3,999 for Business and Rs 4,999 for Enterprise. Starter works out to about Rs 125 per month, billed yearly.',
  },
  {
    q: 'Does the price increase when I renew?',
    a: 'No. Each WordPress plan renews at the same yearly price shown on this page, so your second year costs the same as your first.',
  },
  {
    q: 'Can I pay for WordPress hosting in PKR?',
    a: 'Yes. You can pay in Pakistani rupees through JazzCash, Easypaisa, Raast or bank transfer. No dollar card is needed.',
  },
  {
    q: 'Do you provide free WordPress website migration?',
    a: 'Yes. Free WordPress migration is included with every plan. Our team moves your files, database and email, then checks the site after the move.',
  },
  {
    q: 'Is WordPress hosting good for a WooCommerce store?',
    a: 'Yes. Business and Enterprise plans are tuned for WooCommerce stores, with more storage, LiteSpeed caching and a free .com domain for the first year.',
  },
  {
    q: 'Do I get a free domain with WordPress hosting?',
    a: 'Business and Enterprise plans include a free .com domain for the first year. You can also register a .pk domain for Rs 4,999 for two years, or connect a domain you already own.',
  },
  {
    q: 'Which WordPress plan should I choose?',
    a: 'Choose Starter for one blog or business site, Standard for up to five sites, Business for stores and agencies with up to twenty sites, and Enterprise for unlimited sites and storage.',
  },
];

const pakistanFeatures: Feature[] = [
  {
    icon: 'card',
    title: 'Pay in PKR, No Dollar Card',
    text: 'Pay through JazzCash, Easypaisa, Raast or bank transfer. Prices stay in Pakistani rupees at checkout and at renewal.',
  },
  {
    icon: 'refresh',
    title: 'Free WordPress Migration',
    text: 'Moving from another host? We migrate your WordPress site, database and email for free and check it after the move.',
  },
  {
    icon: 'bolt',
    title: 'LiteSpeed Cache for WordPress',
    text: 'LiteSpeed web server with WordPress caching and NVMe storage keeps blogs and stores fast, including on mobile data.',
  },
  {
    icon: 'globe',
    title: '.pk and .com Domains',
    text: 'Register a .pk domain for Rs 4,999 for two years, or get a free .com domain for the first year on Business and Enterprise plans.',
  },
  {
    icon: 'shield',
    title: 'Security and Weekly Backups',
    text: 'Free SSL, brute force protection and automated weekly backups protect your WordPress site from day one.',
  },
  {
    icon: 'headset',
    title: '24/7 WordPress Support',
    text: 'Get help day and night from a Pakistan based team that works with WordPress every day.',
  },
];

export const wordpressHostingPage: ProductPageData = {
  seo: seo.wordpressHosting,
  hero,
  plans: {
    eyebrow: 'WordPress Plans',
    title: 'Managed WordPress Hosting Plans in Pakistan',
    subtitle:
      'High performance WordPress hosting plans tailored for Pakistani businesses, bloggers, and WooCommerce stores.',
    note: 'All plans include free SSL, cPanel and 24/7 WordPress support.',
    plans,
  },
  sections: [
    {
      kind: 'split',
      data: {
        eyebrow: 'WordPress Performance',
        title: 'Your WordPress Site, Powered by LiteSpeed and NVMe',
        text: 'Build your first website with ease using essential hosting features.',
        points: ['Blazing-Fast Load Time', 'Instant Scaling', 'Automatic Failover'],
        icon: 'check-circle',
        image: {
          src: '/assets/img/split-wordpress.webp',
          alt: 'WordPress hosting powered by ZedgeHost cloud infrastructure',
        },
        tone: 'mint',
      },
    },
    {
      kind: 'features',
      eyebrow: 'Features',
      title: 'WordPress Hosting Backed by Industry-Leading Features',
      subtitle:
        'All hosting types with the features you’ll need. One platform. Ready to deploy, scale, and grow.',
      features: industryFeatures,
    },
    {
      kind: 'split',
      data: {
        eyebrow: 'Security',
        title: 'Everything WordPress Needs, Ready to Use',
        text: 'Build anything - a blog, a static website or an ecommerce shop.',
        points: ['Ready-made Themes', 'SEO-friendly', 'Diversified Plugins'],
        icon: 'shield',
        image: { src: '/assets/img/split-wordpress.webp', alt: 'WordPress themes and plugins' },
        reverse: true,
      },
    },
    {
      kind: 'features',
      eyebrow: 'Automation',
      title: 'It just works Auto-magically',
      subtitle:
        'Dependable, secure, and high-performing - our hosting solutions grow with your business.',
      features: autoFeatures,
      tone: 'mint',
    },
    {
      kind: 'comparison',
      data: {
        eyebrow: 'Compare Plans',
        title: 'Compare WordPress Hosting Plans in Pakistan',
        subtitle:
          'Every plan includes free SSL, free cPanel, weekly backups, free migration and 24/7 WordPress support. Renewal prices are the same as the prices shown here.',
      },
    },
    {
      kind: 'features',
      eyebrow: 'Made for Pakistan',
      title: 'Why Pakistani WordPress Owners Choose ZedgeHost',
      subtitle:
        'Fast WordPress hosting is only half the job. Local payment, free migration and support that answers are the other half.',
      features: pakistanFeatures,
    },
    {
      kind: 'prose',
      data: {
        eyebrow: 'Honest Pricing',
        title: 'What WordPress Hosting in Pakistan Should Cost',
        paragraphs: [
          'WordPress hosting in Pakistan should be judged on the full yearly bill and the renewal price, not only a first month offer. ZedgeHost Starter costs Rs 1,499 per year, about Rs 125 per month, and renews at the same price. Standard is Rs 2,999 per year for up to five websites, Business is Rs 3,999 per year with a free .com domain for the first year, and Enterprise is Rs 4,999 per year with unlimited websites and storage.',
          'Every plan is set up for WordPress: one click installation, LiteSpeed caching, NVMe storage, free SSL, automated weekly backups and free migration from your current host. You pay in Pakistani rupees through JazzCash, Easypaisa, Raast or bank transfer, with 24/7 support from a local team.',
          'Starter suits a blog or a single business website. Choose Business or Enterprise for a WooCommerce store, client websites or higher traffic, where extra storage, databases and caching headroom matter most.',
        ],
      },
    },
    {
      kind: 'steps',
      data: {
        eyebrow: 'Get Started',
        title: 'Launch Your WordPress Site in Three Steps',
        items: [
          {
            title: 'Choose your plan',
            text: 'Pick Starter for one site, or Business for a store with a free .com domain for the first year.',
          },
          {
            title: 'Pay in PKR',
            text: 'Pay through JazzCash, Easypaisa, Raast or bank transfer. No dollar card is needed.',
          },
          {
            title: 'Install or migrate',
            text: 'Install WordPress in one click from cPanel, or ask our team to migrate your existing site for free.',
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
    items: faqs,
    cta: supportLinkCta,
  },
};
