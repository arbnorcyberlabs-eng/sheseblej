export type Condition = 'like-new' | 'good' | 'fair' | 'salvage';
export type ListingStatus = 'available' | 'pending' | 'sold';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  location: string;
  reputationScore: number;
  joinedDate: Date;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  subcategory?: string;
  condition: Condition;
  status: ListingStatus;
  isHidden?: boolean;
  tags: string[];
  location: string;
  sellerId: string;
  seller?: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface FilterParams {
  query?: string;
  category?: string;
  conditions?: Condition[];
  minPrice?: number;
  maxPrice?: number;
  radius?: number;
  sortBy?: 'newest' | 'price-asc' | 'price-desc';
}

export const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', subcategories: ['Phones', 'Computers', 'Audio', 'Gaming', 'Cameras'] },
  { id: 'furniture', name: 'Furniture', subcategories: ['Living Room', 'Bedroom', 'Office', 'Outdoor'] },
  { id: 'clothing', name: 'Clothing', subcategories: ['Men', 'Women', 'Kids', 'Shoes', 'Accessories'] },
  { id: 'vehicles', name: 'Vehicles', subcategories: ['Cars', 'Motorcycles', 'Bicycles', 'Parts'] },
  { id: 'home', name: 'Home & Garden', subcategories: ['Appliances', 'Tools', 'Decor', 'Plants'] },
  { id: 'sports', name: 'Sports & Outdoors', subcategories: ['Fitness', 'Camping', 'Cycling', 'Water Sports'] },
  { id: 'books', name: 'Books & Media', subcategories: ['Books', 'Music', 'Movies', 'Games'] },
  { id: 'other', name: 'Other', subcategories: [] },
] as const;

export const CONDITIONS: { value: Condition; label: string; description: string }[] = [
  { value: 'like-new', label: 'Like New', description: 'Barely used, mint condition' },
  { value: 'good', label: 'Good', description: 'Minor signs of use' },
  { value: 'fair', label: 'Fair', description: 'Visible wear, fully functional' },
  { value: 'salvage', label: 'Salvage', description: 'For parts or repair' },
];

export const RADIUS_OPTIONS = [
  { value: 5, label: 'Within 5 km' },
  { value: 10, label: 'Within 10 km' },
  { value: 25, label: 'Within 25 km' },
  { value: 50, label: 'Within 50 km' },
  { value: 100, label: 'Within 100 km' },
  { value: -1, label: 'Anywhere' },
];
