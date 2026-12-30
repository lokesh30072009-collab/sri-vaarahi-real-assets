export interface ProjectDetail {
  slug: string;
  name: string;
  subtitle: string;
  category: 'Open Plots' | 'Luxury Villas';
  location: string;
  approval: string;
  extent: string;
  priceLabel: string;
  shortDesc: string;
  highlights: string[];
  locationHighlights: string[];
  amenities: string[];
  variant: 'ananta' | 'greenfields' | 'dhatri' | 'anvaya';
}

export const SHOWCASE_PROJECTS = [
  {
    id: 'sh-1',
    name: 'ANANTA',
    description:
      'A 106-acre integrated township in Keshampet-Shadnagar along the proposed RRR corridor, featuring 30+ curated lifestyle amenities',
    href: '/projects/ananta',
    variant: 'ananta' as const,
  },
  {
    id: 'sh-2',
    name: 'GREEN FIELDS PHASE 3',
    description:
      'A premium destination where connectivity, comfort, and investment align perfectly',
    href: '/projects/greenfields_phase3',
    variant: 'greenfields' as const,
  },
];

export const PROJECTS_DATA: ProjectDetail[] = [
  {
    slug: 'ananta',
    name: 'ANANTA',
    subtitle: '106-Acre Integrated Plotted Township',
    category: 'Open Plots',
    location: 'Keshampet – Shadnagar (Proposed RRR Corridor)',
    approval: 'DTCP & TG RERA Approved',
    extent: '106 Acres • 165 – 400 Sq. Yds',
    priceLabel: '₹16,500 / Sq. Yd',
    shortDesc:
      'A 106-acre integrated township in Keshampet-Shadnagar along the proposed RRR corridor, featuring 30+ curated lifestyle amenities.',
    highlights: [
      '100% clear title with 30-year link documents',
      'Grand entrance arch with 24/7 security & CCTV',
      '60-ft, 40-ft & 33-ft blacktop internal roads',
      'Underground electricity & water supply pipelines',
    ],
    locationHighlights: [
      'Along the proposed Regional Ring Road (RRR) corridor',
      '15 mins to Shadnagar Town & NH-44 Bangalore Highway',
      '25 mins to Pharma City & Electronics Hub',
      '35 mins to Rajiv Gandhi International Airport, Shamshabad',
    ],
    amenities: [
      'Clubhouse & Swimming Pool',
      'Landscaped Central Parks',
      'Jogging & Cycling Tracks',
      'Children’s Play Area',
      'Rainwater Harvesting Pits',
      '24/7 Solar Street Lighting',
    ],
    variant: 'ananta',
  },
  {
    slug: 'greenfields_phase3',
    name: 'GREEN FIELDS PHASE-III',
    subtitle: 'Luxury Living & Premium Open Plots',
    category: 'Open Plots',
    location: 'Maheshwaram – Srisailam Highway Corridor',
    approval: 'HMDA & TG RERA Approved',
    extent: '42 Acres • 165 – 350 Sq. Yds',
    priceLabel: '₹19,500 / Sq. Yd',
    shortDesc:
      'A premium destination where connectivity, comfort, and investment align perfectly in South Hyderabad’s fastest-growing belt.',
    highlights: [
      'HMDA & RERA compliant gated community',
      '100% Vaastu-compliant East & North facing plots',
      'Avenue plantation with drip irrigation',
      'Spot registration & leading bank loan approvals',
    ],
    locationHighlights: [
      '10 mins to Maheshwaram IT & Hardware Park',
      '15 mins to Outer Ring Road (ORR Exit 14)',
      '20 mins to Shamshabad International Airport',
      'Close to international schools & universities',
    ],
    amenities: [
      'Designer Entrance Gate',
      'Underground Drainage System',
      'Overhead Water Tank',
      'Avenue Tree Canopy',
      'Senior Citizen Seating Zone',
      'Compound Wall Around Layout',
    ],
    variant: 'greenfields',
  },
  {
    slug: 'dhatri_fourth_city',
    name: 'DHATRI FOURTH CITY',
    subtitle: 'FCDA & TG RERA Approved Open Plots',
    category: 'Open Plots',
    location: 'Kadthal – Srisailam Highway, South Hyderabad',
    approval: 'FCDA & TG RERA Approved',
    extent: '35 Acres • 150 – 330 Sq. Yds',
    priceLabel: '₹14,900 / Sq. Yd',
    shortDesc:
      'Thoughtfully planned open plots in Kadthal adjacent to the Fourth City / Future City growth corridor.',
    highlights: [
      'FCDA & TG RERA approved layout',
      '40-ft & 30-ft wide BT roads',
      'Stormwater drains & rainwater harvesting',
      'Clear boundary demarcation for every plot',
    ],
    locationHighlights: [
      '5 mins to NH-765 Srisailam Highway',
      '12 mins to Future City & Skill University Corridor',
      '20 mins to Regional Ring Road Alignment',
      '35 mins to Outer Ring Road Tukkuguda Exit',
    ],
    amenities: [
      '24/7 Guarded Security',
      'Landscaped Park & Yoga Deck',
      'LED Street Lighting',
      'Underground Water Grid',
    ],
    variant: 'dhatri',
  },
];

export const ANVAYA_VILLAS = {
  name: 'ANVAYA ICON CITY VILLAS',
  location: 'Kongara Kalan, Hyderabad',
  approval: 'HMDA & TG RERA Approved',
  extent: '3 & 4 BHK Triplex Luxury Villas • 240 – 360 Sq. Yds',
  priceLabel: 'Starting ₹2.15 Cr*',
  legacy:
    'Designed for discerning families seeking architectural grandeur, private landscaped courts, and seamless connectivity to South Hyderabad’s IT & Aerospace corridors.',
  villaTypes: [
    {
      name: 'East-Facing Triplex Villa',
      plotArea: '240 Sq. Yds',
      builtUp: '3,250 Sq. Ft',
      config: '4 BHK + Home Theatre + Terrace Lounge',
      price: '₹2.15 Cr*',
    },
    {
      name: 'West-Facing Signature Villa',
      plotArea: '300 Sq. Yds',
      builtUp: '3,850 Sq. Ft',
      config: '4 BHK + Private Lawn + Lift Provision',
      price: '₹2.65 Cr*',
    },
    {
      name: 'Corner Grandeur Estate',
      plotArea: '360 Sq. Yds',
      builtUp: '4,400 Sq. Ft',
      config: '4 BHK + Study + Double-Height Living',
      price: '₹3.10 Cr*',
    },
  ],
  amenities: [
    '25,000 Sq. Ft Designer Clubhouse',
    'Temperature-Controlled Swimming Pool',
    'Indoor Badminton & Squash Courts',
    'EV Charging & Solar Rooftop Ready',
    '3-Tier Smart Security & Boom Barriers',
    '40-ft & 60-ft Landscaped Avenues',
  ],
};
