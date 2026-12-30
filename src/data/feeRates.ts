export interface FeeTier {
  upTo: number;
  rate: number;
  storeRate: number;
}

export interface CategoryFee {
  id: string;
  label: string;
  description: string;
  tiers: FeeTier[];
  /** Per-order fee threshold: eBay charges $0.30 if total <= $10, else $0.40 */
  perOrderFeeLow?: number;
  perOrderFeeHigh?: number;
}

export const DEFAULT_PER_ORDER_LOW = 0.3;
export const DEFAULT_PER_ORDER_HIGH = 0.4;
export const INTERNATIONAL_SURCHARGE = 0.0165;
export const BELOW_STANDARD_SURCHARGE = 0.06;
export const TOP_RATED_DISCOUNT = 0.1;

export const CATEGORIES: CategoryFee[] = [
  {
    id: 'most',
    label: 'Most Categories',
    description: 'Home, Clothing, Toys, Collectibles & everyday items',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.1235 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'electronics',
    label: 'Computers & Electronics',
    description: 'Laptops, Phones, Audio, Cameras & Accessories',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.09 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'books',
    label: 'Books, Movies & Music',
    description: 'Books, DVDs, Blu-ray, Vinyl Records & CDs',
    tiers: [
      { upTo: 7500, rate: 0.153, storeRate: 0.1495 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'sneakers',
    label: 'Athletic Shoes (Sneakers)',
    description: '8% on $150+ items, 13.6% under $150',
    tiers: [
      { upTo: 150, rate: 0.136, storeRate: 0.136 },
      { upTo: Infinity, rate: 0.08, storeRate: 0.08 },
    ],
  },
  {
    id: 'trading-cards',
    label: 'Trading Cards',
    description: 'Sports cards, TCG, graded & raw singles',
    tiers: [
      { upTo: 7500, rate: 0.1325, storeRate: 0.1235 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'guitars',
    label: 'Guitars & Basses',
    description: 'Electric, acoustic guitars, basses & gear',
    tiers: [
      { upTo: 7500, rate: 0.067, storeRate: 0.0635 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'watches',
    label: 'Watches, Parts & Accessories',
    description: 'Tiered: 15% up to $1k, 6.5% to $7.5k, 3% above',
    tiers: [
      { upTo: 1000, rate: 0.15, storeRate: 0.125 },
      { upTo: 7500, rate: 0.065, storeRate: 0.04 },
      { upTo: Infinity, rate: 0.03, storeRate: 0.03 },
    ],
  },
  {
    id: 'jewelry',
    label: 'Jewelry & Gemstones',
    description: '15% up to $5,000, 9% over $5,000',
    tiers: [
      { upTo: 5000, rate: 0.15, storeRate: 0.13 },
      { upTo: Infinity, rate: 0.09, storeRate: 0.07 },
    ],
  },
  {
    id: 'heavy-equipment',
    label: 'Heavy Equipment',
    description: 'Commercial trucks, tractors & heavy machinery',
    tiers: [
      { upTo: 15000, rate: 0.03, storeRate: 0.025 },
      { upTo: Infinity, rate: 0.005, storeRate: 0.005 },
    ],
  },
  {
    id: 'business-industrial',
    label: 'Business & Industrial',
    description: 'Tools, office supplies & restaurant equipment',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.1235 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
];
