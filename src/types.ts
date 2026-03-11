export interface Review {
  id: number;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: number;
  name_fr: string;
  name_en: string;
  description_fr: string;
  description_en: string;
  price: number;
  category: string;
  image_url: string;
  reviews?: Review[];
  avg_rating?: number;
  reviews_count?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: number;
  customer_name: string;
  address: string;
  phone: string;
  items: string; // JSON string
  total: number;
  status: string;
  created_at: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export type Language = 'fr' | 'en';
