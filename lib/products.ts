export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageEmoji: string;
};

export const products: Product[] = [
  {
    id: 'precision-kit',
    name: 'Precision Starter Kit',
    description: 'Entry bundle for controlled, repeatable sessions with a clean premium presentation.',
    price: 5900,
    imageEmoji: '🧪',
  },
  {
    id: 'glass-system',
    name: 'Modular Glass System',
    description: 'Stackable modular hardware package built for flexibility, maintenance, and display appeal.',
    price: 12900,
    imageEmoji: '🔷',
  },
  {
    id: 'clinic-bundle',
    name: 'Clinic Bundle',
    description: 'Higher-ticket bundle with premium positioning for events, gifting, or curated retail drops.',
    price: 24900,
    imageEmoji: '⚙️',
  },
];

export const productMap = new Map(products.map((product) => [product.id, product]));
