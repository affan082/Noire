export interface LookbookItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  productSlugs: string[];
}

export const mockLookbook: LookbookItem[] = [
  {
    id: 'look-1',
    title: 'LOOK 01 — CITY ARMOR',
    subtitle: 'Monolith Wool Overcoat + Tailored Wide Trouser',
    image: '/assets/banners/dept-men.jpg',
    productSlugs: ['monolith-wool-overcoat', 'tailored-wide-trouser'],
  },
  {
    id: 'look-2',
    title: 'LOOK 02 — SHARP TAILORING',
    subtitle: 'Double-Breasted Blazer + Fluid Wide-Leg Pant',
    image: '/assets/banners/dept-women.jpg',
    productSlugs: ['double-breasted-charcoal-blazer', 'fluid-wide-leg-pant'],
  },
  {
    id: 'look-3',
    title: 'LOOK 03 — STREET MONOLITH',
    subtitle: 'Heavyweight Boxy Hoodie + Monolith Low Sneaker',
    image: '/assets/products/men/men-hoodie.jpg',
    productSlugs: ['heavyweight-boxy-hoodie', 'monolith-low-sneaker'],
  },
  {
    id: 'look-4',
    title: 'LOOK 04 — CONCRETE ARCHIVE',
    subtitle: 'Sculpted Midi Dress + Structured Leather Handbag',
    image: '/assets/lookbook/look-2.svg',
    productSlugs: ['sculpted-midi-formal-dress', 'structured-leather-handbag'],
  },
];
