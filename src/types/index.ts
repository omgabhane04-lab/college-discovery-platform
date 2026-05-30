export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Placements {
  averagePackage: number;
  highestPackage: number;
  placementRate: number;
  topRecruiters: string[];
}

export interface Course {
  id: string;
  name: string;
  duration: string;
  fees: number;
  seats?: number | null;
}

export interface Review {
  id: string;
  content: string;
  rating: number;
  createdAt: string;
  user: { name: string };
}

export interface College {
  id: string;
  name: string;
  slug: string;
  location: string;
  state: string;
  type: string;
  rating: number;
  totalFees: number;
  coursesOffered: string[];
  overview: string;
  placements: Placements;
  facilities: string[];
  established?: number | null;
  website?: string | null;
  imageUrl?: string | null;
  courses: Course[];
  reviews: Review[];
  isSaved?: boolean;
  _count?: { reviews: number; savedBy: number };
}

export interface CollegeListItem {
  id: string;
  name: string;
  slug: string;
  location: string;
  state: string;
  type: string;
  rating: number;
  totalFees: number;
  coursesOffered: string[];
  placements: Placements;
  isSaved?: boolean;
  _count?: { reviews: number; savedBy: number };
}

export interface PaginatedResponse {
  colleges: CollegeListItem[];
  total: number;
  page: number;
  totalPages: number;
}

export interface ApiSuccess<T> {
  data: T;
}

export interface ApiError {
  error: string;
}

export interface TokenPayload {
  userId: string;
  email: string;
}

export interface Filters {
  search: string;
  state: string;
  type: string;
  minFees: string;
  maxFees: string;
  minRating: string;
  sortBy: string;
}
