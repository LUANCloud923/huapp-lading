export interface Company {
  id: string;
  name: string;
  rating: number;
  score: number;
  location: string;
  image: string;
  category?: string;
}

export interface PlatformMetrics {
  totalBookings: number;
  activeCompanies: number;
  growth: number;
  satisfactionRate?: number;
}

export interface Comment {
  id?: string;
  name: string;
  comment: string;
  company: string;
  avatar?: string;
  role?: string;
}

export interface RankingEntry {
  id: string;
  position: number;
  name: string;
  score: number;
  growth: number;
  location: string;
  image?: string;
  category?: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
