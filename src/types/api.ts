// API Types and Interfaces for Backend Integration

// Base API Response
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// User Management
export interface User {
  id: string;
  email: string;
  role: 'admin' | 'parent' | 'instructor';
  firstName: string;
  lastName: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Parent extends User {
  children: Child[];
  phoneNumber?: string;
  address?: string;
}

export interface Instructor extends User {
  specialties: string[];
  experience: number;
  rating: number;
  bio?: string;
}

// Child Management
export interface Child {
  id: string;
  parentId: string;
  firstName: string;
  lastName: string;
  age: number;
  grade?: string;
  avatar?: string;
  enrollmentDate: string;
  isActive: boolean;
  currentModule?: string;
  overallProgress: number;
  createdAt: string;
  updatedAt: string;
}

// Session Management
export interface Session {
  id: string;
  childId: string;
  instructorId: string;
  title: string;
  description?: string;
  scheduledDate: string;
  duration: number; // in minutes
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  moduleId?: string;
  videoUrl?: string;
  materials?: string[];
  createdAt: string;
  updatedAt: string;
}

// Feedback Management
export interface InstructorFeedback {
  id: string;
  sessionId: string;
  instructorId: string;
  childId: string;
  subject: string;
  feedback: string;
  rating: number; // 1-5
  tags: string[];
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StudentReflection {
  id: string;
  sessionId: string;
  childId: string;
  reflection: string;
  mood: 'excited' | 'happy' | 'neutral' | 'confused' | 'frustrated';
  createdAt: string;
}

// Achievement System
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon?: string;
  category: 'technical' | 'social' | 'creative' | 'academic';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  points: number;
  requirements: string[];
  isActive: boolean;
  createdAt: string;
}

export interface ChildAchievement {
  id: string;
  childId: string;
  achievementId: string;
  earnedDate: string;
  sessionId?: string;
  notes?: string;
}

// Subject and Module Management
export interface Subject {
  id: string;
  name: string;
  description: string;
  category: 'ai' | 'robotics' | 'programming' | 'stem';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  prerequisites: string[];
  isActive: boolean;
  createdAt: string;
}

export interface Module {
  id: string;
  subjectId: string;
  name: string;
  description: string;
  objectives: string[];
  duration: number; // in weeks
  order: number;
  isActive: boolean;
  createdAt: string;
}

export interface ChildProgress {
  id: string;
  childId: string;
  moduleId: string;
  progress: number; // 0-100
  grade?: number; // 0-100
  startDate: string;
  completionDate?: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'paused';
  updatedAt: string;
}

// AI Recommendations
export interface AIRecommendation {
  id: string;
  childId: string;
  title: string;
  description: string;
  category: 'discussion' | 'activity' | 'video' | 'reading';
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedDuration: number; // in minutes
  targetAudience: 'parent' | 'child' | 'both';
  isActive: boolean;
  priority: number;
  createdAt: string;
}

// Content Management
export interface SiteContent {
  id: string;
  key: string; // unique identifier like 'hero_title', 'welcome_message'
  value: string;
  type: 'text' | 'html' | 'image' | 'video';
  page: 'home' | 'dashboard' | 'profile' | 'global';
  isActive: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon?: string;
  order: number;
  isActive: boolean;
  page: 'home' | 'dashboard';
  createdAt: string;
}

// Meeting Management
export interface Meeting {
  id: string;
  parentId: string;
  instructorId?: string;
  childId?: string;
  title: string;
  description?: string;
  scheduledDate: string;
  duration: number;
  type: 'progress' | 'concerns' | 'planning' | 'technical' | 'general';
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  meetingUrl?: string;
  notes?: string;
  createdAt: string;
}

// Analytics and Reporting
export interface AnalyticsData {
  totalSessions: number;
  averageProgress: number;
  activeChildren: number;
  totalAchievements: number;
  weeklyProgress: { week: string; progress: number }[];
  subjectPerformance: { subject: string; average: number }[];
  attendanceRate: number;
}

// API Endpoints Structure
export interface ApiEndpoints {
  // Authentication
  auth: {
    login: (credentials: { email: string; password: string }) => Promise<ApiResponse<{ user: User; token: string }>>;
    logout: () => Promise<ApiResponse<null>>;
    refresh: () => Promise<ApiResponse<{ token: string }>>;
  };
  
  // User Management
  users: {
    getProfile: () => Promise<ApiResponse<User>>;
    updateProfile: (data: Partial<User>) => Promise<ApiResponse<User>>;
    getParents: () => Promise<ApiResponse<Parent[]>>;
    getInstructors: () => Promise<ApiResponse<Instructor[]>>;
  };
  
  // Child Management
  children: {
    getAll: () => Promise<ApiResponse<Child[]>>;
    getById: (id: string) => Promise<ApiResponse<Child>>;
    create: (data: Omit<Child, 'id' | 'createdAt' | 'updatedAt'>) => Promise<ApiResponse<Child>>;
    update: (id: string, data: Partial<Child>) => Promise<ApiResponse<Child>>;
    delete: (id: string) => Promise<ApiResponse<null>>;
    getProgress: (id: string) => Promise<ApiResponse<ChildProgress[]>>;
  };
  
  // Session Management
  sessions: {
    getAll: () => Promise<ApiResponse<Session[]>>;
    getByChild: (childId: string) => Promise<ApiResponse<Session[]>>;
    create: (data: Omit<Session, 'id' | 'createdAt' | 'updatedAt'>) => Promise<ApiResponse<Session>>;
    update: (id: string, data: Partial<Session>) => Promise<ApiResponse<Session>>;
    delete: (id: string) => Promise<ApiResponse<null>>;
  };
  
  // Feedback Management
  feedback: {
    getByChild: (childId: string) => Promise<ApiResponse<InstructorFeedback[]>>;
    create: (data: Omit<InstructorFeedback, 'id' | 'createdAt' | 'updatedAt'>) => Promise<ApiResponse<InstructorFeedback>>;
    update: (id: string, data: Partial<InstructorFeedback>) => Promise<ApiResponse<InstructorFeedback>>;
    delete: (id: string) => Promise<ApiResponse<null>>;
  };
  
  // Achievement Management
  achievements: {
    getAll: () => Promise<ApiResponse<Achievement[]>>;
    create: (data: Omit<Achievement, 'id' | 'createdAt'>) => Promise<ApiResponse<Achievement>>;
    update: (id: string, data: Partial<Achievement>) => Promise<ApiResponse<Achievement>>;
    delete: (id: string) => Promise<ApiResponse<null>>;
    getByChild: (childId: string) => Promise<ApiResponse<ChildAchievement[]>>;
    awardToChild: (data: Omit<ChildAchievement, 'id'>) => Promise<ApiResponse<ChildAchievement>>;
  };
  
  // Subject and Module Management
  subjects: {
    getAll: () => Promise<ApiResponse<Subject[]>>;
    create: (data: Omit<Subject, 'id' | 'createdAt'>) => Promise<ApiResponse<Subject>>;
    update: (id: string, data: Partial<Subject>) => Promise<ApiResponse<Subject>>;
    delete: (id: string) => Promise<ApiResponse<null>>;
  };
  
  modules: {
    getBySubject: (subjectId: string) => Promise<ApiResponse<Module[]>>;
    create: (data: Omit<Module, 'id' | 'createdAt'>) => Promise<ApiResponse<Module>>;
    update: (id: string, data: Partial<Module>) => Promise<ApiResponse<Module>>;
    delete: (id: string) => Promise<ApiResponse<null>>;
  };
  
  // AI Recommendations
  recommendations: {
    getByChild: (childId: string) => Promise<ApiResponse<AIRecommendation[]>>;
    create: (data: Omit<AIRecommendation, 'id' | 'createdAt'>) => Promise<ApiResponse<AIRecommendation>>;
    update: (id: string, data: Partial<AIRecommendation>) => Promise<ApiResponse<AIRecommendation>>;
    delete: (id: string) => Promise<ApiResponse<null>>;
  };
  
  // Content Management
  content: {
    getAll: () => Promise<ApiResponse<SiteContent[]>>;
    getByPage: (page: string) => Promise<ApiResponse<SiteContent[]>>;
    update: (key: string, value: string) => Promise<ApiResponse<SiteContent>>;
  };
  
  features: {
    getAll: () => Promise<ApiResponse<Feature[]>>;
    create: (data: Omit<Feature, 'id' | 'createdAt'>) => Promise<ApiResponse<Feature>>;
    update: (id: string, data: Partial<Feature>) => Promise<ApiResponse<Feature>>;
    delete: (id: string) => Promise<ApiResponse<null>>;
  };
  
  // Meeting Management
  meetings: {
    getAll: () => Promise<ApiResponse<Meeting[]>>;
    getByParent: (parentId: string) => Promise<ApiResponse<Meeting[]>>;
    create: (data: Omit<Meeting, 'id' | 'createdAt'>) => Promise<ApiResponse<Meeting>>;
    update: (id: string, data: Partial<Meeting>) => Promise<ApiResponse<Meeting>>;
    cancel: (id: string) => Promise<ApiResponse<null>>;
  };
  
  // Analytics
  analytics: {
    getDashboard: () => Promise<ApiResponse<AnalyticsData>>;
    getChildAnalytics: (childId: string) => Promise<ApiResponse<AnalyticsData>>;
  };
}