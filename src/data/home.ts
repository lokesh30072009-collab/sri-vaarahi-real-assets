export const HERO_PHRASES = [
  'YOUR LEGACY IN REAL ESTATE BEGINS HERE',
  'APPROVED OPEN PLOTS & LUXURY VILLAS',
  'TRUSTED REAL ESTATE PARTNER IN HYDERABAD',
];

export interface PortfolioCategory {
  id: string;
  title: string;
  description: string;
  variant: 'apartments' | 'villas' | 'plots';
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    id: 'cat-1',
    title: 'APARTMENTS',
    description:
      'High-rise modern gated community living with luxury, convenience, and world-class amenities in prime locations',
    variant: 'apartments',
  },
  {
    id: 'cat-2',
    title: 'LUXURY VILLAS',
    description:
      'Bespoke architectural marvels offering complete privacy, grandeur, contemporary design, and unmatched living spaces',
    variant: 'villas',
  },
  {
    id: 'cat-3',
    title: 'APPROVED OPEN PLOTS',
    description:
      'Premium plotted developments with clear titles, world-class infrastructure, and high ROI growth potential',
    variant: 'plots',
  },
];

export interface ImpactStat {
  id: string;
  target: number;
  suffix: string;
  label: string;
}

export const IMPACT_STATS: ImpactStat[] = [
  { id: 'st-1', target: 15, suffix: '+', label: 'YEARS OF EXPERIENCE' },
  { id: 'st-2', target: 1500, suffix: '+', label: 'HAPPY FAMILIES' },
  { id: 'st-3', target: 10, suffix: '+', label: 'PROJECTS COMPLETED' },
  { id: 'st-4', target: 4, suffix: '', label: 'ONGOING PROJECTS' },
];

export interface AdvantageItem {
  num: string;
  title: string;
  description: string;
}

export const ADVANTAGES: AdvantageItem[] = [
  {
    num: '01',
    title: 'Trusted Real Estate Guidance',
    description:
      'Expert support and honest advice to help you choose the right open plots, villas, and apartments with complete confidence.',
  },
  {
    num: '02',
    title: 'Verified & Premium Properties',
    description:
      'Carefully selected properties with 100% clear titles, prime locations along growth corridors, and high growth potential.',
  },
  {
    num: '03',
    title: 'Transparent & Honest Process',
    description:
      'Honest communication, complete clarity in pricing, and hassle-free assistance from initial inquiry to final registration.',
  },
  {
    num: '04',
    title: 'End-to-End Customer Support',
    description:
      'From guided site visits and loan assistance to final legal documentation, we stay with you throughout the journey.',
  },
  {
    num: '05',
    title: 'Building Trust Through Excellence',
    description:
      'We are visionaries dedicated to redefining urban living, creating spaces that elevate lifestyles with superior quality.',
  },
  {
    num: '06',
    title: 'Experienced & Dedicated Team',
    description:
      'Our team of seasoned real estate professionals brings deep market expertise and dedication to every project.',
  },
];

export const VIDEO_GALLERY_ITEMS = [
  {
    id: 'vid-1',
    title: 'ANANTA — 106-Acre Integrated Township Walkthrough',
    category: 'Open Plots',
    duration: '03:15',
    youtubeId: 'ScMzIvxBSi4',
  },
  {
    id: 'vid-2',
    title: 'Anvaya Icon City Villas — Kongara Kalan Lifestyle Tour',
    category: 'Luxury Villas',
    duration: '02:45',
    youtubeId: 'ScMzIvxBSi4',
  },
  {
    id: 'vid-3',
    title: 'Dhatri Fourth City — Kadthal Growth Corridor Overview',
    category: 'Open Plots',
    duration: '02:20',
    youtubeId: 'ScMzIvxBSi4',
  },
];
