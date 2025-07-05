import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Calendar, User, Video, Star, Clock, CheckCircle } from "lucide-react";

const ChildProfile = () => {
  const { id } = useParams();
  const [expandedSession, setExpandedSession] = useState<number | null>(null);

  // Mock data - Replace with Supabase data
  const child = {
    id: parseInt(id || "1"),
    name: "Emma Johnson",
    age: 10,
    avatar: "/placeholder.svg",
    currentModule: "Robot Programming Basics",
    progress: 75,
    sessionsCompleted: 8,
    totalSessions: 12,
    joinDate: "2023-09-15",
    nextSession: "2024-01-22"
  };

  const sessions = [
    {
      id: 1,
      title: "Introduction to Robotics",
      date: "2024-01-15",
      duration: "45 min",
      status: "completed",
      teacherFeedback: "Emma showed excellent enthusiasm during her first robotics session! She quickly grasped the concept of programming basic movements and successfully made her robot move forward, backward, and turn. Her curiosity about how robots 'think' led to great questions about sensors and decision-making.",
      studentReflection: "I loved making the robot dance! It was so cool to see it follow my commands. I want to learn how to make it avoid obstacles next time.",
      videoUrl: "/demo-video-1.mp4",
      achievements: ["First Robot Program", "Curiosity Badge"]
    },
    {
      id: 2,
      title: "Sensor Integration",
      date: "2024-01-08",
      duration: "60 min",
      status: "completed",
      teacherFeedback: "Emma demonstrated remarkable problem-solving skills when working with ultrasonic sensors. She independently figured out how to use the sensor data to make her robot stop before hitting walls. Her logical thinking process was impressive for her age group.",
      studentReflection: "The sensors are like robot eyes! I made my robot stop when something was too close. It felt like magic but I know it's really science.",
      videoUrl: "/demo-video-2.mp4",
      achievements: ["Sensor Master", "Problem Solver"]
    },
    {
      id: 3,
      title: "AI Pattern Recognition",
      date: "2024-01-01",
      duration: "50 min",
      status: "completed",
      teacherFeedback: "Today Emma explored basic AI concepts through color recognition challenges. She programmed her robot to identify different colored objects and sort them accordingly. Her attention to detail in fine-tuning the color detection parameters was exceptional.",
      studentReflection: "Teaching the robot to see colors was amazing! It's like training a pet but with code. I want to teach it to recognize shapes next.",
      videoUrl: "/demo-video-3.mp4",
      achievements: ["AI Explorer", "Pattern Detective"]
    }
  ];

  const toggleSession = (sessionId: number) => {
    setExpandedSession(expandedSession === sessionId ? null : sessionId);
  };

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
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center text-white font-bold">
                X
              </div>
              <span className="text-xl font-bold text-foreground">xLabs</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Child Info Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 animate-fade-in">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={child.avatar} alt={child.name} />
                <AvatarFallback className="bg-gradient-primary text-white text-lg">
                  {child.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold text-foreground">{child.name}</h1>
                <p className="text-muted-foreground">Age {child.age} • Joined {new Date(child.joinDate).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                <CheckCircle className="w-3 h-3 mr-1" />
                {child.sessionsCompleted} Sessions Completed
              </Badge>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                <Calendar className="w-3 h-3 mr-1" />
                Next: {new Date(child.nextSession).toLocaleDateString()}
              </Badge>
            </div>
          </div>

          {/* Progress Overview */}
          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-accent" />
                <span>Current Learning Module</span>
              </CardTitle>
              <CardDescription>{child.currentModule}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm text-muted-foreground">{child.progress}% Complete</span>
              </div>
              <Progress value={child.progress} className="h-3" />
              <div className="grid grid-cols-3 gap-4 text-center text-sm">
                <div>
                  <div className="font-semibold text-primary">{child.sessionsCompleted}</div>
                  <div className="text-muted-foreground">Completed</div>
                </div>
                <div>
                  <div className="font-semibold text-accent">{child.totalSessions - child.sessionsCompleted}</div>
                  <div className="text-muted-foreground">Remaining</div>
                </div>
                <div>
                  <div className="font-semibold text-success">15</div>
                  <div className="text-muted-foreground">Achievements</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs for Different Views */}
          <Tabs defaultValue="timeline" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="timeline">Learning Timeline</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
              <TabsTrigger value="videos">Session Videos</TabsTrigger>
            </TabsList>

            <TabsContent value="timeline" className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Learning Journey</h3>
                <div className="space-y-4">
                  {sessions.map((session, index) => (
                    <Card 
                      key={session.id} 
                      className={`transition-all duration-300 hover:shadow-card-hover cursor-pointer animate-scale-in ${
                        expandedSession === session.id ? 'ring-2 ring-primary/20' : ''
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                      onClick={() => toggleSession(session.id)}
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold text-sm">
                              {sessions.length - index}
                            </div>
                            <div>
                              <CardTitle className="text-lg">{session.title}</CardTitle>
                              <CardDescription className="flex items-center space-x-3">
                                <span className="flex items-center space-x-1">
                                  <Calendar className="w-3 h-3" />
                                  <span>{new Date(session.date).toLocaleDateString()}</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{session.duration}</span>
                                </span>
                              </CardDescription>
                            </div>
                          </div>
                          <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Completed
                          </Badge>
                        </div>
                      </CardHeader>

                      {expandedSession === session.id && (
                        <CardContent className="space-y-6 animate-fade-in">
                          <Separator />
                          
                          {/* Teacher Feedback */}
                          <div className="space-y-3">
                            <h4 className="font-semibold text-foreground flex items-center space-x-2">
                              <User className="w-4 h-4 text-primary" />
                              <span>Teacher Feedback</span>
                            </h4>
                            <div className="bg-primary/5 border-l-4 border-primary p-4 rounded-r-lg">
                              <p className="text-sm text-foreground leading-relaxed">
                                {session.teacherFeedback}
                              </p>
                            </div>
                          </div>

                          {/* Student Reflection */}
                          <div className="space-y-3">
                            <h4 className="font-semibold text-foreground flex items-center space-x-2">
                              <Star className="w-4 h-4 text-accent" />
                              <span>Emma's Reflection</span>
                            </h4>
                            <div className="bg-accent/5 border-l-4 border-accent p-4 rounded-r-lg">
                              <p className="text-sm text-foreground leading-relaxed italic">
                                "{session.studentReflection}"
                              </p>
                            </div>
                          </div>

                          {/* Session Video */}
                          <div className="space-y-3">
                            <h4 className="font-semibold text-foreground flex items-center space-x-2">
                              <Video className="w-4 h-4 text-success" />
                              <span>Session Recording</span>
                            </h4>
                            <div className="bg-muted rounded-lg p-8 text-center">
                              <Video className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                              <p className="text-muted-foreground mb-4">
                                Session video will be available here
                              </p>
                              <Button variant="outline" disabled>
                                Play Video
                              </Button>
                            </div>
                          </div>

                          {/* Achievements */}
                          {session.achievements.length > 0 && (
                            <div className="space-y-3">
                              <h4 className="font-semibold text-foreground">Session Achievements</h4>
                              <div className="flex flex-wrap gap-2">
                                {session.achievements.map((achievement, i) => (
                                  <Badge key={i} variant="outline" className="bg-warning/10 text-warning border-warning/20">
                                    <Star className="w-3 h-3 mr-1" />
                                    {achievement}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </CardContent>
                      )}
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="achievements">
              <Card>
                <CardHeader>
                  <CardTitle>All Achievements</CardTitle>
                  <CardDescription>Celebrating Emma's learning milestones</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Star className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Achievement gallery coming soon</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="videos">
              <Card>
                <CardHeader>
                  <CardTitle>Session Videos</CardTitle>
                  <CardDescription>Watch Emma's learning journey unfold</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Video className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Video gallery coming soon</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default ChildProfile;