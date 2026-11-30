import type { IconName } from '../components/ui/Icon';

export interface SeoData {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  schema: unknown[];
}

export interface Cta {
  label: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'on-dark';
}

export interface HeroData {
  eyebrow?: string;
  /** Seasonal campaign styling for the hero (e.g. 'blackfriday' renders the orange sale badge). */
  campaign?: 'blackfriday';
  title: string;
  subtitle?: string;
  priceFrom?: number;
  priceRegular?: number;
  priceSuffix?: string;
  ticks?: string[];
  chips?: { icon: IconName; label: string }[];
  primaryCta?: Cta;
  secondaryCta?: Cta;
  image: { src: string; alt: string };
  showDomainSearch?: boolean;
  /** Helper line above the domain search form (legacy pages word it differently). */
  searchLabel?: string;
  /** When set, the hero shows a full-width search band (form + TLD price pills)
      above the grid instead of the in-column search form. */
  tldPills?: {
    tld: string;
    price: string;
    period: string;
    /** Discounted price shown in place of `price` (regular price is struck through). */
    promoPrice?: string;
    /** Promo code shown in the hero promo strip with a copy button. */
    promoCode?: string;
  }[];
  variant?: 'light' | 'dark';
  /** When the hero image has a transparent background, the media frame goes
      borderless so the image blends into the section instead of sitting in a box. */
  transparentImage?: boolean;
}

export interface HostingType {
  icon: IconName;
  title: string;
  description: string;
  href: string;
  popular?: boolean;
}

/** One card on the Black Friday deals grid. Only real discounts get a badge;
    regular-price products (VPS, Cloud) show their price with no badge. */
export interface DealCard {
  icon: IconName;
  /** Discount badge (e.g. '50% OFF'); omit for regular-price cards. */
  badge?: string;
  /** Featured card (lighter dark background on black sections). */
  featured?: boolean;
  title: string;
  description: string;
  /** Sale price, e.g. 'Rs 4,999'. */
  price: string;
  /** Regular price shown struck through next to the sale price. */
  wasPrice?: string;
  /** Billing period shown after the price, e.g. '/year'. */
  period: string;
  features: string[];
  ctaLabel: string;
  href: string;
}

export interface PlanSpec {
  value: string;
  label: string;
  /** Renders the row as a highlighted offer row (e.g. a free domain). */
  highlight?: boolean;
  /** False renders the row muted with a close icon (feature not included). */
  included?: boolean;
}

export type BillingPeriod = 'yearly' | 'monthly' | 'one-time';

export interface Plan {
  name: string;
  tagline: string;
  price: number;
  /** When set, the card shows this regular price struck through before the current price. */
  wasPrice?: number;
  /** Small label shown before the price (e.g. 'Starting at'). */
  pricePrefix?: string;
  /** When set, this text replaces the formatted price entirely (e.g. 'Contact Us'). */
  priceLabel?: string;
  billing: BillingPeriod;
  note: string;
  ctaHref: string;
  ctaLabel?: string;
  popular?: boolean;
  badge?: string;
  specs: PlanSpec[];
  more: string[];
}

export interface PlanSectionData {
  eyebrow: string;
  title: string;
  subtitle: string;
  note?: string;
  plans: Plan[];
}

export interface Feature {
  icon: IconName;
  title: string;
  /** Omitted by icon-only strips, where the legacy page has no supporting line. */
  text?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface CtaBandData {
  title: string;
  text: string;
  primary: Cta;
  secondary?: Cta;
}

export interface TrustItem {
  icon: IconName;
  title: string;
  text: string;
}

export interface SplitSectionData {
  eyebrow?: string;
  title: string;
  text: string;
  points: string[];
  icon?: IconName;
  image: { src: string; alt: string };
  reverse?: boolean;
  tone?: 'default' | 'mint';
}

export interface ComparisonSectionData {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export interface StepsSectionData {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: { title: string; text: string }[];
}

export interface ProseSectionData {
  eyebrow?: string;
  title: string;
  paragraphs: string[];
  tone?: 'default' | 'mint';
}

export interface GroupsSectionData {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  groups: { title: string; items: string[] }[];
}

export interface SpecsSectionData {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  rows: { label: string; value: string }[];
}

export interface TldTableSectionData {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  columns: string[];
  rows: { tld: string; values: string[] }[];
}

export interface BulkFormSectionData {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  mode: 'register' | 'transfer';
  /** Explanatory notes shown under the form (legacy page copy). */
  notes?: string[];
}

export type ProductSection =
  | { kind: 'split'; data: SplitSectionData }
  | {
      kind: 'features';
      eyebrow?: string;
      title: string;
      subtitle?: string;
      features: Feature[];
      tone?: 'default' | 'mint';
    }
  | { kind: 'comparison'; data: ComparisonSectionData }
  | { kind: 'steps'; data: StepsSectionData }
  | { kind: 'specs'; data: SpecsSectionData }
  | { kind: 'groups'; data: GroupsSectionData }
  | { kind: 'prose'; data: ProseSectionData }
  | { kind: 'tld-table'; data: TldTableSectionData }
  | { kind: 'bulk-form'; data: BulkFormSectionData };

export interface FaqSectionData {
  title: string;
  subtitle?: string;
  items: FaqItem[];
  cta?: Cta;
}

/** A run of article copy: plain text, an inline link, emphasis or inline code. */
export interface ArticleInline {
  text: string;
  href?: string;
  strong?: boolean;
  code?: boolean;
}

/** One block of article body copy; the article renderer owns the markup. */
export type ArticleBlock =
  | { kind: 'heading'; level: 2 | 3 | 4; text: string }
  | { kind: 'paragraph'; content: ArticleInline[] }
  | { kind: 'list'; ordered: boolean; items: ArticleInline[][] }
  | { kind: 'table'; head: ArticleInline[][]; rows: ArticleInline[][][] };

/** Marketing, guide, legal and policy pages that are pure long-form copy. */
export interface ContentPageData {
  seo: SeoData;
  /** Output filename, used for the header's active navigation state. */
  output: string;
  title: string;
  lead?: ArticleInline[];
  blocks: ArticleBlock[];
  faq?: { title?: string; items: FaqItem[] };
  /** Closing call to action; some legacy pages have a second button next to it. */
  cta?: { content: ArticleInline[]; cta: Cta; secondary?: Cta };
}

/** Everything a blog post needs; BlogPostPage owns the layout. */
export interface BlogPostData {
  slug: string;
  title: string;
  h1: string;
  breadcrumb: string;
  category: string;
  author: string;
  date: string;
  dateISO: string;
  readTime: string;
  hero: { src: string; alt: string };
  answer: ArticleInline[];
  blocks: ArticleBlock[];
  cta: { content: ArticleInline[]; cta: Cta };
  faq: FaqItem[];
  seo: SeoData;
}

export interface BlogCardData {
  href: string;
  category: string;
  title: string;
  description: string;
  meta: string;
  ctaLabel: string;
  image?: string;
}

export interface BlogIndexData {
  title: string;
  intro: string;
  hero: { src: string; alt: string };
  categories: string[];
  cards: BlogCardData[];
  seo: SeoData;
}

/** Everything a product page needs; the ProductPage template owns the layout. */
export interface ProductPageData {
  seo: SeoData;
  hero: HeroData;
  /** Omitted on domain pages that have no hosting plan grid. */
  plans?: PlanSectionData;
  sections: ProductSection[];
  cta: CtaBandData;
  /** Omitted on pages that have no FAQ section. */
  faq?: FaqSectionData;
}
