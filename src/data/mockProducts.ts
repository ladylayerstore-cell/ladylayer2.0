// Mock Products Data - Used for development
// Images are loaded from public/products/ folder
// In production, you can switch to Supabase if needed

export interface MockProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory?: string;
  images: string[];
  colors: { name: string; value: string; image?: string }[];
  sizes: string[];
  features: string[];
  stock: number;
  isNew: boolean;
  isBestseller: boolean;
}

export const mockProducts: MockProduct[] = [
  {
    id: 'midnight-lace-pushup',
    name: 'The Midnight Lace Plunge Push-Up',
    description: 'Experience ultimate comfort and support with our Midnight Lace Plunge Push-Up bra. Featuring delicate lace detailing, this push-up bra enhances your natural curves while providing all-day comfort. Perfect for everyday wear or special occasions.',
    price: 49.99,
    originalPrice: 59.99,
    category: 'Bras',
    subcategory: 'Push-Up',
    images: [
      '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Black.png',
      '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Blue.png',
      '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Light Peach.png',
      '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Maroon.png',
      '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Purple.png',
      '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Red.png',
      '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Royal Blue.png'
    ],
    colors: [
      { name: 'Black', value: '#000000', image: '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Black.png' },
      { name: 'Blue', value: '#0000FF', image: '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Blue.png' },
      { name: 'Light Peach', value: '#FFDAB9', image: '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Light Peach.png' },
      { name: 'Maroon', value: '#800000', image: '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Maroon.png' },
      { name: 'Purple', value: '#800080', image: '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Purple.png' },
      { name: 'Red', value: '#DC2626', image: '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Red.png' },
      { name: 'Royal Blue', value: '#4169E1', image: '/products/bras/Push-Up Bra/The Midnight Lace Plunge Push-Up/Royal Blue.png' }
    ],
    sizes: ['32A', '32B', '32C', '32D', '34A', '34B', '34C', '34D', '34DD', '36A', '36B', '36C', '36D', '36DD', '38B', '38C', '38D', '38DD', '40B', '40C', '40D', '40DD'],
    features: ['Push-Up', 'Lace', 'Plunge', 'Underwire', 'Adjustable Straps', 'Comfortable'],
    stock: 50,
    isNew: true,
    isBestseller: true
  }
  // Add more mock products here as needed
];

