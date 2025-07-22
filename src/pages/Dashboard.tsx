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
      name: "Ava Johnson",
      age: 12,
      avatar: "/placeholder.svg",
      currentModule: "Exploration Bots",
      progress: 85,
      sessionsCompleted: 10,
      totalSessions: 12,
      lastSession: "2024-01-15",
      nextSession: "2024-01-22"
    },
    {
      id: 2,
      name: "Leo Johnson",
      age: 10,
      avatar: "/placeholder.svg",
      currentModule: "Drone Programming",
      progress: 65,
      sessionsCompleted: 8,
      totalSessions: 12,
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
            <img 
              src="/lovable-uploads/92374a6a-a81e-4843-b395-9c4d33ec6e24.png" 
              alt="xLabs" 
              className="h-10 w-auto"
            />
          </Link>
          <div className="flex items-center space-x-4">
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
            <h1 className="text-3xl font-sans font-medium text-foreground tracking-wide">
              Hello, {parentName.split(' ')[1]} family 👋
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
                  className="hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer group animate-scale-in rounded-3xl bg-gradient-to-br from-white via-gray-50 to-gray-100 border-0 shadow-lg overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <Avatar className="w-16 h-16 ring-4 ring-white shadow-lg">
                            <AvatarImage src={child.avatar} alt={child.name} className="object-cover" />
                            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-lg font-semibold">
                              {child.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-3 border-white flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        </div>
                        <div>
                          <CardTitle className="text-xl font-bold text-gray-800">{child.name}</CardTitle>
                          <CardDescription className="text-gray-600 font-medium">Age {child.age}</CardDescription>
                        </div>
                      </div>
                      <Badge className="bg-gradient-to-r from-green-400 to-green-500 text-white border-0 px-3 py-1 rounded-full shadow-md">
                        Active
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6 px-6 pb-6">
                    <div className="bg-white/70 rounded-2xl p-4 backdrop-blur-sm">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-gray-700">Current Module</span>
                        <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">{child.progress}%</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3 font-medium">{child.currentModule}</p>
                      <div className="relative">
                        <Progress value={child.progress} className="h-3 bg-gray-200 rounded-full overflow-hidden" />
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full transition-all duration-700" style={{width: `${child.progress}%`}}></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/50 rounded-xl p-3 flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center">
                          <Video className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium">Sessions</p>
                          <p className="text-sm font-bold text-gray-700">
                            {child.sessionsCompleted}/{child.totalSessions}
                          </p>
                        </div>
                      </div>
                      <div className="bg-white/50 rounded-xl p-3 flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full flex items-center justify-center">
                          <Calendar className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium">Next Session</p>
                          <p className="text-xs font-bold text-gray-700">
                            {new Date(child.nextSession).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>

                    <Link to={`/child/${child.id}`}>
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl py-3 font-semibold group-hover:scale-105">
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
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 backdrop-blur-md border border-white/60 shadow-lg rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 bg-white/20 backdrop-filter backdrop-blur-lg"></div>
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center shadow-inner">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <span>Quick Actions</span>
              </CardTitle>
              <CardDescription>
                Stay engaged with your children's learning experience
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link to="/schedule-meeting" className="w-full">
                  <Button variant="outline" className="w-full h-12 text-sm font-medium bg-white/30 backdrop-blur-sm border-white/40 hover:bg-white/50 hover:border-white/60 transition-all duration-200 rounded-xl shadow-sm hover:shadow-md text-foreground hover:text-foreground">
                    <Calendar className="w-4 h-4 mr-2 text-primary" />
                    Schedule Parent Meeting
                  </Button>
                </Link>
                <Link to="/videos" className="w-full">
                  <Button variant="outline" className="w-full h-12 text-sm font-medium bg-white/30 backdrop-blur-sm border-white/40 hover:bg-white/50 hover:border-white/60 transition-all duration-200 rounded-xl shadow-sm hover:shadow-md text-foreground hover:text-foreground">
                    <Video className="w-4 h-4 mr-2 text-accent" />
                    Watch Recent Videos
                  </Button>
                </Link>
                <Link to="/achievements" className="w-full sm:col-span-2 lg:col-span-1">
                  <Button variant="outline" className="w-full h-12 text-sm font-medium bg-white/30 backdrop-blur-sm border-white/40 hover:bg-white/50 hover:border-white/60 transition-all duration-200 rounded-xl shadow-sm hover:shadow-md text-foreground hover:text-foreground">
                    <Star className="w-4 h-4 mr-2 text-amber-500" />
                    View Achievements
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;