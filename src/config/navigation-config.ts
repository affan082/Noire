import type { DepartmentSlug } from '../interfaces/CategoryInterface';

export interface NavItemConfig {
  label: string;
  to: string;
  department?: DepartmentSlug;
  hasMegaMenu?: boolean;
}

/**
 * Approved pill navbar items: Men, Women, Accessories (plus Shop All via department/dropdown).
 */
export const mainNavItems: NavItemConfig[] = [
  { label: 'Men', to: '/men', department: 'men', hasMegaMenu: true },
  { label: 'Women', to: '/women', department: 'women', hasMegaMenu: true },
  { label: 'Accessories', to: '/accessories', department: 'accessories', hasMegaMenu: true },
];

export const footerShopLinks = [
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Best Sellers', to: '/best-sellers' },
  { label: 'Sale', to: '/sale' },
  { label: 'Shop All', to: '/shop' },
];

export const footerCustomerServiceLinks = [
  { label: 'Contact Us', to: '/contact' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Size Guide', to: '/size-guide' },
  { label: 'Shipping Policy', to: '/shipping-policy' },
  { label: 'Returns Policy', to: '/returns-policy' },
];

export const footerAboutLinks = [
  { label: 'About NOIRE', to: '/about' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms' },
];
