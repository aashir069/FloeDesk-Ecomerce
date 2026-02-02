export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  priceRange: string;
  sku: string;
  category: string;
  categorySlug: string;
  images: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isNew?: boolean;
  isSale?: boolean;
  isEco?: boolean;
  minOrderQty: number;
  leadTime: string;
  materials: string[];
  sizes: { name: string; dimensions: string; price: number }[];
  colors: { name: string; hex: string }[];
  features: string[];
  pricingTiers: { minQty: number; maxQty: number | null; pricePerUnit: number }[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Mailer Boxes',
    slug: 'mailer-boxes',
    description: 'Custom branded mailer boxes for shipping and packaging',
    image: 'https://images.unsplash.com/photo-1607166452427-7e4477f53a42?w=600&auto=format&fit=crop',
    productCount: 24,
  },
  {
    id: 'cat-2',
    name: 'Rigid Boxes',
    slug: 'rigid-boxes',
    description: 'Premium rigid boxes for luxury products',
    image: 'https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=600&auto=format&fit=crop',
    productCount: 18,
  },
  {
    id: 'cat-3',
    name: 'Tuck Boxes',
    slug: 'tuck-boxes',
    description: 'Versatile tuck-end boxes for retail packaging',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop',
    productCount: 32,
  },
  {
    id: 'cat-4',
    name: 'Labels & Stickers',
    slug: 'labels-stickers',
    description: 'Custom labels and stickers for branding',
    image: 'https://images.unsplash.com/photo-1586339949916-3e9457bef6d3?w=600&auto=format&fit=crop',
    productCount: 45,
  },
  {
    id: 'cat-5',
    name: 'Mylar Bags',
    slug: 'mylar-bags',
    description: 'Protective mylar bags and pouches',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop',
    productCount: 28,
  },
  {
    id: 'cat-6',
    name: 'Display Boxes',
    slug: 'display-boxes',
    description: 'Eye-catching display packaging solutions',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop',
    productCount: 15,
  },
  {
    id: 'cat-7',
    name: 'Shipping Supplies',
    slug: 'shipping-supplies',
    description: 'Essential shipping and packing materials',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop',
    productCount: 42,
  },
  {
    id: 'cat-8',
    name: 'Eco-Friendly',
    slug: 'eco-friendly',
    description: 'Sustainable and recyclable packaging options',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&auto=format&fit=crop',
    productCount: 35,
  },
];

export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Premium Kraft Mailer Box',
    slug: 'premium-kraft-mailer-box',
    description: 'Our Premium Kraft Mailer Boxes are the perfect blend of durability and eco-consciousness. Made from 100% recycled kraft paper, these boxes feature a natural brown finish that appeals to environmentally aware consumers. The sturdy corrugated construction ensures your products arrive safely while presenting a professional, sustainable image.',
    shortDescription: 'Eco-friendly kraft mailer boxes with sturdy corrugated construction',
    price: 2.49,
    priceRange: '$2.49 - $4.99',
    sku: 'FD-MBK-001',
    category: 'Mailer Boxes',
    categorySlug: 'mailer-boxes',
    images: [
      'https://images.unsplash.com/photo-1607166452427-7e4477f53a42?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop',
    ],
    rating: 4.8,
    reviewCount: 124,
    inStock: true,
    isNew: true,
    isEco: true,
    minOrderQty: 50,
    leadTime: '5-7 business days',
    materials: ['Kraft Paper', 'Corrugated Cardboard'],
    sizes: [
      { name: 'Small', dimensions: '6" x 4" x 2"', price: 2.49 },
      { name: 'Medium', dimensions: '10" x 8" x 4"', price: 3.49 },
      { name: 'Large', dimensions: '14" x 10" x 6"', price: 4.99 },
    ],
    colors: [
      { name: 'Natural Kraft', hex: '#C4A77D' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Black', hex: '#1A1A1A' },
    ],
    features: [
      '100% recyclable materials',
      'Custom printing available',
      'Self-locking tabs',
      'Tear-strip opening',
      'Moisture resistant',
    ],
    pricingTiers: [
      { minQty: 50, maxQty: 99, pricePerUnit: 2.49 },
      { minQty: 100, maxQty: 249, pricePerUnit: 2.19 },
      { minQty: 250, maxQty: 499, pricePerUnit: 1.89 },
      { minQty: 500, maxQty: null, pricePerUnit: 1.59 },
    ],
  },
  {
    id: 'prod-2',
    name: 'Luxury Rigid Gift Box',
    slug: 'luxury-rigid-gift-box',
    description: 'Elevate your product presentation with our Luxury Rigid Gift Boxes. These premium boxes feature a magnetic closure for a sophisticated unboxing experience. Perfect for jewelry, cosmetics, and high-end retail products. Available in a variety of finishes including matte, gloss, and soft-touch.',
    shortDescription: 'Premium rigid boxes with magnetic closure for luxury products',
    price: 8.99,
    priceRange: '$8.99 - $24.99',
    sku: 'FD-RGB-001',
    category: 'Rigid Boxes',
    categorySlug: 'rigid-boxes',
    images: [
      'https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop',
    ],
    rating: 4.9,
    reviewCount: 89,
    inStock: true,
    minOrderQty: 25,
    leadTime: '7-10 business days',
    materials: ['Rigid Board', 'Premium Paper Wrap'],
    sizes: [
      { name: 'Small', dimensions: '5" x 5" x 2"', price: 8.99 },
      { name: 'Medium', dimensions: '8" x 8" x 3"', price: 14.99 },
      { name: 'Large', dimensions: '12" x 12" x 4"', price: 24.99 },
    ],
    colors: [
      { name: 'Matte Black', hex: '#1A1A1A' },
      { name: 'Pearl White', hex: '#F5F5F5' },
      { name: 'Navy Blue', hex: '#1A365D' },
      { name: 'Burgundy', hex: '#722F37' },
    ],
    features: [
      'Magnetic closure',
      'Premium rigid construction',
      'Custom inserts available',
      'Foil stamping options',
      'Ribbon pull tab',
    ],
    pricingTiers: [
      { minQty: 25, maxQty: 49, pricePerUnit: 8.99 },
      { minQty: 50, maxQty: 99, pricePerUnit: 7.99 },
      { minQty: 100, maxQty: 249, pricePerUnit: 6.99 },
      { minQty: 250, maxQty: null, pricePerUnit: 5.99 },
    ],
  },
  {
    id: 'prod-3',
    name: 'Custom Tuck End Box',
    slug: 'custom-tuck-end-box',
    description: 'Versatile and cost-effective, our Custom Tuck End Boxes are ideal for retail packaging. The convenient tuck-end closure provides easy access while keeping products secure. Perfect for cosmetics, food products, electronics, and more.',
    shortDescription: 'Versatile tuck-end boxes perfect for retail packaging',
    price: 1.99,
    priceRange: '$1.99 - $5.99',
    sku: 'FD-TEB-001',
    category: 'Tuck Boxes',
    categorySlug: 'tuck-boxes',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1607166452427-7e4477f53a42?w=800&auto=format&fit=crop',
    ],
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    isSale: true,
    minOrderQty: 100,
    leadTime: '5-7 business days',
    materials: ['SBS Paperboard', 'Kraft Board'],
    sizes: [
      { name: 'Small', dimensions: '3" x 3" x 5"', price: 1.99 },
      { name: 'Medium', dimensions: '5" x 5" x 8"', price: 3.49 },
      { name: 'Large', dimensions: '8" x 8" x 12"', price: 5.99 },
    ],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Kraft', hex: '#C4A77D' },
      { name: 'Custom Print', hex: '#0D7377' },
    ],
    features: [
      'Full color printing',
      'Window cut-out options',
      'Food-safe coatings',
      'Easy assembly',
      'Hang tab option',
    ],
    pricingTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 1.99 },
      { minQty: 250, maxQty: 499, pricePerUnit: 1.69 },
      { minQty: 500, maxQty: 999, pricePerUnit: 1.39 },
      { minQty: 1000, maxQty: null, pricePerUnit: 1.09 },
    ],
  },
  {
    id: 'prod-4',
    name: 'Custom Die-Cut Stickers',
    slug: 'custom-die-cut-stickers',
    description: 'Make your brand stand out with our Custom Die-Cut Stickers. Precision-cut to any shape, these high-quality vinyl stickers are perfect for product labels, promotional materials, and brand merchandise. Weather-resistant and durable.',
    shortDescription: 'High-quality die-cut vinyl stickers for branding',
    price: 0.49,
    priceRange: '$0.49 - $1.99',
    sku: 'FD-DCS-001',
    category: 'Labels & Stickers',
    categorySlug: 'labels-stickers',
    images: [
      'https://images.unsplash.com/photo-1586339949916-3e9457bef6d3?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&auto=format&fit=crop',
    ],
    rating: 4.6,
    reviewCount: 234,
    inStock: true,
    isNew: true,
    minOrderQty: 100,
    leadTime: '3-5 business days',
    materials: ['Premium Vinyl', 'Paper'],
    sizes: [
      { name: '2" x 2"', dimensions: '2" x 2"', price: 0.49 },
      { name: '3" x 3"', dimensions: '3" x 3"', price: 0.79 },
      { name: '4" x 4"', dimensions: '4" x 4"', price: 1.29 },
      { name: '5" x 5"', dimensions: '5" x 5"', price: 1.99 },
    ],
    colors: [
      { name: 'Full Color', hex: '#0D7377' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Clear', hex: '#E8E8E8' },
    ],
    features: [
      'Die-cut to any shape',
      'Waterproof vinyl',
      'UV resistant',
      'Easy peel backing',
      'Indoor/outdoor use',
    ],
    pricingTiers: [
      { minQty: 100, maxQty: 249, pricePerUnit: 0.49 },
      { minQty: 250, maxQty: 499, pricePerUnit: 0.39 },
      { minQty: 500, maxQty: 999, pricePerUnit: 0.29 },
      { minQty: 1000, maxQty: null, pricePerUnit: 0.19 },
    ],
  },
  {
    id: 'prod-5',
    name: 'Stand-Up Mylar Pouch',
    slug: 'stand-up-mylar-pouch',
    description: 'Our Stand-Up Mylar Pouches combine excellent barrier properties with eye-catching shelf presence. Perfect for food products, supplements, and cannabis packaging. Features a resealable zipper for product freshness.',
    shortDescription: 'Barrier pouches with resealable zipper for freshness',
    price: 0.89,
    priceRange: '$0.89 - $2.49',
    sku: 'FD-SMP-001',
    category: 'Mylar Bags',
    categorySlug: 'mylar-bags',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop',
    ],
    rating: 4.7,
    reviewCount: 178,
    inStock: true,
    isEco: true,
    minOrderQty: 250,
    leadTime: '7-10 business days',
    materials: ['Mylar', 'Kraft Paper Laminate'],
    sizes: [
      { name: '1 oz', dimensions: '4" x 6"', price: 0.89 },
      { name: '2 oz', dimensions: '5" x 8"', price: 1.19 },
      { name: '4 oz', dimensions: '6" x 10"', price: 1.79 },
      { name: '8 oz', dimensions: '8" x 12"', price: 2.49 },
    ],
    colors: [
      { name: 'Clear/Kraft', hex: '#C4A77D' },
      { name: 'Matte Black', hex: '#1A1A1A' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    features: [
      'Resealable zipper',
      'Excellent barrier properties',
      'FDA approved materials',
      'Tear notch',
      'Hang hole option',
    ],
    pricingTiers: [
      { minQty: 250, maxQty: 499, pricePerUnit: 0.89 },
      { minQty: 500, maxQty: 999, pricePerUnit: 0.69 },
      { minQty: 1000, maxQty: 2499, pricePerUnit: 0.49 },
      { minQty: 2500, maxQty: null, pricePerUnit: 0.39 },
    ],
  },
  {
    id: 'prod-6',
    name: 'Counter Display Box',
    slug: 'counter-display-box',
    description: 'Maximize point-of-sale visibility with our Counter Display Boxes. Pre-assembled and ready to fill, these displays are perfect for impulse purchases. Fully customizable with your branding and graphics.',
    shortDescription: 'Point-of-sale display boxes for retail environments',
    price: 4.99,
    priceRange: '$4.99 - $12.99',
    sku: 'FD-CDB-001',
    category: 'Display Boxes',
    categorySlug: 'display-boxes',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop',
    ],
    rating: 4.5,
    reviewCount: 67,
    inStock: true,
    minOrderQty: 50,
    leadTime: '7-10 business days',
    materials: ['Corrugated Cardboard', 'SBS Board'],
    sizes: [
      { name: 'Small', dimensions: '8" x 6" x 8"', price: 4.99 },
      { name: 'Medium', dimensions: '12" x 8" x 12"', price: 7.99 },
      { name: 'Large', dimensions: '16" x 10" x 16"', price: 12.99 },
    ],
    colors: [
      { name: 'Full Color Print', hex: '#0D7377' },
      { name: 'Kraft', hex: '#C4A77D' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    features: [
      'Pre-assembled option',
      'Full color printing',
      'Custom die-cut shapes',
      'Product dividers',
      'Header card option',
    ],
    pricingTiers: [
      { minQty: 50, maxQty: 99, pricePerUnit: 4.99 },
      { minQty: 100, maxQty: 249, pricePerUnit: 4.49 },
      { minQty: 250, maxQty: 499, pricePerUnit: 3.99 },
      { minQty: 500, maxQty: null, pricePerUnit: 3.49 },
    ],
  },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((p) => p.slug === slug);
};

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter((p) => p.categorySlug === categorySlug);
};

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find((c) => c.slug === slug);
};

export const getFeaturedProducts = (count: number = 6): Product[] => {
  return products.slice(0, count);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery)
  );
};
