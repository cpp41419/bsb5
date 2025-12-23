
export interface Provider {
  provider_id: string;
  name: string;
  course_code: string;
  course_name: string;
  price_standard: number;
  price_current: number;
  discount_valid_until?: string;
  review_avg: number;
  review_count: number;
  match_score: number; // 0 to 1
  completion_score: number; // 0 to 1
  delivery_mode: 'Online' | 'Hybrid' | 'Face-to-Face';
  duration_months: number;
  features: string[];
  red_flag_count?: number;
  description?: string;
  pros?: string[];
  cons?: string[];
  support_options?: string[];
  website_url?: string;
}

export interface Qualification {
  code: string;
  name: string;
  level: string;
  description: string;
  salary_range: {
    low: string;
    high: string;
  };
}

export interface CourseUnit {
  code: string;
  title: string;
  description: string;
  topics: string[];
  cluster?: string;
  reframe_title?: string;
  track_a_app?: string; // e.g., Trade / Construction
  track_b_app?: string; // e.g., Corporate / Admin
  track_c_app?: string; // e.g., Small Business / Owner
}

export interface RedFlag {
  id: string;
  label: string;
  riskWeight: number; // 1 = minor, 3 = major
  explanation: string;
}

export interface AssessmentMethod {
  title: string;
  icon: string;
  description: string;
  realityCheck: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface StateProfile {
  code: string;
  name: string;
  fundingName: string;
  fundingStatus: 'Available' | 'Restricted' | 'Closed';
  insight: string;
}

export interface Review {
  id: string;
  provider_id: string;
  provider_name: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  text: string;
  tags: string[];
}

export interface CareerTier {
  level: string;
  roles: {
    retail?: string;
    construction?: string;
    corporate?: string;
    general: string;
  };
  salary_range: {
    low: string;
    high: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[]; // Array of paragraphs
  category: 'Regulation' | 'Industry' | 'Opinion' | 'Career';
  author: string;
  role: string;
  date: string;
  readTime: string;
  imageUrl?: string;
}

export enum SortType {
  MATCH = 'MATCH',
  PRICE_ASC = 'PRICE_ASC',
  RATING_DESC = 'RATING_DESC',
}