const WISHLIST_STORAGE_KEY = 'noire_mock_wishlist_v1';
const WISHLIST_COLORS_KEY = 'noire_mock_wishlist_colors_v1';

/** [PENDING] Replace localStorage adapter with backend Wishlist API */
export const wishlistService = {
  load(): string[] {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  },
  save(productIds: string[]): void {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(productIds));
    } catch {
      // Ignore
    }
  },
  loadColors(): Record<string, string> {
    try {
      const raw = localStorage.getItem(WISHLIST_COLORS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  },
  saveColors(colors: Record<string, string>): void {
    try {
      localStorage.setItem(WISHLIST_COLORS_KEY, JSON.stringify(colors));
    } catch {
      // Ignore
    }
  },
};