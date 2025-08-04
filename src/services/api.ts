// Mock API Service Implementation
// This simulates a real backend API with all CRUD operations

import {
  ApiResponse,
  User,
  Parent,
  Instructor,
  Child,
  Session,
  InstructorFeedback,
  StudentReflection,
  Achievement,
  ChildAchievement,
  Subject,
  Module,
  ChildProgress,
  AIRecommendation,
  SiteContent,
  Feature,
  Meeting,
  AnalyticsData,
  ApiEndpoints
} from '../types/api';

// Mock Data Storage (In real app, this would be database calls)
class MockDatabase {
  private static instance: MockDatabase;
  
  // Data stores
  public users: User[] = [];
  public children: Child[] = [];
  public sessions: Session[] = [];
  public feedback: InstructorFeedback[] = [];
  public achievements: Achievement[] = [];
  public childAchievements: ChildAchievement[] = [];
  public subjects: Subject[] = [];
  public modules: Module[] = [];
  public childProgress: ChildProgress[] = [];
  public recommendations: AIRecommendation[] = [];
  public siteContent: SiteContent[] = [];
  public features: Feature[] = [];
  public meetings: Meeting[] = [];
  
  private constructor() {
    this.initializeMockData();
  }
  
  public static getInstance(): MockDatabase {
    if (!MockDatabase.instance) {
      MockDatabase.instance = new MockDatabase();
    }
    return MockDatabase.instance;
  }
  
  private initializeMockData() {
    // Initialize with sample data
    this.users = [
      {
        id: '1',
        email: 'admin@xlabs.com',
        role: 'admin',
        firstName: 'Admin',
        lastName: 'User',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      },
      {
        id: '2',
        email: 'sarah.johnson@email.com',
        role: 'parent',
        firstName: 'Sarah',
        lastName: 'Johnson',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      }
    ];
    
    this.children = [
      {
        id: '1',
        parentId: '2',
        firstName: 'Emma',
        lastName: 'Johnson',
        age: 10,
        grade: '5th Grade',
        avatar: '/placeholder.svg',
        enrollmentDate: '2023-09-01T00:00:00Z',
        isActive: true,
        currentModule: 'AI Fundamentals',
        overallProgress: 75,
        createdAt: '2023-09-01T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z'
      },
      {
        id: '2',
        parentId: '2',
        firstName: 'Alex',
        lastName: 'Johnson',
        age: 8,
        grade: '3rd Grade',
        avatar: '/placeholder.svg',
        enrollmentDate: '2023-09-01T00:00:00Z',
        isActive: true,
        currentModule: 'Robotics Basics',
        overallProgress: 60,
        createdAt: '2023-09-01T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z'
      }
    ];
    
    this.achievements = [
      {
        id: '1',
        title: 'AI Ethics Champion',
        description: 'Demonstrated understanding of ethical AI principles',
        category: 'academic',
        difficulty: 'intermediate',
        points: 100,
        requirements: ['Complete AI Ethics module', 'Pass ethics quiz'],
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z'
      },
      {
        id: '2',
        title: 'Robot Builder Pro',
        description: 'Successfully built and programmed a complex robot',
        category: 'technical',
        difficulty: 'advanced',
        points: 150,
        requirements: ['Complete 5 robot projects', 'Demonstrate programming skills'],
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z'
      }
    ];
    
    this.subjects = [
      {
        id: '1',
        name: 'Artificial Intelligence',
        description: 'Introduction to AI concepts and applications',
        category: 'ai',
        difficulty: 'beginner',
        prerequisites: [],
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z'
      },
      {
        id: '2',
        name: 'Robotics',
        description: 'Hands-on robotics programming and building',
        category: 'robotics',
        difficulty: 'beginner',
        prerequisites: [],
        isActive: true,
        createdAt: '2024-01-01T00:00:00Z'
      }
    ];
    
    this.siteContent = [
      {
        id: '1',
        key: 'hero_title',
        value: 'Watch Your Child\'s Learning Journey',
        type: 'text',
        page: 'home',
        isActive: true,
        updatedAt: '2024-01-01T00:00:00Z',
        updatedBy: '1'
      },
      {
        id: '2',
        key: 'hero_subtitle',
        value: 'Stay connected with your child\'s progress in AI and robotics. View session recordings, read teacher feedback, and celebrate every milestone.',
        type: 'text',
        page: 'home',
        isActive: true,
        updatedAt: '2024-01-01T00:00:00Z',
        updatedBy: '1'
      },
      {
        id: '3',
        key: 'welcome_message',
        value: 'Track your children\'s amazing progress in AI and robotics education.',
        type: 'text',
        page: 'dashboard',
        isActive: true,
        updatedAt: '2024-01-01T00:00:00Z',
        updatedBy: '1'
      }
    ];
    
    this.features = [
      {
        id: '1',
        title: 'Session Videos',
        description: 'Watch your child engage with robots and build amazing projects',
        order: 1,
        isActive: true,
        page: 'home',
        createdAt: '2024-01-01T00:00:00Z'
      },
      {
        id: '2',
        title: 'Teacher Feedback',
        description: 'Detailed insights on your child\'s progress and achievements',
        order: 2,
        isActive: true,
        page: 'home',
        createdAt: '2024-01-01T00:00:00Z'
      },
      {
        id: '3',
        title: 'Learning Timeline',
        description: 'Track milestones and see how skills develop over time',
        order: 3,
        isActive: true,
        page: 'home',
        createdAt: '2024-01-01T00:00:00Z'
      },
      {
        id: '4',
        title: 'Achievements',
        description: 'Celebrate every breakthrough and completed project',
        order: 4,
        isActive: true,
        page: 'home',
        createdAt: '2024-01-01T00:00:00Z'
      }
    ];
    
    this.feedback = [
      {
        id: '1',
        sessionId: '1',
        instructorId: '3',
        childId: '1',
        subject: 'AI Fundamentals',
        feedback: 'Emma showed exceptional understanding of machine learning concepts this week.',
        rating: 5,
        tags: ['Critical Thinking', 'Engagement', 'Ethics Understanding'],
        isPublic: true,
        createdAt: '2024-01-15T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z'
      }
    ];
    
    this.recommendations = [
      {
        id: '1',
        childId: '1',
        title: 'Discuss AI Ethics at Dinner',
        description: 'Emma is excelling in AI ethics. Ask her about the difference between narrow and general AI.',
        category: 'discussion',
        difficulty: 'easy',
        estimatedDuration: 10,
        targetAudience: 'parent',
        isActive: true,
        priority: 1,
        createdAt: '2024-01-15T00:00:00Z'
      }
    ];
  }
  
  // Utility methods
  generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
  
  getCurrentTimestamp(): string {
    return new Date().toISOString();
  }
}

// API Implementation
class ApiService implements ApiEndpoints {
  private db = MockDatabase.getInstance();
  
  // Simulate network delay
  private async delay(ms: number = 500): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
  private async success<T>(data: T): Promise<ApiResponse<T>> {
    await this.delay();
    return { success: true, data };
  }
  
  private async error(message: string): Promise<ApiResponse<any>> {
    await this.delay();
    return { success: false, error: message };
  }
  
  // Authentication
  auth = {
    login: async (credentials: { email: string; password: string }) => {
      const user = this.db.users.find(u => u.email === credentials.email);
      if (user) {
        return this.success({ user, token: 'mock-jwt-token' });
      }
      return this.error('Invalid credentials');
    },
    
    logout: async () => {
      return this.success(null);
    },
    
    refresh: async () => {
      return this.success({ token: 'new-mock-jwt-token' });
    }
  };
  
  // User Management
  users = {
    getProfile: async () => {
      return this.success(this.db.users[0]);
    },
    
    updateProfile: async (data: Partial<User>) => {
      const user = { ...this.db.users[0], ...data, updatedAt: this.db.getCurrentTimestamp() };
      this.db.users[0] = user;
      return this.success(user);
    },
    
    getParents: async () => {
      const parents = this.db.users.filter(u => u.role === 'parent') as Parent[];
      return this.success(parents);
    },
    
    getInstructors: async () => {
      const instructors = this.db.users.filter(u => u.role === 'instructor') as Instructor[];
      return this.success(instructors);
    }
  };
  
  // Child Management
  children = {
    getAll: async () => {
      return this.success(this.db.children);
    },
    
    getById: async (id: string) => {
      const child = this.db.children.find(c => c.id === id);
      if (child) {
        return this.success(child);
      }
      return this.error('Child not found');
    },
    
    create: async (data: Omit<Child, 'id' | 'createdAt' | 'updatedAt'>) => {
      const child: Child = {
        ...data,
        id: this.db.generateId(),
        createdAt: this.db.getCurrentTimestamp(),
        updatedAt: this.db.getCurrentTimestamp()
      };
      this.db.children.push(child);
      return this.success(child);
    },
    
    update: async (id: string, data: Partial<Child>) => {
      const index = this.db.children.findIndex(c => c.id === id);
      if (index !== -1) {
        this.db.children[index] = {
          ...this.db.children[index],
          ...data,
          updatedAt: this.db.getCurrentTimestamp()
        };
        return this.success(this.db.children[index]);
      }
      return this.error('Child not found');
    },
    
    delete: async (id: string) => {
      const index = this.db.children.findIndex(c => c.id === id);
      if (index !== -1) {
        this.db.children.splice(index, 1);
        return this.success(null);
      }
      return this.error('Child not found');
    },
    
    getProgress: async (id: string) => {
      const progress = this.db.childProgress.filter(p => p.childId === id);
      return this.success(progress);
    }
  };
  
  // Session Management
  sessions = {
    getAll: async () => {
      return this.success(this.db.sessions);
    },
    
    getByChild: async (childId: string) => {
      const sessions = this.db.sessions.filter(s => s.childId === childId);
      return this.success(sessions);
    },
    
    create: async (data: Omit<Session, 'id' | 'createdAt' | 'updatedAt'>) => {
      const session: Session = {
        ...data,
        id: this.db.generateId(),
        createdAt: this.db.getCurrentTimestamp(),
        updatedAt: this.db.getCurrentTimestamp()
      };
      this.db.sessions.push(session);
      return this.success(session);
    },
    
    update: async (id: string, data: Partial<Session>) => {
      const index = this.db.sessions.findIndex(s => s.id === id);
      if (index !== -1) {
        this.db.sessions[index] = {
          ...this.db.sessions[index],
          ...data,
          updatedAt: this.db.getCurrentTimestamp()
        };
        return this.success(this.db.sessions[index]);
      }
      return this.error('Session not found');
    },
    
    delete: async (id: string) => {
      const index = this.db.sessions.findIndex(s => s.id === id);
      if (index !== -1) {
        this.db.sessions.splice(index, 1);
        return this.success(null);
      }
      return this.error('Session not found');
    }
  };
  
  // Feedback Management
  feedback = {
    getByChild: async (childId: string) => {
      const feedback = this.db.feedback.filter(f => f.childId === childId);
      return this.success(feedback);
    },
    
    create: async (data: Omit<InstructorFeedback, 'id' | 'createdAt' | 'updatedAt'>) => {
      const feedback: InstructorFeedback = {
        ...data,
        id: this.db.generateId(),
        createdAt: this.db.getCurrentTimestamp(),
        updatedAt: this.db.getCurrentTimestamp()
      };
      this.db.feedback.push(feedback);
      return this.success(feedback);
    },
    
    update: async (id: string, data: Partial<InstructorFeedback>) => {
      const index = this.db.feedback.findIndex(f => f.id === id);
      if (index !== -1) {
        this.db.feedback[index] = {
          ...this.db.feedback[index],
          ...data,
          updatedAt: this.db.getCurrentTimestamp()
        };
        return this.success(this.db.feedback[index]);
      }
      return this.error('Feedback not found');
    },
    
    delete: async (id: string) => {
      const index = this.db.feedback.findIndex(f => f.id === id);
      if (index !== -1) {
        this.db.feedback.splice(index, 1);
        return this.success(null);
      }
      return this.error('Feedback not found');
    }
  };
  
  // Achievement Management
  achievements = {
    getAll: async () => {
      return this.success(this.db.achievements);
    },
    
    create: async (data: Omit<Achievement, 'id' | 'createdAt'>) => {
      const achievement: Achievement = {
        ...data,
        id: this.db.generateId(),
        createdAt: this.db.getCurrentTimestamp()
      };
      this.db.achievements.push(achievement);
      return this.success(achievement);
    },
    
    update: async (id: string, data: Partial<Achievement>) => {
      const index = this.db.achievements.findIndex(a => a.id === id);
      if (index !== -1) {
        this.db.achievements[index] = { ...this.db.achievements[index], ...data };
        return this.success(this.db.achievements[index]);
      }
      return this.error('Achievement not found');
    },
    
    delete: async (id: string) => {
      const index = this.db.achievements.findIndex(a => a.id === id);
      if (index !== -1) {
        this.db.achievements.splice(index, 1);
        return this.success(null);
      }
      return this.error('Achievement not found');
    },
    
    getByChild: async (childId: string) => {
      const achievements = this.db.childAchievements.filter(ca => ca.childId === childId);
      return this.success(achievements);
    },
    
    awardToChild: async (data: Omit<ChildAchievement, 'id'>) => {
      const childAchievement: ChildAchievement = {
        ...data,
        id: this.db.generateId()
      };
      this.db.childAchievements.push(childAchievement);
      return this.success(childAchievement);
    }
  };
  
  // Subject Management
  subjects = {
    getAll: async () => {
      return this.success(this.db.subjects);
    },
    
    create: async (data: Omit<Subject, 'id' | 'createdAt'>) => {
      const subject: Subject = {
        ...data,
        id: this.db.generateId(),
        createdAt: this.db.getCurrentTimestamp()
      };
      this.db.subjects.push(subject);
      return this.success(subject);
    },
    
    update: async (id: string, data: Partial<Subject>) => {
      const index = this.db.subjects.findIndex(s => s.id === id);
      if (index !== -1) {
        this.db.subjects[index] = { ...this.db.subjects[index], ...data };
        return this.success(this.db.subjects[index]);
      }
      return this.error('Subject not found');
    },
    
    delete: async (id: string) => {
      const index = this.db.subjects.findIndex(s => s.id === id);
      if (index !== -1) {
        this.db.subjects.splice(index, 1);
        return this.success(null);
      }
      return this.error('Subject not found');
    }
  };
  
  // Module Management
  modules = {
    getBySubject: async (subjectId: string) => {
      const modules = this.db.modules.filter(m => m.subjectId === subjectId);
      return this.success(modules);
    },
    
    create: async (data: Omit<Module, 'id' | 'createdAt'>) => {
      const module: Module = {
        ...data,
        id: this.db.generateId(),
        createdAt: this.db.getCurrentTimestamp()
      };
      this.db.modules.push(module);
      return this.success(module);
    },
    
    update: async (id: string, data: Partial<Module>) => {
      const index = this.db.modules.findIndex(m => m.id === id);
      if (index !== -1) {
        this.db.modules[index] = { ...this.db.modules[index], ...data };
        return this.success(this.db.modules[index]);
      }
      return this.error('Module not found');
    },
    
    delete: async (id: string) => {
      const index = this.db.modules.findIndex(m => m.id === id);
      if (index !== -1) {
        this.db.modules.splice(index, 1);
        return this.success(null);
      }
      return this.error('Module not found');
    }
  };
  
  // AI Recommendations
  recommendations = {
    getByChild: async (childId: string) => {
      const recommendations = this.db.recommendations.filter(r => r.childId === childId);
      return this.success(recommendations);
    },
    
    create: async (data: Omit<AIRecommendation, 'id' | 'createdAt'>) => {
      const recommendation: AIRecommendation = {
        ...data,
        id: this.db.generateId(),
        createdAt: this.db.getCurrentTimestamp()
      };
      this.db.recommendations.push(recommendation);
      return this.success(recommendation);
    },
    
    update: async (id: string, data: Partial<AIRecommendation>) => {
      const index = this.db.recommendations.findIndex(r => r.id === id);
      if (index !== -1) {
        this.db.recommendations[index] = { ...this.db.recommendations[index], ...data };
        return this.success(this.db.recommendations[index]);
      }
      return this.error('Recommendation not found');
    },
    
    delete: async (id: string) => {
      const index = this.db.recommendations.findIndex(r => r.id === id);
      if (index !== -1) {
        this.db.recommendations.splice(index, 1);
        return this.success(null);
      }
      return this.error('Recommendation not found');
    }
  };
  
  // Content Management
  content = {
    getAll: async () => {
      return this.success(this.db.siteContent);
    },
    
    getByPage: async (page: string) => {
      const content = this.db.siteContent.filter(c => c.page === page || c.page === 'global');
      return this.success(content);
    },
    
    update: async (key: string, value: string) => {
      const index = this.db.siteContent.findIndex(c => c.key === key);
      if (index !== -1) {
        this.db.siteContent[index] = {
          ...this.db.siteContent[index],
          value,
          updatedAt: this.db.getCurrentTimestamp()
        };
        return this.success(this.db.siteContent[index]);
      }
      return this.error('Content not found');
    }
  };
  
  // Feature Management
  features = {
    getAll: async () => {
      return this.success(this.db.features);
    },
    
    create: async (data: Omit<Feature, 'id' | 'createdAt'>) => {
      const feature: Feature = {
        ...data,
        id: this.db.generateId(),
        createdAt: this.db.getCurrentTimestamp()
      };
      this.db.features.push(feature);
      return this.success(feature);
    },
    
    update: async (id: string, data: Partial<Feature>) => {
      const index = this.db.features.findIndex(f => f.id === id);
      if (index !== -1) {
        this.db.features[index] = { ...this.db.features[index], ...data };
        return this.success(this.db.features[index]);
      }
      return this.error('Feature not found');
    },
    
    delete: async (id: string) => {
      const index = this.db.features.findIndex(f => f.id === id);
      if (index !== -1) {
        this.db.features.splice(index, 1);
        return this.success(null);
      }
      return this.error('Feature not found');
    }
  };
  
  // Meeting Management
  meetings = {
    getAll: async () => {
      return this.success(this.db.meetings);
    },
    
    getByParent: async (parentId: string) => {
      const meetings = this.db.meetings.filter(m => m.parentId === parentId);
      return this.success(meetings);
    },
    
    create: async (data: Omit<Meeting, 'id' | 'createdAt'>) => {
      const meeting: Meeting = {
        ...data,
        id: this.db.generateId(),
        createdAt: this.db.getCurrentTimestamp()
      };
      this.db.meetings.push(meeting);
      return this.success(meeting);
    },
    
    update: async (id: string, data: Partial<Meeting>) => {
      const index = this.db.meetings.findIndex(m => m.id === id);
      if (index !== -1) {
        this.db.meetings[index] = { ...this.db.meetings[index], ...data };
        return this.success(this.db.meetings[index]);
      }
      return this.error('Meeting not found');
    },
    
    cancel: async (id: string) => {
      const index = this.db.meetings.findIndex(m => m.id === id);
      if (index !== -1) {
        this.db.meetings[index].status = 'cancelled';
        return this.success(null);
      }
      return this.error('Meeting not found');
    }
  };
  
  // Analytics
  analytics = {
    getDashboard: async () => {
      const data: AnalyticsData = {
        totalSessions: this.db.sessions.length,
        averageProgress: this.db.children.reduce((acc, child) => acc + child.overallProgress, 0) / this.db.children.length,
        activeChildren: this.db.children.filter(c => c.isActive).length,
        totalAchievements: this.db.childAchievements.length,
        weeklyProgress: [
          { week: 'Week 1', progress: 65 },
          { week: 'Week 2', progress: 72 },
          { week: 'Week 3', progress: 78 },
          { week: 'Week 4', progress: 85 }
        ],
        subjectPerformance: [
          { subject: 'AI', average: 85 },
          { subject: 'Robotics', average: 78 },
          { subject: 'Programming', average: 82 }
        ],
        attendanceRate: 96
      };
      return this.success(data);
    },
    
    getChildAnalytics: async (childId: string) => {
      const child = this.db.children.find(c => c.id === childId);
      if (!child) {
        return this.error('Child not found');
      }
      
      const data: AnalyticsData = {
        totalSessions: this.db.sessions.filter(s => s.childId === childId).length,
        averageProgress: child.overallProgress,
        activeChildren: 1,
        totalAchievements: this.db.childAchievements.filter(ca => ca.childId === childId).length,
        weeklyProgress: [
          { week: 'Week 1', progress: child.overallProgress - 20 },
          { week: 'Week 2', progress: child.overallProgress - 15 },
          { week: 'Week 3', progress: child.overallProgress - 10 },
          { week: 'Week 4', progress: child.overallProgress }
        ],
        subjectPerformance: [
          { subject: 'AI', average: child.overallProgress + 5 },
          { subject: 'Robotics', average: child.overallProgress - 5 },
          { subject: 'Programming', average: child.overallProgress }
        ],
        attendanceRate: 95
      };
      return this.success(data);
    }
  };
}

// Export singleton instance
export const api = new ApiService();
export default api;