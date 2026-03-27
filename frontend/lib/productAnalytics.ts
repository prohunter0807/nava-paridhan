export interface ProductAnalytics {
  productId: string;
  views: number;
  cartAdds: number;
  purchases: number;
  wishlistAdds: number;
  lastViewed: string;
  score: number; // Calculated popularity score
}

const ANALYTICS_KEY = 'nava_paridhan_analytics';

export const ProductAnalytics = {
  // Get analytics for a product
  get(productId: string): ProductAnalytics {
    if (typeof window === 'undefined') {
      return this.createDefault(productId);
    }

    const allAnalytics = this.getAll();
    return allAnalytics[productId] || this.createDefault(productId);
  },

  // Get all analytics
  getAll(): Record<string, ProductAnalytics> {
    if (typeof window === 'undefined') return {};

    try {
      const data = localStorage.getItem(ANALYTICS_KEY);
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  },

  // Save analytics
  save(productId: string, analytics: ProductAnalytics) {
    if (typeof window === 'undefined') return;

    const allAnalytics = this.getAll();
    allAnalytics[productId] = {
      ...analytics,
      score: this.calculateScore(analytics),
    };
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(allAnalytics));
  },

  // Track product view
  trackView(productId: string) {
    const analytics = this.get(productId);
    analytics.views += 1;
    analytics.lastViewed = new Date().toISOString();
    this.save(productId, analytics);
  },

  // Track add to cart
  trackCartAdd(productId: string) {
    const analytics = this.get(productId);
    analytics.cartAdds += 1;
    this.save(productId, analytics);
  },

  // Track purchase
  trackPurchase(productId: string) {
    const analytics = this.get(productId);
    analytics.purchases += 1;
    this.save(productId, analytics);
  },

  // Track wishlist add
  trackWishlistAdd(productId: string) {
    const analytics = this.get(productId);
    analytics.wishlistAdds += 1;
    this.save(productId, analytics);
  },

  // Calculate popularity score
  calculateScore(analytics: ProductAnalytics): number {
    // Weighted scoring system
    const viewWeight = 1;
    const cartWeight = 5;
    const purchaseWeight = 10;
    const wishlistWeight = 3;

    // Time decay (products viewed recently get bonus)
    const daysSinceView = analytics.lastViewed
      ? (Date.now() - new Date(analytics.lastViewed).getTime()) / (1000 * 60 * 60 * 24)
      : 999;
    const recencyBonus = Math.max(0, 10 - daysSinceView);

    return (
      analytics.views * viewWeight +
      analytics.cartAdds * cartWeight +
      analytics.purchases * purchaseWeight +
      analytics.wishlistAdds * wishlistWeight +
      recencyBonus
    );
  },

  // Get top products by score
  getTopProducts(limit: number = 10): string[] {
    const allAnalytics = this.getAll();
    return Object.entries(allAnalytics)
      .sort(([, a], [, b]) => b.score - a.score)
      .slice(0, limit)
      .map(([productId]) => productId);
  },

  // Create default analytics
  createDefault(productId: string): ProductAnalytics {
    return {
      productId,
      views: 0,
      cartAdds: 0,
      purchases: 0,
      wishlistAdds: 0,
      lastViewed: new Date().toISOString(),
      score: 0,
    };
  },
};