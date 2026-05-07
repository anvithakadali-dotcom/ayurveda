export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  doshaSuitability: string[];
  benefits: string[];
  ingredients: string[];
  rating: number;
  reviews: number;
  isVerified: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Organic Ashwagandha',
    description: 'A powerful adaptogen that helps the body manage stress and promotes emotional balance.',
    price: 24.99,
    image: 'https://picsum.photos/seed/ashwagandha/400/400',
    category: 'Stress Relief',
    doshaSuitability: ['Vata', 'Pitta'],
    benefits: ['Stress reduction', 'Improved sleep', 'Anxiety management'],
    ingredients: ['Organic Ashwagandha Root Powder'],
    rating: 4.8,
    reviews: 1250,
    isVerified: true,
  },
  {
    id: '2',
    name: 'Amla Vitality Juice',
    description: 'High in Vitamin C, this juice boosts immunity and aids in healthy digestion.',
    price: 18.50,
    image: 'https://picsum.photos/seed/amla/400/400',
    category: 'Immunity',
    doshaSuitability: ['Pitta', 'Kapha'],
    benefits: ['Immune boost', 'Healthy skin', 'Digestion support'],
    ingredients: ['Fresh Amla Fruit', 'Water'],
    rating: 4.5,
    reviews: 840,
    isVerified: true,
  },
  {
    id: '3',
    name: 'Turmeric Curcumin Plus',
    description: 'Enhanced with black pepper for better absorption, supports joint health and reduces inflammation.',
    price: 22.00,
    image: 'https://picsum.photos/seed/turmeric/400/400',
    category: 'Joint Health',
    doshaSuitability: ['Vata', 'Kapha'],
    benefits: ['Joint support', 'Anti-inflammatory', 'Antioxidant boost'],
    ingredients: ['Turmeric Extract', 'Black Pepper Extract'],
    rating: 4.9,
    reviews: 2100,
    isVerified: true,
  },
  {
    id: '4',
    name: 'Classic Chyawanprash',
    description: 'The ancient formula for overall strength, stamina, and respiratory health.',
    price: 32.00,
    image: 'https://picsum.photos/seed/chyawan/400/400',
    category: 'General Wellness',
    doshaSuitability: ['Vata', 'Pitta', 'Kapha'],
    benefits: ['Strength', 'Immunity', 'Respiratory health'],
    ingredients: ['Amla', 'Honey', 'Ghee', 'Brahmi', 'Saffron'],
    rating: 4.7,
    reviews: 3200,
    isVerified: true,
  },
  {
    id: '5',
    name: 'Brahmi Brain Booster',
    description: 'Supports memory, focus, and overall cognitive function naturally.',
    price: 26.50,
    image: 'https://picsum.photos/seed/brahmi/400/400',
    category: 'Brain Health',
    doshaSuitability: ['Vata', 'Pitta'],
    benefits: ['Memory support', 'Mental clarity', 'Stress relief'],
    ingredients: ['Organic Brahmi Leaf Extract'],
    rating: 4.6,
    reviews: 750,
    isVerified: true,
  },
  {
    id: '6',
    name: 'Triphala Digestive Aid',
    description: 'A blend of three fruits that gently cleanses and tones the digestive tract.',
    price: 15.99,
    image: 'https://picsum.photos/seed/triphala/400/400',
    category: 'Digestion',
    doshaSuitability: ['Vata', 'Pitta', 'Kapha'],
    benefits: ['Regularity', 'Detoxification', 'Colon health'],
    ingredients: ['Amalaki', 'Bibhitaki', 'Haritaki'],
    rating: 4.8,
    reviews: 1890,
    isVerified: true,
  }
];
