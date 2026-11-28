export type Language = 'id' | 'en';

export interface TourPackage {
  id: string;
  title: { id: string; en: string };
  tagline: { id: string; en: string };
  price: number;
  priceUnit: { id: string; en: string };
  minPax?: number;
  duration: { id: string; en: string };
  category: 'rajaampat' | 'island' | 'city' | 'fishing';
  image: string;
  highlights: { id: string[]; en: string[] };
  description: { id: string; en: string };
  whatsIncluded: { id: string[]; en: string[] };
  whatsAppTemplate: { id: string; en: string };
  customRequestNote?: { id: string; en: string };
  hasItineraryDoc?: boolean;
}

export interface RecommendationItem {
  id: string;
  name: { id: string; en: string };
  category: 'culinary' | 'history' | 'nature' | 'tips';
  location: string;
  bestTime: { id: string; en: string };
  description: { id: string; en: string };
  tips: { id: string; en: string };
  badge?: { id: string; en: string };
  iconType: string;
}

export interface GalleryItem {
  id: string;
  title: { id: string; en: string };
  category: 'rajaampat' | 'island' | 'city' | 'fishing';
  location: string;
  image: string;
  caption: { id: string; en: string };
}

export interface ReviewItem {
  id: string;
  name: string;
  origin: string;
  packageTaken: string;
  rating: number;
  date: string;
  comment: string;
  avatarSeed: string;
}

export interface GuideMember {
  id: string;
  name: string;
  role: { id: string; en: string };
  specialty: { id: string; en: string };
  bio: { id: string; en: string };
  experienceYears: number;
  languages: string[];
}

