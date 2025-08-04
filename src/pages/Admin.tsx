import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Settings,
  Users,
  BookOpen,
  Award,
  MessageSquare,
  Brain,
  Calendar,
  BarChart3,
  Plus,
  Edit,
  Trash2,
  Save,
  Globe,
  Video,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import api from '@/services/api';
import {
  Child,
  Achievement,
  Subject,
  InstructorFeedback,
  AIRecommendation,
  SiteContent,
  Feature,
  Session,
  Meeting,
  AnalyticsData
} from '@/types/api';

type NotificationType = 'success' | 'error' | 'info';

interface Notification {
  type: NotificationType;
  message: string;
}

const Admin: React.FC = () => {
  // State for notifications
  const [notification, setNotification] = useState<Notification | null>(null);
  
  // State for loading
  const [loading, setLoading] = useState<{ [key: string]: boolean }>({});
  
  // Data states
  const [children, setChildren] = useState<Child[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [feedback, setFeedback] = useState<InstructorFeedback[]>([]);
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [siteContent, setSiteContent] = useState<SiteContent[]>([]);
  const [features, setFeatures] = useState<Feature[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  
  // Form states
  const [newChild, setNewChild] = useState({
    parentId: '',
    firstName: '',
    lastName: '',
    age: 0,
    grade: '',
    currentModule: '',
    overallProgress: 0
  });
  
  const [newAchievement, setNewAchievement] = useState({
    title: '',
    description: '',
    category: 'academic' as const,
    difficulty: 'beginner' as const,
    points: 0,
    requirements: [] as string[]
  });
  
  const [newSubject, setNewSubject] = useState({
    name: '',
    description: '',
    category: '',
    difficulty: 'beginner' as const
  });
  
  const [newFeedback, setNewFeedback] = useState({
    sessionId: '',
    instructorId: '',
    childId: '',
    subject: '',
    feedback: '',
    rating: 5,
    tags: [] as string[]
  });
  
  const [newRecommendation, setNewRecommendation] = useState({
    childId: '',
    title: '',
    description: '',
    category: 'discussion' as const,
    difficulty: 'easy' as const,
    estimatedDuration: 0,
    targetAudience: 'parent' as const
  });
  
  const [newFeature, setNewFeature] = useState({
    title: '',
    description: '',
    page: 'home',
    order: 1
  });
  
  const [newSession, setNewSession] = useState({
    childId: '',
    instructorId: '',
    subjectId: '',
    title: '',
    description: '',
    scheduledDate: '',
    duration: 60,
    type: 'individual' as const
  });
  
  const [newMeeting, setNewMeeting] = useState({
    parentId: '',
    instructorId: '',
    title: '',
    description: '',
    scheduledDate: '',
    duration: 30,
    type: 'consultation' as const
  });
  
  // Content editing states
  const [editingContent, setEditingContent] = useState<{ [key: string]: string }>({});
  
  // Utility functions
  const showNotification = (type: NotificationType, message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };
  
  const setLoadingState = (key: string, isLoading: boolean) => {
    setLoading(prev => ({ ...prev, [key]: isLoading }));
  };
  
  // Data fetching functions
  const fetchAllData = async () => {
    setLoadingState('initial', true);
    try {
      const [childrenRes, achievementsRes, subjectsRes, contentRes, featuresRes, sessionsRes, meetingsRes, analyticsRes] = await Promise.all([
        api.children.getAll(),
        api.achievements.getAll(),
        api.subjects.getAll(),
        api.content.getAll(),
        api.features.getAll(),
        api.sessions.getAll(),
        api.meetings.getAll(),
        api.analytics.getDashboard()
      ]);
      
      if (childrenRes.success) setChildren(childrenRes.data);
      if (achievementsRes.success) setAchievements(achievementsRes.data);
      if (subjectsRes.success) setSubjects(subjectsRes.data);
      if (contentRes.success) setSiteContent(contentRes.data);
      if (featuresRes.success) setFeatures(featuresRes.data);
      if (sessionsRes.success) setSessions(sessionsRes.data);
      if (meetingsRes.success) setMeetings(meetingsRes.data);
      if (analyticsRes.success) setAnalytics(analyticsRes.data);
      
      showNotification('success', 'Data loaded successfully');
    } catch (error) {
      showNotification('error', 'Failed to load data');
    } finally {
      setLoadingState('initial', false);
    }
  };
  
  useEffect(() => {
    fetchAllData();
  }, []);
  
  // CRUD operations
  const handleCreateChild = async () => {
    setLoadingState('createChild', true);
    try {
      const result = await api.children.create({
        ...newChild,
        avatar: '/placeholder.svg',
        enrollmentDate: new Date().toISOString(),
        isActive: true
      });
      
      if (result.success) {
        setChildren(prev => [...prev, result.data]);
        setNewChild({
          parentId: '',
          firstName: '',
          lastName: '',
          age: 0,
          grade: '',
          currentModule: '',
          overallProgress: 0
        });
        showNotification('success', 'Child created successfully');
      } else {
        showNotification('error', result.error || 'Failed to create child');
      }
    } catch (error) {
      showNotification('error', 'Failed to create child');
    } finally {
      setLoadingState('createChild', false);
    }
  };
  
  const handleDeleteChild = async (id: string) => {
    setLoadingState('deleteChild', true);
    try {
      const result = await api.children.delete(id);
      if (result.success) {
        setChildren(prev => prev.filter(c => c.id !== id));
        showNotification('success', 'Child deleted successfully');
      } else {
        showNotification('error', result.error || 'Failed to delete child');
      }
    } catch (error) {
      showNotification('error', 'Failed to delete child');
    } finally {
      setLoadingState('deleteChild', false);
    }
  };
  
  const handleCreateAchievement = async () => {
    setLoadingState('createAchievement', true);
    try {
      const result = await api.achievements.create({
        ...newAchievement,
        isActive: true
      });
      
      if (result.success) {
        setAchievements(prev => [...prev, result.data]);
        setNewAchievement({
          title: '',
          description: '',
          category: 'academic',
          difficulty: 'beginner',
          points: 0,
          requirements: []
        });
        showNotification('success', 'Achievement created successfully');
      } else {
        showNotification('error', result.error || 'Failed to create achievement');
      }
    } catch (error) {
      showNotification('error', 'Failed to create achievement');
    } finally {
      setLoadingState('createAchievement', false);
    }
  };
  
  const handleDeleteAchievement = async (id: string) => {
    setLoadingState('deleteAchievement', true);
    try {
      const result = await api.achievements.delete(id);
      if (result.success) {
        setAchievements(prev => prev.filter(a => a.id !== id));
        showNotification('success', 'Achievement deleted successfully');
      } else {
        showNotification('error', result.error || 'Failed to delete achievement');
      }
    } catch (error) {
      showNotification('error', 'Failed to delete achievement');
    } finally {
      setLoadingState('deleteAchievement', false);
    }
  };
  
  const handleCreateSubject = async () => {
    setLoadingState('createSubject', true);
    try {
      const result = await api.subjects.create({
        ...newSubject,
        category: newSubject.category as "ai" | "robotics" | "programming" | "stem",
        prerequisites: [],
        isActive: true
      });
      
      if (result.success) {
        setSubjects(prev => [...prev, result.data]);
        setNewSubject({
          name: '',
          description: '',
          category: '',
          difficulty: 'beginner'
        });
        showNotification('success', 'Subject created successfully');
      } else {
        showNotification('error', result.error || 'Failed to create subject');
      }
    } catch (error) {
      showNotification('error', 'Failed to create subject');
    } finally {
      setLoadingState('createSubject', false);
    }
  };
  
  const handleDeleteSubject = async (id: string) => {
    setLoadingState('deleteSubject', true);
    try {
      const result = await api.subjects.delete(id);
      if (result.success) {
        setSubjects(prev => prev.filter(s => s.id !== id));
        showNotification('success', 'Subject deleted successfully');
      } else {
        showNotification('error', result.error || 'Failed to delete subject');
      }
    } catch (error) {
      showNotification('error', 'Failed to delete subject');
    } finally {
      setLoadingState('deleteSubject', false);
    }
  };
  
  const handleCreateFeature = async () => {
    setLoadingState('createFeature', true);
    try {
      const result = await api.features.create({
        ...newFeature,
        page: newFeature.page as "home" | "dashboard",
        isActive: true
      });
      
      if (result.success) {
        setFeatures(prev => [...prev, result.data]);
        setNewFeature({
          title: '',
          description: '',
          page: 'home',
          order: 1
        });
        showNotification('success', 'Feature created successfully');
      } else {
        showNotification('error', result.error || 'Failed to create feature');
      }
    } catch (error) {
      showNotification('error', 'Failed to create feature');
    } finally {
      setLoadingState('createFeature', false);
    }
  };
  
  const handleDeleteFeature = async (id: string) => {
    setLoadingState('deleteFeature', true);
    try {
      const result = await api.features.delete(id);
      if (result.success) {
        setFeatures(prev => prev.filter(f => f.id !== id));
        showNotification('success', 'Feature deleted successfully');
      } else {
        showNotification('error', result.error || 'Failed to delete feature');
      }
    } catch (error) {
      showNotification('error', 'Failed to delete feature');
    } finally {
      setLoadingState('deleteFeature', false);
    }
  };
  
  const handleCreateSession = async () => {
    setLoadingState('createSession', true);
    try {
      const result = await api.sessions.create({
        ...newSession,
        status: 'scheduled'
      });
      
      if (result.success) {
        setSessions(prev => [...prev, result.data]);
        setNewSession({
          childId: '',
          instructorId: '',
          subjectId: '',
          title: '',
          description: '',
          scheduledDate: '',
          duration: 60,
          type: 'individual'
        });
        showNotification('success', 'Session created successfully');
      } else {
        showNotification('error', result.error || 'Failed to create session');
      }
    } catch (error) {
      showNotification('error', 'Failed to create session');
    } finally {
      setLoadingState('createSession', false);
    }
  };
  
  const handleCreateMeeting = async () => {
    setLoadingState('createMeeting', true);
    try {
      const result = await api.meetings.create({
        ...newMeeting,
        type: 'general', // Changed from 'consultation' to valid meeting type
        status: 'scheduled'
      });
      
      if (result.success) {
        setMeetings(prev => [...prev, result.data]);
        setNewMeeting({
          parentId: '',
          instructorId: '',
          title: '',
          description: '',
          scheduledDate: '',
          duration: 30,
          type: 'consultation'
        });
        showNotification('success', 'Meeting scheduled successfully');
      } else {
        showNotification('error', result.error || 'Failed to schedule meeting');
      }
    } catch (error) {
      showNotification('error', 'Failed to schedule meeting');
    } finally {
      setLoadingState('createMeeting', false);
    }
  };
  
  const handleUpdateContent = async (key: string) => {
    setLoadingState('updateContent', true);
    try {
      const value = editingContent[key];
      const result = await api.content.update(key, value);
      
      if (result.success) {
        setSiteContent(prev => prev.map(c => c.key === key ? result.data : c));
        setEditingContent(prev => ({ ...prev, [key]: '' }));
        showNotification('success', 'Content updated successfully');
      } else {
        showNotification('error', result.error || 'Failed to update content');
      }
    } catch (error) {
      showNotification('error', 'Failed to update content');
    } finally {
      setLoadingState('updateContent', false);
    }
  };
  
  if (loading.initial) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage all aspects of the learning platform</p>
        </div>
        
        {notification && (
          <Alert className={`mb-6 ${notification.type === 'error' ? 'border-red-500 bg-red-50' : notification.type === 'success' ? 'border-green-500 bg-green-50' : 'border-blue-500 bg-blue-50'}`}>
            {notification.type === 'error' ? <AlertCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
            <AlertDescription className={notification.type === 'error' ? 'text-red-700' : notification.type === 'success' ? 'text-green-700' : 'text-blue-700'}>
              {notification.message}
            </AlertDescription>
          </Alert>
        )}
        
        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="content" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Content
            </TabsTrigger>
            <TabsTrigger value="children" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Children
            </TabsTrigger>
            <TabsTrigger value="sessions" className="flex items-center gap-2">
              <Video className="h-4 w-4" />
              Sessions
            </TabsTrigger>
            <TabsTrigger value="subjects" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Subjects
            </TabsTrigger>
            <TabsTrigger value="achievements" className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="features" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Features
            </TabsTrigger>
            <TabsTrigger value="meetings" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Meetings
            </TabsTrigger>
          </TabsList>
          
          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
                  <Video className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics?.totalSessions || 0}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Children</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics?.activeChildren || 0}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Progress</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{Math.round(analytics?.averageProgress || 0)}%</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Achievements</CardTitle>
                  <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics?.totalAchievements || 0}</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          {/* Content Management Tab */}
          <TabsContent value="content">
            <Card>
              <CardHeader>
                <CardTitle>Site Content Management</CardTitle>
                <CardDescription>Edit text content across the platform</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {siteContent.map((content) => (
                  <div key={content.id} className="space-y-2">
                    <Label className="text-sm font-medium capitalize">
                      {content.key.replace(/_/g, ' ')} ({content.page})
                    </Label>
                    <div className="flex gap-2">
                      <Textarea
                        value={editingContent[content.key] !== undefined ? editingContent[content.key] : content.value}
                        onChange={(e) => setEditingContent(prev => ({ ...prev, [content.key]: e.target.value }))}
                        className="flex-1"
                      />
                      <Button
                        onClick={() => handleUpdateContent(content.key)}
                        disabled={loading.updateContent || editingContent[content.key] === undefined || editingContent[content.key] === content.value}
                        size="sm"
                      >
                        <Save className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Children Management Tab */}
          <TabsContent value="children">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Add New Child</CardTitle>
                  <CardDescription>Register a new student</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={newChild.firstName}
                        onChange={(e) => setNewChild(prev => ({ ...prev, firstName: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={newChild.lastName}
                        onChange={(e) => setNewChild(prev => ({ ...prev, lastName: e.target.value }))}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="age">Age</Label>
                      <Input
                        id="age"
                        type="number"
                        value={newChild.age}
                        onChange={(e) => setNewChild(prev => ({ ...prev, age: parseInt(e.target.value) || 0 }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="grade">Grade</Label>
                      <Input
                        id="grade"
                        value={newChild.grade}
                        onChange={(e) => setNewChild(prev => ({ ...prev, grade: e.target.value }))}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="currentModule">Current Module</Label>
                    <Input
                      id="currentModule"
                      value={newChild.currentModule}
                      onChange={(e) => setNewChild(prev => ({ ...prev, currentModule: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="parentId">Parent ID</Label>
                    <Input
                      id="parentId"
                      value={newChild.parentId}
                      onChange={(e) => setNewChild(prev => ({ ...prev, parentId: e.target.value }))}
                    />
                  </div>
                  
                  <Button
                    onClick={handleCreateChild}
                    disabled={loading.createChild || !newChild.firstName || !newChild.lastName}
                    className="w-full"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Child
                  </Button>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Enrolled Children</CardTitle>
                  <CardDescription>Manage existing students</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {children.map((child) => (
                      <div key={child.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{child.firstName} {child.lastName}</h4>
                          <p className="text-sm text-gray-600">{child.grade} • {child.currentModule}</p>
                          <p className="text-sm text-gray-500">Progress: {child.overallProgress}%</p>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeleteChild(child.id)}
                          disabled={loading.deleteChild}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          {/* Sessions Tab */}
          <TabsContent value="sessions">
            <Card>
              <CardHeader>
                <CardTitle>Create New Session</CardTitle>
                <CardDescription>Schedule a learning session</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="sessionTitle">Session Title</Label>
                    <Input
                      id="sessionTitle"
                      value={newSession.title}
                      onChange={(e) => setNewSession(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="sessionDate">Scheduled Date</Label>
                    <Input
                      id="sessionDate"
                      type="datetime-local"
                      value={newSession.scheduledDate}
                      onChange={(e) => setNewSession(prev => ({ ...prev, scheduledDate: e.target.value }))}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="sessionDescription">Description</Label>
                  <Textarea
                    id="sessionDescription"
                    value={newSession.description}
                    onChange={(e) => setNewSession(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="sessionChild">Child ID</Label>
                    <Select value={newSession.childId} onValueChange={(value) => setNewSession(prev => ({ ...prev, childId: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select child" />
                      </SelectTrigger>
                      <SelectContent>
                        {children.map((child) => (
                          <SelectItem key={child.id} value={child.id}>
                            {child.firstName} {child.lastName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="sessionSubject">Subject ID</Label>
                    <Select value={newSession.subjectId} onValueChange={(value) => setNewSession(prev => ({ ...prev, subjectId: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map((subject) => (
                          <SelectItem key={subject.id} value={subject.id}>
                            {subject.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="sessionDuration">Duration (minutes)</Label>
                    <Input
                      id="sessionDuration"
                      type="number"
                      value={newSession.duration}
                      onChange={(e) => setNewSession(prev => ({ ...prev, duration: parseInt(e.target.value) || 60 }))}
                    />
                  </div>
                </div>
                
                <Button
                  onClick={handleCreateSession}
                  disabled={loading.createSession || !newSession.title || !newSession.childId}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Session
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Subjects Tab */}
          <TabsContent value="subjects">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Add New Subject</CardTitle>
                  <CardDescription>Create a new learning subject</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="subjectName">Subject Name</Label>
                    <Input
                      id="subjectName"
                      value={newSubject.name}
                      onChange={(e) => setNewSubject(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="subjectDescription">Description</Label>
                    <Textarea
                      id="subjectDescription"
                      value={newSubject.description}
                      onChange={(e) => setNewSubject(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="subjectCategory">Category</Label>
                      <Input
                        id="subjectCategory"
                        value={newSubject.category}
                        onChange={(e) => setNewSubject(prev => ({ ...prev, category: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="subjectDifficulty">Difficulty</Label>
                      <Select value={newSubject.difficulty} onValueChange={(value: any) => setNewSubject(prev => ({ ...prev, difficulty: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <Button
                    onClick={handleCreateSubject}
                    disabled={loading.createSubject || !newSubject.name}
                    className="w-full"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Subject
                  </Button>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Available Subjects</CardTitle>
                  <CardDescription>Manage existing subjects</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {subjects.map((subject) => (
                      <div key={subject.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{subject.name}</h4>
                          <p className="text-sm text-gray-600">{subject.description}</p>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="secondary">{subject.category}</Badge>
                            <Badge variant="outline">{subject.difficulty}</Badge>
                          </div>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeleteSubject(subject.id)}
                          disabled={loading.deleteSubject}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          {/* Achievements Tab */}
          <TabsContent value="achievements">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Create New Achievement</CardTitle>
                  <CardDescription>Design a new achievement badge</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="achievementTitle">Achievement Title</Label>
                    <Input
                      id="achievementTitle"
                      value={newAchievement.title}
                      onChange={(e) => setNewAchievement(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="achievementDescription">Description</Label>
                    <Textarea
                      id="achievementDescription"
                      value={newAchievement.description}
                      onChange={(e) => setNewAchievement(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="achievementCategory">Category</Label>
                      <Select value={newAchievement.category} onValueChange={(value: any) => setNewAchievement(prev => ({ ...prev, category: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="academic">Academic</SelectItem>
                          <SelectItem value="technical">Technical</SelectItem>
                          <SelectItem value="social">Social</SelectItem>
                          <SelectItem value="creative">Creative</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="achievementDifficulty">Difficulty</Label>
                      <Select value={newAchievement.difficulty} onValueChange={(value: any) => setNewAchievement(prev => ({ ...prev, difficulty: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="achievementPoints">Points</Label>
                      <Input
                        id="achievementPoints"
                        type="number"
                        value={newAchievement.points}
                        onChange={(e) => setNewAchievement(prev => ({ ...prev, points: parseInt(e.target.value) || 0 }))}
                      />
                    </div>
                  </div>
                  
                  <Button
                    onClick={handleCreateAchievement}
                    disabled={loading.createAchievement || !newAchievement.title}
                    className="w-full"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create Achievement
                  </Button>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Available Achievements</CardTitle>
                  <CardDescription>Manage existing achievements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {achievements.map((achievement) => (
                      <div key={achievement.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{achievement.title}</h4>
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="secondary">{achievement.category}</Badge>
                            <Badge variant="outline">{achievement.difficulty}</Badge>
                            <Badge>{achievement.points} pts</Badge>
                          </div>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeleteAchievement(achievement.id)}
                          disabled={loading.deleteAchievement}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          {/* Features Tab */}
          <TabsContent value="features">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Add New Feature</CardTitle>
                  <CardDescription>Create a new homepage feature</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="featureTitle">Feature Title</Label>
                    <Input
                      id="featureTitle"
                      value={newFeature.title}
                      onChange={(e) => setNewFeature(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="featureDescription">Description</Label>
                    <Textarea
                      id="featureDescription"
                      value={newFeature.description}
                      onChange={(e) => setNewFeature(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="featurePage">Page</Label>
                      <Input
                        id="featurePage"
                        value={newFeature.page}
                        onChange={(e) => setNewFeature(prev => ({ ...prev, page: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="featureOrder">Order</Label>
                      <Input
                        id="featureOrder"
                        type="number"
                        value={newFeature.order}
                        onChange={(e) => setNewFeature(prev => ({ ...prev, order: parseInt(e.target.value) || 1 }))}
                      />
                    </div>
                  </div>
                  
                  <Button
                    onClick={handleCreateFeature}
                    disabled={loading.createFeature || !newFeature.title}
                    className="w-full"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Feature
                  </Button>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Current Features</CardTitle>
                  <CardDescription>Manage homepage features</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {features.map((feature) => (
                      <div key={feature.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{feature.title}</h4>
                          <p className="text-sm text-gray-600">{feature.description}</p>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="secondary">{feature.page}</Badge>
                            <Badge variant="outline">Order: {feature.order}</Badge>
                          </div>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeleteFeature(feature.id)}
                          disabled={loading.deleteFeature}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          {/* Meetings Tab */}
          <TabsContent value="meetings">
            <Card>
              <CardHeader>
                <CardTitle>Schedule New Meeting</CardTitle>
                <CardDescription>Arrange a consultation with parents</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="meetingTitle">Meeting Title</Label>
                    <Input
                      id="meetingTitle"
                      value={newMeeting.title}
                      onChange={(e) => setNewMeeting(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="meetingDate">Scheduled Date</Label>
                    <Input
                      id="meetingDate"
                      type="datetime-local"
                      value={newMeeting.scheduledDate}
                      onChange={(e) => setNewMeeting(prev => ({ ...prev, scheduledDate: e.target.value }))}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="meetingDescription">Description</Label>
                  <Textarea
                    id="meetingDescription"
                    value={newMeeting.description}
                    onChange={(e) => setNewMeeting(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="meetingParent">Parent ID</Label>
                    <Input
                      id="meetingParent"
                      value={newMeeting.parentId}
                      onChange={(e) => setNewMeeting(prev => ({ ...prev, parentId: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="meetingInstructor">Instructor ID</Label>
                    <Input
                      id="meetingInstructor"
                      value={newMeeting.instructorId}
                      onChange={(e) => setNewMeeting(prev => ({ ...prev, instructorId: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="meetingDuration">Duration (minutes)</Label>
                    <Input
                      id="meetingDuration"
                      type="number"
                      value={newMeeting.duration}
                      onChange={(e) => setNewMeeting(prev => ({ ...prev, duration: parseInt(e.target.value) || 30 }))}
                    />
                  </div>
                </div>
                
                <Button
                  onClick={handleCreateMeeting}
                  disabled={loading.createMeeting || !newMeeting.title || !newMeeting.parentId}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Meeting
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;