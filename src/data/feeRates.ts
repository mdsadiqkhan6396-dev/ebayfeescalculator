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
    description: 'General items, Home, Collectibles & everyday goods',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.1235 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'clothing',
    label: 'Clothing, Shoes & Accessories',
    description: 'Apparel, jackets, dresses & everyday footwear',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.1235 },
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
    id: 'handbags',
    label: 'Women\'s Bags & Handbags',
    description: '15% up to $2,000, 9% over $2,000',
    tiers: [
      { upTo: 2000, rate: 0.15, storeRate: 0.13 },
      { upTo: Infinity, rate: 0.09, storeRate: 0.07 },
    ],
  },
  {
    id: 'electronics',
    label: 'Computers & Electronics',
    description: 'Laptops, Phones, Tablets & Consumer Tech',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.09 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'cameras',
    label: 'Cameras & Photo',
    description: 'DSLR bodies, lenses, drones & studio gear',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.09 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'video-games',
    label: 'Video Games & Consoles',
    description: 'Consoles, cartridges, discs & gaming gear',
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
    id: 'trading-cards',
    label: 'Trading Cards & TCG',
    description: 'Sports cards, Pokemon, graded & raw singles',
    tiers: [
      { upTo: 7500, rate: 0.1325, storeRate: 0.1235 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'coins',
    label: 'Coins & Paper Money',
    description: 'Numismatic coins, sets & collectible currency',
    tiers: [
      { upTo: 7500, rate: 0.1325, storeRate: 0.09 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'bullion',
    label: 'Bullion (Gold & Silver)',
    description: 'Bars, rounds & precious metal coins',
    tiers: [
      { upTo: 7500, rate: 0.1325, storeRate: 0.075 },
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
    id: 'guitars',
    label: 'Guitars & Basses',
    description: 'Electric, acoustic guitars, basses & gear',
    tiers: [
      { upTo: 7500, rate: 0.067, storeRate: 0.0635 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'musical',
    label: 'Musical Instruments (Other)',
    description: 'Keyboards, drums, brass & studio audio',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.10 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'art',
    label: 'Art & Antiques',
    description: 'Paintings, prints, sculptures & estate pieces',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.1235 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'toys',
    label: 'Toys & Hobbies',
    description: 'LEGO, action figures, RC & board games',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.1235 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'sporting',
    label: 'Sporting Goods',
    description: 'Golf clubs, bikes, fitness & outdoor gear',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.1235 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'home-garden',
    label: 'Home & Garden',
    description: 'Kitchen appliances, tools, decor & patio',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.1235 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'auto-parts',
    label: 'eBay Motors Parts & Accessories',
    description: 'Car parts, tires, wheels & motorcycle gear',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.1135 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'health-beauty',
    label: 'Health & Beauty',
    description: 'Skincare, fragrances, vitamins & grooming',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.1235 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
    ],
  },
  {
    id: 'pet-baby',
    label: 'Pet Supplies & Baby',
    description: 'Strollers, carriers, pet gear & accessories',
    tiers: [
      { upTo: 7500, rate: 0.136, storeRate: 0.1235 },
      { upTo: Infinity, rate: 0.0235, storeRate: 0.0235 },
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
  {
    id: 'heavy-equipment',
    label: 'Heavy Equipment',
    description: 'Commercial trucks, tractors & heavy machinery',
    tiers: [
      { upTo: 15000, rate: 0.03, storeRate: 0.025 },
      { upTo: Infinity, rate: 0.005, storeRate: 0.005 },
    ],
  },
];
