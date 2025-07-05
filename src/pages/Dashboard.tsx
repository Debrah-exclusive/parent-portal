import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { User, Calendar, Video, Star, LogOut } from "lucide-react";

const Dashboard = () => {
  // Mock data - Replace with Supabase data
  const parentName = "Sarah Johnson";
  const children = [
    {
      id: 1,
      name: "Emma Johnson",
      age: 10,
      avatar: "/placeholder.svg",
      currentModule: "Robot Programming Basics",
      progress: 75,
      sessionsCompleted: 8,
      totalSessions: 12,
      lastSession: "2024-01-15",
      nextSession: "2024-01-22"
    },
    {
      id: 2,
      name: "Alex Johnson",
      age: 8,
      avatar: "/placeholder.svg",
      currentModule: "AI & Machine Learning Intro",
      progress: 45,
      sessionsCompleted: 5,
      totalSessions: 10,
      lastSession: "2024-01-14",
      nextSession: "2024-01-21"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center text-white font-bold">
              X
            </div>
            <span className="text-xl font-bold text-foreground">xLabs</span>
          </Link>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">Welcome, {parentName}</span>
            <Button variant="outline" size="sm">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="space-y-2 animate-fade-in">
            <h1 className="text-3xl font-bold text-foreground">
              Hi, {parentName.split(' ')[0]}! 👋
            </h1>
            <p className="text-muted-foreground">
              Track your children's amazing progress in AI and robotics education.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-up">
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-primary">
                  {children.reduce((acc, child) => acc + child.sessionsCompleted, 0)}
                </div>
                <p className="text-sm text-muted-foreground">Total Sessions</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-accent">
                  {Math.round(children.reduce((acc, child) => acc + child.progress, 0) / children.length)}%
                </div>
                <p className="text-sm text-muted-foreground">Avg Progress</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-success">
                  {children.length}
                </div>
                <p className="text-sm text-muted-foreground">Active Children</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-warning">
                  12
                </div>
                <p className="text-sm text-muted-foreground">Achievements</p>
              </CardContent>
            </Card>
          </div>

          {/* Children Cards */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Your Children</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {children.map((child, index) => (
                <Card 
                  key={child.id} 
                  className="hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer group animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={child.avatar} alt={child.name} />
                          <AvatarFallback className="bg-gradient-primary text-white">
                            {child.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{child.name}</CardTitle>
                          <CardDescription>Age {child.age}</CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                        Active
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Current Module</span>
                        <span className="text-sm text-muted-foreground">{child.progress}%</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{child.currentModule}</p>
                      <Progress value={child.progress} className="h-2" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Video className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">
                          {child.sessionsCompleted}/{child.totalSessions} sessions
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-accent" />
                        <span className="text-muted-foreground">
                          Next: {new Date(child.nextSession).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <Link to={`/child/${child.id}`}>
                      <Button className="w-full bg-gradient-primary hover:opacity-90 text-white shadow-card group-hover:shadow-glow transition-all">
                        <User className="w-4 h-4 mr-2" />
                        View Learning Journey
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-accent" />
                <span>Quick Actions</span>
              </CardTitle>
              <CardDescription>
                Stay engaged with your children's learning experience
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" className="flex-1">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Parent Meeting
                </Button>
                <Button variant="outline" className="flex-1">
                  <Video className="w-4 h-4 mr-2" />
                  Watch Recent Videos
                </Button>
                <Button variant="outline" className="flex-1">
                  <Star className="w-4 h-4 mr-2" />
                  View Achievements
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;