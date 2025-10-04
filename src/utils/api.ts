import axios from 'axios';

// API base configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Types for API responses
export interface NewsletterSubscription {
  email: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface AdvertisingInquiry {
  name: string;
  company: string;
  email: string;
  phone: string;
  budget: string;
  message: string;
}

export interface Logo {
  _id: string;
  name: string;
  imageUrl: string;
  website?: string;
  isActive: boolean;
  displayOrder: number;
  uploadedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface TeamMember {
  _id: string;
  slug: string;
  firstName: string;
  lastName: string;
  fullName: string;
  role: string;
  category: 'presenter' | 'management' | 'technical';
  bio: string;
  image: string;
  additionalImages?: string[];
  // Made optional fields
  email?: string;
  phone?: string;
  social?: {
    facebook?: string;
    x?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  specialties?: string[];
  experience?: string;
  education?: string;
  programs?: string[];
  joinDate?: string;
  isActive: boolean;
  displayOrder?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Program {
  _id: string;
  slug: string;
  title: string;
  description: string;
  bannerImage?: string;
  highlightImages?: string[];
  schedule: {
    days: string[];
    time: string;
  };
  category: 'music' | 'news' | 'talk' | 'sports' | 'entertainment' | 'community';
  presenters: TeamMember[];
  tags: string[];
  tagline: string;
  isLive: boolean;
  isActive: boolean;
  isShow: boolean;
  status: 'live' | 'scheduled' | 'archived';
  displayOrder?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  count?: number;
}

export interface TeamGroupedResponse {
  presenter: TeamMember[];
  management: TeamMember[];
  technical: TeamMember[];
}

// Team API functions
export const teamApi = {
  // Get all team members grouped by category
  async getAllTeamMembers(): Promise<ApiResponse<TeamGroupedResponse>> {
    const response = await api.get('/team');
    return response.data;
  },

  // Get team members by category
  async getTeamMembersByCategory(category: string): Promise<ApiResponse<TeamMember[]>> {
    const response = await api.get(`/team/${category}`);
    return response.data;
  },

  // Get team member by ID
  async getTeamMemberById(id: string): Promise<ApiResponse<TeamMember>> {
    const response = await api.get(`/team/member/${id}`);
    return response.data;
  },

  // Get team member by slug
  async getTeamMemberBySlug(slug: string): Promise<ApiResponse<TeamMember>> {
    const response = await api.get(`/team/slug/${slug}`);
    return response.data;
  },

  // Get presenters (shortcut for presenter category)
  async getPresenters(): Promise<ApiResponse<TeamMember[]>> {
    return this.getTeamMembersByCategory('presenter');
  },

  // Get management team
  async getManagement(): Promise<ApiResponse<TeamMember[]>> {
    return this.getTeamMembersByCategory('management');
  },

  // Get technical team
  async getTechnical(): Promise<ApiResponse<TeamMember[]>> {
    return this.getTeamMembersByCategory('technical');
  },
};

// Program API functions
export const programApi = {
  // Get all programs
  async getAllPrograms(): Promise<ApiResponse<Program[]>> {
    const response = await api.get('/programs');
    return response.data;
  },

  // Get programs by category
  async getProgramsByCategory(category: string): Promise<ApiResponse<Program[]>> {
    const response = await api.get(`/programs/category/${category}`);
    return response.data;
  },

  // Get active programs
  async getActivePrograms(): Promise<ApiResponse<Program[]>> {
    const response = await api.get('/programs/active');
    return response.data;
  },

  // Get show programs
  async getShowPrograms(): Promise<ApiResponse<Program[]>> {
    const response = await api.get('/programs/shows');
    return response.data;
  },

  // Get program by slug
  async getProgramBySlug(slug: string): Promise<ApiResponse<Program>> {
    const response = await api.get(`/programs/slug/${slug}`);
    return response.data;
  },

  // Get program by ID
  async getProgramById(id: string): Promise<ApiResponse<Program>> {
    const response = await api.get(`/programs/${id}`);
    return response.data;
  },

  // Get programs by presenter
  async getProgramsByPresenter(presenterId: string): Promise<ApiResponse<Program[]>> {
    const response = await api.get(`/programs/presenter/${presenterId}`);
    return response.data;
  },

  // Get today's schedule
  async getTodaysSchedule(): Promise<ApiResponse<Program[]>> {
    const response = await api.get('/programs/schedule/today');
    return response.data;
  },

  // Get current program
  async getCurrentProgram(): Promise<ApiResponse<Program | null>> {
    const response = await api.get('/programs/current');
    return response.data;
  },

  // Get next program
  async getNextProgram(): Promise<ApiResponse<Program | null>> {
    const response = await api.get('/programs/next');
    return response.data;
  },
};

// Utility functions for data transformation
export const transformTeamMember = (member: TeamMember) => ({
  ...member,
  displayName: member.fullName || `${member.firstName} ${member.lastName}`,
  hasSocialMedia: Object.values(member.social || {}).some(link => link && link.length > 0),
});

export const transformProgram = (program: Program) => ({
  ...program,
  displayTitle: program.title,
  displayDescription: program.description,
  hasBannerImage: !!program.bannerImage,
  hasHighlightImages: program.highlightImages && program.highlightImages.length > 0,
  presenterNames: program.presenters?.map(p => p.fullName || `${p.firstName} ${p.lastName}`).join(', ') || '',
});

// Form submission API functions
export const formApi = {
  // Newsletter subscription
  async subscribeToNewsletter(data: NewsletterSubscription): Promise<ApiResponse<{ message: string }>> {
    const response = await api.post('/newsletter/subscribe', data);
    return response.data;
  },

  // Contact form submission
  async submitContactForm(data: ContactForm): Promise<ApiResponse<{ message: string }>> {
    const response = await api.post('/contact', data);
    return response.data;
  },

  // Advertising inquiry submission
  async submitAdvertisingInquiry(data: AdvertisingInquiry): Promise<ApiResponse<{ message: string }>> {
    const response = await api.post('/advertising', data);
    return response.data;
  },
};

// Logo API
export const logoApi = {
  // Get public logos (active only)
  async getLogos(): Promise<ApiResponse<Logo[]>> {
    const response = await api.get('/logos');
    return response.data;
  },
};

export default api;
