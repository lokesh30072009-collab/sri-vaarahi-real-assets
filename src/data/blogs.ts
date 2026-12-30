export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  publishedAt: string;
  category: string;
  readTime: string;
  excerpt: string;
  author: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'bl-1',
    slug: 'why-rrr-corridor-is-hyderabads-next-wealth-zone',
    title: 'Why the Regional Ring Road (RRR) Corridor Is Hyderabad’s Next Wealth Zone',
    publishedAt: '12 Dec 2026',
    category: 'Market Insights',
    readTime: '5 min read',
    excerpt:
      'How the proposed Regional Ring Road around Keshampet, Shadnagar, and Kadthal is transforming open-plot appreciation.',
    author: 'Sri Vaarahi Advisory Desk',
    content: [
      'Infrastructure-led corridors historically deliver the strongest multi-year returns in plotted real estate. With the proposed Regional Ring Road (RRR) linking Shadnagar, Keshampet, and Kadthal, South Hyderabad is witnessing rapid residential and logistics expansion.',
      'Integrated townships like ANANTA combine statutory DTCP & TG RERA approvals with 30+ lifestyle amenities, giving families both immediate peace of mind and long-term capital appreciation.',
      'Always verify 30-year link documents, layout permit numbers, and road connectivity before finalizing your plot.',
    ],
  },
  {
    id: 'bl-2',
    slug: 'hmda-dtcp-rera-checklist-for-open-plot-buyers',
    title: 'HMDA, DTCP & TG RERA Checklist for Open Plot Buyers in Hyderabad',
    publishedAt: '28 Nov 2026',
    category: 'Legal & Approvals',
    readTime: '4 min read',
    excerpt:
      'A practical guide to verifying clear titles, encumbrance certificates, and statutory layout approvals before booking.',
    author: 'Sri Vaarahi Legal Team',
    content: [
      'Choosing a verified property begins with checking whether the layout carries valid HMDA, DTCP, or FCDA approvals alongside an active TG RERA registration.',
      'Transparent developers share complete link documents, non-agricultural land conversion (NALA) orders, and Encumbrance Certificates upfront so buyers can obtain bank loans effortlessly.',
    ],
  },
  {
    id: 'bl-3',
    slug: 'luxury-villas-vs-open-plots-building-balanced-portfolio',
    title: 'Luxury Villas vs. Approved Open Plots: Building a Balanced Portfolio',
    publishedAt: '15 Nov 2026',
    category: 'Investment Strategy',
    readTime: '5 min read',
    excerpt:
      'Compare lifestyle-ready gated villas in Kongara Kalan with high-appreciation open plots along South Hyderabad corridors.',
    author: 'Sri Vaarahi Research',
    content: [
      'While luxury triplex villas like Anvaya Icon City Villas in Kongara Kalan offer immediate turnkey community living, approved open plots provide flexible entry budgets and strong land-value compounding.',
      'Many families pair both asset classes to balance lifestyle upgrades with generational wealth creation.',
    ],
  },
];
