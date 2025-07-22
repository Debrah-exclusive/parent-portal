import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Play, Calendar, Clock, User, Download, Share2 } from "lucide-react";

const Videos = () => {
  const videos = [
    {
      id: 1,
      title: "Ava's Robot Building Session",
      description: "Building an autonomous exploration robot with sensors",
      duration: "45 min",
      date: "2024-01-15",
      thumbnail: "/placeholder.svg",
      child: "Ava Johnson",
      module: "Exploration Bots",
      instructor: "Dr. Sarah Chen",
      highlights: ["Sensor integration", "Programming logic", "Problem solving"]
    },
    {
      id: 2,
      title: "Leo's Drone Programming Challenge",
      description: "Programming flight patterns and obstacle avoidance",
      duration: "38 min",
      date: "2024-01-14",
      thumbnail: "/placeholder.svg",
      child: "Leo Johnson",
      module: "Drone Programming",
      instructor: "Prof. Mike Rodriguez",
      highlights: ["Flight algorithms", "Obstacle detection", "Team collaboration"]
    },
    {
      id: 3,
      title: "Joint Project: Smart Home System",
      description: "Collaborative project building IoT home automation",
      duration: "52 min",
      date: "2024-01-12",
      thumbnail: "/placeholder.svg",
      child: "Ava & Leo Johnson",
      module: "Advanced Projects",
      instructor: "Ms. Lisa Park",
      highlights: ["IoT integration", "Voice commands", "Data visualization"]
    },
    {
      id: 4,
      title: "Ava's AI Ethics Discussion",
      description: "Exploring responsible AI development and bias",
      duration: "30 min",
      date: "2024-01-10",
      thumbnail: "/placeholder.svg",
      child: "Ava Johnson",
      module: "AI Ethics",
      instructor: "Dr. Sarah Chen",
      highlights: ["Ethical reasoning", "Bias detection", "Critical thinking"]
    },
    {
      id: 5,
      title: "Leo's First Drone Flight",
      description: "Learning basic drone controls and safety protocols",
      duration: "25 min",
      date: "2024-01-08",
      thumbnail: "/placeholder.svg",
      child: "Leo Johnson",
      module: "Drone Basics",
      instructor: "Prof. Mike Rodriguez",
      highlights: ["Safety protocols", "Basic controls", "Confidence building"]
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
            <div>
              <h1 className="text-xl font-bold text-foreground">Session Videos</h1>
              <p className="text-sm text-muted-foreground">Watch your children's learning journey</p>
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
        <div className="space-y-6">
          {/* Filter Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Play className="w-5 h-5 text-primary" />
                <span>Recent Sessions</span>
              </CardTitle>
              <CardDescription>
                {videos.length} videos available • Total watch time: 3h 10min
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Videos Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, index) => (
              <Card 
                key={video.id} 
                className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-3">
                  <div className="relative">
                    <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center mb-3">
                      <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                        <Play className="w-8 h-8 text-primary ml-1" />
                      </div>
                    </div>
                    <Badge className="absolute top-2 right-2 bg-black/70 text-white">
                      {video.duration}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg leading-tight">{video.title}</CardTitle>
                  <CardDescription className="text-sm">{video.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">{video.child}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{new Date(video.date).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Module:</span>
                      <Badge variant="outline">{video.module}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Instructor:</span>
                      <span className="text-sm text-muted-foreground">{video.instructor}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-sm font-medium">Key Highlights:</span>
                    <div className="flex flex-wrap gap-1">
                      {video.highlights.map((highlight, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <Button className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
                      <Play className="w-4 h-4 mr-2" />
                      Watch
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Videos;