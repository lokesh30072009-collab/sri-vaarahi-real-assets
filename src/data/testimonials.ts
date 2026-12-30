export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'tm-1',
    name: 'Bekkam Bhagath Sain',
    location: 'CSK Skyscape',
    quote:
      'Ravindra is a realtor made from hard work and passion. Irrespective of market fluctuations he stands strong with motivation. He can be trusted for his recommendations for lands in and around Hyderabad.',
    rating: 5,
  },
  {
    id: 'tm-2',
    name: 'Santhosh Reddy',
    location: 'New York, USA',
    quote:
      'I came to India with the intention of investing in property and met with a SRI VAARAHI representative who was very helpful in explaining ANANTA and helped me book a plot.',
    rating: 5,
  },
  {
    id: 'tm-3',
    name: 'Kumar Naidu',
    location: 'Meerpet, Hyderabad',
    quote:
      'The best thing about SRI VAARAHI is its honesty and communication. My questions were all answered in detail. We were looking for a best investment in ANANTA and chose SRI VAARAHI.',
    rating: 5,
  },
  {
    id: 'tm-4',
    name: 'Sridhar Bellamkonda',
    location: 'CSK Skyscape',
    quote:
      'Ravindra Katravath is a fair and gentle man. In real estate, many salespersons give exaggerated stories, but Ravindra always shares facts with complete honesty. He genuinely recommends the best options for his clients.',
    rating: 5,
  },
];
