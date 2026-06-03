// Shared types for API responses and data models
// Add your backend response types here as you build pages

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface GeoLocation {
  city?: string;
  region?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
}

export interface SeoMeta {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonicalUrl?: string;
}
