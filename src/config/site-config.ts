export const siteConfig = {
  currency: 'PKR' as const,
  currencySymbol: 'Rs.',
  defaultCountry: 'Pakistan',
  freeShippingThreshold: 1000,
  standardShippingFee: 250,
  expressShippingFee: 500,
  announcementText: 'Free shipping on orders over 1000 Rs',
  placeholderImage: '/assets/placeholders/noire-fallback.svg',
  paginationPageSize: 12,
  sizeSystem: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  footwearSizes: ['38', '39', '40', '41', '42', '43', '44'],
} as const;
