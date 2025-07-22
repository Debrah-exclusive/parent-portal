import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Calendar, User, Video, Star, Clock, CheckCircle, MessageSquare, Lightbulb, BarChart3, Award, TrendingUp, Brain, Cpu, Wrench } from "lucide-react";

const ChildProfile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data - Replace with Supabase data
  const child = {
    id: parseInt(id || "1"),
    name: "Emma Johnson",
    age: 10,
    grade: "7th Grade",
    program: "XLABS Student",
    avatar: "/placeholder.svg",
    currentModule: "Robot Programming Basics",
    progress: 75,
    sessionsCompleted: 8,
    totalSessions: 12,
    joinDate: "2023-09-15",
    nextSession: "2024-01-22",
    overallGrade: 92,
    attendance: 96,
    achievements: 3
  };

  const instructorFeedback = [
    {
      id: 1,
      instructor: "Dr. Sarah Chen",
      subject: "AI Fundamentals",
      date: "2024-01-15",
      feedback: "Emma showed exceptional understanding of machine learning concepts this week. She asked thoughtful questions about bias in AI systems and demonstrated strong critical thinking skills.",
      tags: ["Critical Thinking", "Engagement", "Ethics Understanding"]
    },
    {
      id: 2,
      instructor: "Prof. Mike Rodriguez",
      subject: "Robotics Lab",
      date: "2024-01-12",
      feedback: "Great progress on the Arduino project! Emma's robot successfully navigated the obstacle course. She's showing strong problem-solving skills when debugging code.",
      tags: ["Problem Solving", "Technical Skills", "Persistence"]
    },
    {
      id: 3,
      instructor: "Ms. Lisa Park",
      subject: "STEM Foundations",
      date: "2024-01-10",
      feedback: "Emma continues to excel in mathematical reasoning and shows great enthusiasm for collaborative projects.",
      tags: ["Mathematical Reasoning", "Collaboration", "Leadership"]
    }
  ];

  const aiRecommendations = [
    {
      id: 1,
      title: "Discuss AI Ethics at Dinner",
      description: "Emma is excelling in AI ethics. Ask her about the difference between narrow and general AI.",
      difficulty: "Easy",
      duration: "10 minutes",
      category: "discussion"
    },
    {
      id: 2,
      title: "Build a Simple Robot Together",
      description: "Try building a basic robot using household items to reinforce her robotics learning.",
      difficulty: "Medium",
      duration: "30 minutes",
      category: "activity"
    },
    {
      id: 3,
      title: "Watch: How Computers Learn",
      description: "A great video that explains machine learning concepts Emma is currently studying.",
      difficulty: "Easy",
      duration: "15 minutes",
      category: "video"
    }
  ];

  const subjects = [
    {
      name: "Artificial Intelligence",
      grade: 92,
      progress: 85,
      topics: ["Machine Learning Basics", "Ethics in AI"]
    },
    {
      name: "Robotics",
      grade: 88,
      progress: 78,
      topics: ["Arduino Programming", "Sensor Integration"]
    },
    {
      name: "STEM Foundations",
      grade: 95,
      progress: 92,
      topics: ["Problem Solving", "Critical Thinking"]
    }
  ];

  const attendanceData = [
    { week: "Week 1", attendance: 100 },
    { week: "Week 2", attendance: 95 },
    { week: "Week 3", attendance: 100 },
    { week: "Week 4", attendance: 90 },
    { week: "Week 5", attendance: 100 },
    { week: "Week 6", attendance: 100 }
  ];

  const recentAchievements = [
    {
      title: "AI Ethics Champion",
      date: "2024-01-15",
      type: "new"
    },
    {
      title: "Robot Builder Pro",
      date: "2024-01-12",
      type: "new"
    },
    {
      title: "Problem Solver",
      date: "2024-01-10",
      type: "new"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center space-x-2">
              <img 
                src="/lovable-uploads/92374a6a-a81e-4843-b395-9c4d33ec6e24.png" 
                alt="xLabs" 
                className="h-12 w-auto"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Student Info Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 animate-fade-in">
            <div className="flex items-center space-x-4">
              <Avatar className="w-20 h-20">
                <AvatarImage src={child.avatar} alt={child.name} />
                <AvatarFallback className="bg-gradient-primary text-white text-xl">
                  {child.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold text-foreground">{child.name}</h1>
                <p className="text-muted-foreground">{child.grade} • {child.program}</p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b">
            <nav className="flex space-x-8">
              {[
                { id: 'overview', label: 'Overview', icon: BarChart3 },
                { id: 'subjects', label: 'Subjects', icon: Brain },
                { id: 'attendance', label: 'Attendance', icon: Calendar },
                { id: 'insights', label: 'Insights', icon: TrendingUp }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-primary text-primary'
                        : 'border-transparent text-muted-foreground hover:text-foreground hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Performance Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100 text-sm">Overall Grade</p>
                        <p className="text-3xl font-bold">{child.overallGrade}%</p>
                        <p className="text-blue-100 text-sm">Excellent performance</p>
                      </div>
                      <BarChart3 className="w-8 h-8 text-blue-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-100 text-sm">Attendance</p>
                        <p className="text-3xl font-bold">{child.attendance}%</p>
                        <p className="text-green-100 text-sm">Outstanding consistency</p>
                      </div>
                      <Calendar className="w-8 h-8 text-green-200" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100 text-sm">Achievements</p>
                        <p className="text-3xl font-bold">{child.achievements}</p>
                        <p className="text-purple-100 text-sm">This month</p>
                      </div>
                      <Award className="w-8 h-8 text-purple-200" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Instructor Feedback */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MessageSquare className="w-5 h-5 text-primary" />
                      <span>Instructor Feedback</span>
                    </CardTitle>
                    <CardDescription>Recent notes and observations from Emma's teachers</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {instructorFeedback.map((feedback) => (
                      <div key={feedback.id} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="font-semibold text-sm">{feedback.instructor}</div>
                            <Badge variant="outline" className="text-xs">{feedback.subject}</Badge>
                          </div>
                          <div className="text-xs text-muted-foreground">{new Date(feedback.date).toLocaleDateString()}</div>
                        </div>
                        <p className="text-sm text-foreground leading-relaxed">{feedback.feedback}</p>
                        <div className="flex flex-wrap gap-1">
                          {feedback.tags.map((tag, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">{tag}</Badge>
                          ))}
                        </div>
                        {feedback.id < instructorFeedback.length && <Separator />}
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* AI-Powered Recommendations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Lightbulb className="w-5 h-5 text-accent" />
                      <span>AI-Powered Recommendations</span>
                    </CardTitle>
                    <CardDescription>Personalized suggestions to support Emma's learning at home</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {aiRecommendations.map((rec) => (
                      <div key={rec.id} className="space-y-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-2">
                            {rec.category === 'discussion' && <MessageSquare className="w-4 h-4 text-blue-500" />}
                            {rec.category === 'activity' && <Wrench className="w-4 h-4 text-orange-500" />}
                            {rec.category === 'video' && <Video className="w-4 h-4 text-green-500" />}
                            <h4 className="font-semibold text-sm">{rec.title}</h4>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge variant={rec.difficulty === 'Easy' ? 'secondary' : 'outline'} className="text-xs">
                              {rec.difficulty}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{rec.duration}</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{rec.description}</p>
                        <Button size="sm" variant="outline" className="w-full">
                          Try This
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Subject Progress and Recent Achievements */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <span>Subject Progress</span>
                    </CardTitle>
                    <CardDescription>Current performance across all subjects</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {subjects.map((subject, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-sm">{subject.name}</span>
                            <span className="text-sm font-semibold">{subject.grade}%</span>
                          </div>
                          <Progress value={subject.progress} className="h-2" />
                          <div className="flex flex-wrap gap-1">
                            {subject.topics.map((topic, topicIndex) => (
                              <Badge key={topicIndex} variant="outline" className="text-xs">{topic}</Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Award className="w-5 h-5 text-purple-500" />
                      <span>Recent Achievements</span>
                    </CardTitle>
                    <CardDescription>Latest badges and milestones</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentAchievements.map((achievement, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                              <Award className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <p className="font-semibold text-sm">{achievement.title}</p>
                              <p className="text-xs text-muted-foreground">{new Date(achievement.date).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className="text-xs">New</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Subjects Tab */}
          {activeTab === 'subjects' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {subjects.map((subject, index) => {
                  const icons = [Brain, Cpu, Wrench];
                  const Icon = icons[index % icons.length];
                  const colors = [
                    'from-blue-500 to-blue-600',
                    'from-orange-500 to-orange-600', 
                    'from-green-500 to-green-600'
                  ];
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-center space-x-3">
                          <div className={`w-12 h-12 bg-gradient-to-br ${colors[index]} rounded-lg flex items-center justify-center`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{subject.name}</CardTitle>
                            <CardDescription>Current Grade: {subject.grade}%</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Progress</span>
                            <span className="text-sm text-muted-foreground">{subject.progress}%</span>
                          </div>
                          <Progress value={subject.progress} className="h-2" />
                        </div>
                        <div>
                          <p className="text-sm font-medium mb-2">Current Topics</p>
                          <div className="flex flex-wrap gap-1">
                            {subject.topics.map((topic, topicIndex) => (
                              <Badge key={topicIndex} variant="outline" className="text-xs">{topic}</Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Attendance Tab */}
          {activeTab === 'attendance' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Calendar className="w-5 h-5 text-green-500" />
                      <span>Attendance Overview</span>
                    </CardTitle>
                    <CardDescription>Weekly attendance tracking</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {attendanceData.map((week, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm font-medium">{week.week}</span>
                          <div className="flex items-center space-x-2">
                            <Progress value={week.attendance} className="w-24 h-2" />
                            <span className="text-sm font-semibold w-12">{week.attendance}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Clock className="w-5 h-5 text-blue-500" />
                      <span>Punctuality Stats</span>
                    </CardTitle>
                    <CardDescription>On-time arrival tracking</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">This Week</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-semibold text-green-600">100% On Time</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">This Month</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-semibold text-green-600">98% On Time</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Overall</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-semibold text-green-600">96% On Time</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Insights Tab */}
          {activeTab === 'insights' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <span>Learning Analytics</span>
                  </CardTitle>
                  <CardDescription>Detailed insights into Emma's learning patterns</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Advanced analytics coming soon</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ChildProfile;