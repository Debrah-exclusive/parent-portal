import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Trophy, Star, Award, Target, Calendar, User, Medal, Zap, Brain, Cpu, Wrench } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      id: 1,
      title: "First Robot Builder",
      description: "Successfully built and programmed your first autonomous robot",
      child: "Ava Johnson",
      date: "2024-01-15",
      category: "Robotics",
      icon: Wrench,
      color: "bg-gradient-to-br from-blue-500 to-blue-600",
      points: 100,
      rarity: "Common"
    },
    {
      id: 2,
      title: "Drone Pilot License",
      description: "Completed all safety protocols and basic flight maneuvers",
      child: "Leo Johnson",
      date: "2024-01-14",
      category: "Drone Programming",
      icon: Zap,
      color: "bg-gradient-to-br from-purple-500 to-purple-600",
      points: 150,
      rarity: "Uncommon"
    },
    {
      id: 3,
      title: "AI Ethics Scholar",
      description: "Demonstrated deep understanding of responsible AI development",
      child: "Ava Johnson",
      date: "2024-01-12",
      category: "AI Ethics",
      icon: Brain,
      color: "bg-gradient-to-br from-green-500 to-green-600",
      points: 200,
      rarity: "Rare"
    },
    {
      id: 4,
      title: "Team Collaborator",
      description: "Excellent teamwork in the Smart Home IoT project",
      child: "Ava & Leo Johnson",
      date: "2024-01-10",
      category: "Collaboration",
      icon: Star,
      color: "bg-gradient-to-br from-yellow-500 to-orange-500",
      points: 120,
      rarity: "Common"
    },
    {
      id: 5,
      title: "Problem Solver",
      description: "Independently debugged complex programming challenges",
      child: "Leo Johnson",
      date: "2024-01-08",
      category: "Programming",
      icon: Cpu,
      color: "bg-gradient-to-br from-red-500 to-pink-500",
      points: 180,
      rarity: "Uncommon"
    },
    {
      id: 6,
      title: "Innovation Award",
      description: "Created an original solution for robot navigation",
      child: "Ava Johnson",
      date: "2024-01-05",
      category: "Innovation",
      icon: Trophy,
      color: "bg-gradient-to-br from-amber-500 to-yellow-600",
      points: 300,
      rarity: "Epic"
    }
  ];

  const milestones = [
    {
      title: "Exploration Bots Mastery",
      child: "Ava Johnson",
      progress: 85,
      total: 100,
      description: "15 points away from completing the module"
    },
    {
      title: "Drone Programming Fundamentals",
      child: "Leo Johnson",
      progress: 65,
      total: 100,
      description: "35 points away from completing the module"
    }
  ];

  const stats = {
    totalAchievements: achievements.length,
    totalPoints: achievements.reduce((sum, achievement) => sum + achievement.points, 0),
    avaPoints: achievements.filter(a => a.child.includes('Ava')).reduce((sum, a) => sum + a.points, 0),
    leoPoints: achievements.filter(a => a.child.includes('Leo')).reduce((sum, a) => sum + a.points, 0)
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'bg-gray-100 text-gray-800 border-gray-300';
      case 'Uncommon': return 'bg-green-100 text-green-800 border-green-300';
      case 'Rare': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Epic': return 'bg-purple-100 text-purple-800 border-purple-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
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
            <div>
              <h1 className="text-xl font-bold text-foreground">Achievements & Milestones</h1>
              <p className="text-sm text-muted-foreground">Celebrate your children's learning journey</p>
            </div>
          </div>
          <Link to="/" className="flex items-center space-x-2">
            <img 
              src="/lovable-uploads/92374a6a-a81e-4843-b395-9c4d33ec6e24.png" 
              alt="xLabs" 
              className="h-12 w-auto"
            />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-primary">{stats.totalAchievements}</div>
                <p className="text-sm text-muted-foreground">Total Achievements</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-accent">{stats.totalPoints}</div>
                <p className="text-sm text-muted-foreground">Total Points</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-blue-600">{stats.avaPoints}</div>
                <p className="text-sm text-muted-foreground">Ava's Points</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-purple-600">{stats.leoPoints}</div>
                <p className="text-sm text-muted-foreground">Leo's Points</p>
              </CardContent>
            </Card>
          </div>

          {/* Current Milestones */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-primary" />
                <span>Current Milestones</span>
              </CardTitle>
              <CardDescription>
                Track progress towards module completion
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {milestones.map((milestone, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{milestone.title}</h4>
                      <p className="text-sm text-muted-foreground">{milestone.child}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium">{milestone.progress}%</span>
                      <p className="text-xs text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                  <Progress value={milestone.progress} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Achievements Grid */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">Recent Achievements</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <Card 
                    key={achievement.id} 
                    className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${achievement.color} group-hover:scale-110 transition-transform`}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <Badge className={`${getRarityColor(achievement.rarity)} border`}>
                          {achievement.rarity}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{achievement.title}</CardTitle>
                      <CardDescription>{achievement.description}</CardDescription>
                    </CardHeader>
                    
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{achievement.child}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span>{new Date(achievement.date).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{achievement.category}</Badge>
                        <div className="flex items-center space-x-1">
                          <Medal className="w-4 h-4 text-amber-500" />
                          <span className="font-bold text-amber-600">{achievement.points} pts</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Achievements;