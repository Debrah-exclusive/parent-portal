import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-education.jpg";
import { User, Video, Calendar, Star } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center text-white font-bold">
              X
            </div>
            <span className="text-xl font-bold text-foreground">xLabs</span>
          </div>
          <Link to="/login">
            <Button variant="outline">Parent Login</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container mx-auto px-4 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <Badge variant="outline" className="w-fit">
                🚀 AI & Robotics Education
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                Watch Your Child's
                <span className="bg-gradient-primary bg-clip-text text-transparent"> Learning Journey</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Stay connected with your child's progress in AI and robotics. 
                View session recordings, read teacher feedback, and celebrate every milestone.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/login">
                  <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-white shadow-card">
                    Access Parent Portal
                  </Button>
                </Link>
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative animate-slide-up">
              <img 
                src={heroImage}
                alt="Children learning with robots and AI"
                className="rounded-2xl shadow-card-hover w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Experience Every Learning Moment
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our parent portal brings you closer to your child's educational journey with 
              real-time insights and engaging content.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto group-hover:animate-glow">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground">Session Videos</h3>
                <p className="text-sm text-muted-foreground">
                  Watch your child engage with robots and build amazing projects
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 bg-gradient-warm rounded-full flex items-center justify-center mx-auto group-hover:animate-glow">
                  <User className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground">Teacher Feedback</h3>
                <p className="text-sm text-muted-foreground">
                  Detailed insights on your child's progress and achievements
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 bg-gradient-success rounded-full flex items-center justify-center mx-auto group-hover:animate-glow">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground">Learning Timeline</h3>
                <p className="text-sm text-muted-foreground">
                  Track milestones and see how skills develop over time
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto group-hover:animate-glow">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground">Achievements</h3>
                <p className="text-sm text-muted-foreground">
                  Celebrate every breakthrough and completed project
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-gradient-primary rounded flex items-center justify-center text-white text-sm font-bold">
              X
            </div>
            <span className="font-semibold text-foreground">xLabs</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Empowering the next generation through AI and robotics education.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;