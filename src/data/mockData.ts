import { Product, User } from '@/types/marketplace';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Alex Rivera',
    email: 'alex@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    location: 'Brooklyn, NY',
    reputationScore: 47,
    joinedDate: new Date('2022-03-15'),
  },
  {
    id: 'user-2',
    name: 'Sam Chen',
    email: 'sam@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    location: 'Queens, NY',
    reputationScore: 128,
    joinedDate: new Date('2021-08-22'),
  },
  {
    id: 'user-3',
    name: 'Jordan Ellis',
    email: 'jordan@example.com',
    location: 'Manhattan, NY',
    reputationScore: 23,
    joinedDate: new Date('2023-01-10'),
  },
];

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    title: 'Vintage Leather Armchair',
    description: 'Beautiful mid-century leather armchair in cognac brown. Some patina adds character. Solid wood frame, very comfortable. Perfect for a reading nook or office.',
    price: 275,
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=600&fit=crop',
    ],
    category: 'furniture',
    subcategory: 'Living Room',
    condition: 'good',
    status: 'available',
    tags: ['vintage', 'leather', 'chair', 'mid-century'],
    location: 'Brooklyn, NY',
    sellerId: 'user-1',
    seller: mockUsers[0],
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: 'prod-2',
    title: 'Sony WH-1000XM4 Headphones',
    description: 'Premium noise-canceling headphones. Used for about 6 months, work perfectly. Includes original case, cable, and airplane adapter. Battery life still excellent.',
    price: 180,
    images: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=600&fit=crop',
    ],
    category: 'electronics',
    subcategory: 'Audio',
    condition: 'like-new',
    status: 'available',
    tags: ['sony', 'headphones', 'wireless', 'noise-canceling'],
    location: 'Queens, NY',
    sellerId: 'user-2',
    seller: mockUsers[1],
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    updatedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: 'prod-3',
    title: 'Mountain Bike - Trek Marlin 5',
    description: 'Great entry-level mountain bike. 29" wheels, hydraulic disc brakes. Some scratches on frame but mechanically sound. Recently tuned up.',
    price: 350,
    images: [
      'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=600&h=600&fit=crop',
    ],
    category: 'sports',
    subcategory: 'Cycling',
    condition: 'fair',
    status: 'available',
    tags: ['bike', 'trek', 'mountain', 'outdoor'],
    location: 'Manhattan, NY',
    sellerId: 'user-3',
    seller: mockUsers[2],
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: 'prod-4',
    title: 'IKEA KALLAX Shelf Unit',
    description: 'White 4x4 cube shelf unit. Dismantled for easy transport. All hardware included. A few minor scuffs but overall good condition.',
    price: 60,
    images: [
      'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&h=600&fit=crop',
    ],
    category: 'furniture',
    subcategory: 'Living Room',
    condition: 'good',
    status: 'sold',
    tags: ['ikea', 'shelf', 'storage', 'kallax'],
    location: 'Brooklyn, NY',
    sellerId: 'user-1',
    seller: mockUsers[0],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'prod-5',
    title: 'Canon EOS 80D Camera Body',
    description: 'DSLR camera body only. Shutter count ~15,000. Works perfectly. Selling because I upgraded. Includes battery, charger, and strap.',
    price: 550,
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=600&fit=crop',
    ],
    category: 'electronics',
    subcategory: 'Cameras',
    condition: 'good',
    status: 'available',
    tags: ['canon', 'camera', 'dslr', 'photography'],
    location: 'Queens, NY',
    sellerId: 'user-2',
    seller: mockUsers[1],
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
    updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
  },
  {
    id: 'prod-6',
    title: 'Broken MacBook Pro 2019 (For Parts)',
    description: 'Screen is cracked and battery dead. Keyboard, trackpad, and ports work. 16GB RAM, 512GB SSD. Good for parts or repair project.',
    price: 200,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop',
    ],
    category: 'electronics',
    subcategory: 'Computers',
    condition: 'salvage',
    status: 'available',
    tags: ['macbook', 'apple', 'laptop', 'parts'],
    location: 'Manhattan, NY',
    sellerId: 'user-3',
    seller: mockUsers[2],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'prod-7',
    title: 'Vintage Denim Jacket - Levi\'s',
    description: 'Classic Levi\'s trucker jacket from the 90s. Size M. Faded blue with great patina. No rips or stains.',
    price: 85,
    images: [
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&h=600&fit=crop',
    ],
    category: 'clothing',
    subcategory: 'Men',
    condition: 'good',
    status: 'available',
    tags: ['levis', 'denim', 'vintage', 'jacket'],
    location: 'Brooklyn, NY',
    sellerId: 'user-1',
    seller: mockUsers[0],
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
  },
  {
    id: 'prod-8',
    title: 'DeWalt Drill Set',
    description: 'Cordless drill with 2 batteries, charger, and case. Used professionally but well maintained. Still holds charge great.',
    price: 120,
    images: [
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&h=600&fit=crop',
    ],
    category: 'home',
    subcategory: 'Tools',
    condition: 'fair',
    status: 'pending',
    tags: ['dewalt', 'drill', 'power tools', 'cordless'],
    location: 'Queens, NY',
    sellerId: 'user-2',
    seller: mockUsers[1],
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
  },
];

export const getProductById = (id: string): Product | undefined => {
  return mockProducts.find(p => p.id === id);
};

export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(u => u.id === id);
};

export const getProductsBySeller = (sellerId: string): Product[] => {
  return mockProducts.filter(p => p.sellerId === sellerId);
};
