export const productConfig = {
  filterSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '39', '40', '41', '42', '43', '44', 'One Size'],
  filterColors: [
    { name: 'Obsidian Black', hex: '#111111' },
    { name: 'Charcoal', hex: '#3a3d40' },
    { name: 'Cool Ash', hex: '#b7babf' },
    { name: 'Bone White', hex: '#f0f1f3' },
  ],
  sortOptions: [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest' },
    { value: 'best-selling', label: 'Best Selling' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating-desc', label: 'Highest Rated' },
  ],
} as const;
