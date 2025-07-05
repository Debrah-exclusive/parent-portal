import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "@/hooks/use-toast";
import { ArrowLeft, Upload, Calendar as CalendarIcon, User, Video, Save, Plus } from "lucide-react";
import { format } from "date-fns";

const Admin = () => {
  const [selectedChild, setSelectedChild] = useState("");
  const [sessionDate, setSessionDate] = useState<Date>();
  const [sessionTitle, setSessionTitle] = useState("");
  const [teacherFeedback, setTeacherFeedback] = useState("");
  const [studentReflection, setStudentReflection] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - Replace with Supabase data
  const children = [
    { id: "1", name: "Emma Johnson", age: 10 },
    { id: "2", name: "Alex Johnson", age: 8 },
    { id: "3", name: "Sophia Chen", age: 9 },
    { id: "4", name: "Marcus Williams", age: 11 }
  ];

  const recentSessions = [
    {
      id: 1,
      childName: "Emma Johnson",
      title: "Introduction to Robotics",
      date: "2024-01-15",
      status: "completed"
    },
    {
      id: 2,
      childName: "Alex Johnson", 
      title: "AI Pattern Recognition",
      date: "2024-01-14",
      status: "completed"
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChild || !sessionDate || !sessionTitle || !teacherFeedback) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate API call - Replace with Supabase
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Session Created Successfully!",
        description: `New session for ${children.find(c => c.id === selectedChild)?.name} has been added.`,
      });

      // Reset form
      setSelectedChild("");
      setSessionDate(undefined);
      setSessionTitle("");
      setTeacherFeedback("");
      setStudentReflection("");
      
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create session. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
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
            <div className="flex items-center space-x-2">
              <img 
                src="/lovable-uploads/92374a6a-a81e-4843-b395-9c4d33ec6e24.png" 
                alt="xLabs" 
                className="h-12 w-auto"
              />
              <span className="text-xl font-bold text-foreground">Admin</span>
            </div>
          </div>
          <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
            Admin Panel
          </Badge>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Admin Header */}
          <div className="space-y-2 animate-fade-in">
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Manage student sessions, upload content, and track progress.
            </p>
          </div>

          <Tabs defaultValue="create-session" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="create-session">Create Session</TabsTrigger>
              <TabsTrigger value="manage-content">Manage Content</TabsTrigger>
              <TabsTrigger value="recent-activity">Recent Activity</TabsTrigger>
            </TabsList>

            {/* Create Session Tab */}
            <TabsContent value="create-session">
              <Card className="shadow-card animate-scale-in">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Plus className="w-5 h-5 text-primary" />
                    <span>Create New Session</span>
                  </CardTitle>
                  <CardDescription>
                    Add a new learning session with feedback and content for a student.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Student Selection */}
                    <div className="space-y-2">
                      <Label htmlFor="student">Select Student</Label>
                      <Select value={selectedChild} onValueChange={setSelectedChild}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a student" />
                        </SelectTrigger>
                        <SelectContent>
                          {children.map((child) => (
                            <SelectItem key={child.id} value={child.id}>
                              <div className="flex items-center space-x-2">
                                <User className="w-4 h-4" />
                                <span>{child.name} (Age {child.age})</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Session Date */}
                    <div className="space-y-2">
                      <Label>Session Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {sessionDate ? format(sessionDate, "PPP") : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={sessionDate}
                            onSelect={setSessionDate}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* Session Title */}
                    <div className="space-y-2">
                      <Label htmlFor="title">Session Title</Label>
                      <Input
                        id="title"
                        placeholder="e.g., Introduction to Robotics"
                        value={sessionTitle}
                        onChange={(e) => setSessionTitle(e.target.value)}
                        className="transition-all focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    {/* Teacher Feedback */}
                    <div className="space-y-2">
                      <Label htmlFor="feedback">Teacher Feedback *</Label>
                      <Textarea
                        id="feedback"
                        placeholder="Describe the student's performance, achievements, and areas for improvement..."
                        value={teacherFeedback}
                        onChange={(e) => setTeacherFeedback(e.target.value)}
                        rows={5}
                        className="transition-all focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    {/* Student Reflection */}
                    <div className="space-y-2">
                      <Label htmlFor="reflection">Student Reflection</Label>
                      <Textarea
                        id="reflection"
                        placeholder="What did the student say about their experience?"
                        value={studentReflection}
                        onChange={(e) => setStudentReflection(e.target.value)}
                        rows={3}
                        className="transition-all focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    {/* Video Upload */}
                    <div className="space-y-2">
                      <Label>Session Video</Label>
                      <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                        <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground mb-2">
                          Drag and drop video file or click to browse
                        </p>
                        <Button variant="outline" type="button">
                          <Video className="w-4 h-4 mr-2" />
                          Choose Video File
                        </Button>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      className="w-full bg-gradient-primary hover:opacity-90 text-white shadow-card"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        "Creating Session..."
                      ) : (
                        <>
                          <Save className="w-4 h-4 mr-2" />
                          Create Session
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Manage Content Tab */}
            <TabsContent value="manage-content">
              <Card>
                <CardHeader>
                  <CardTitle>Content Management</CardTitle>
                  <CardDescription>Upload and organize learning materials</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Upload className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Content management coming soon</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Recent Activity Tab */}
            <TabsContent value="recent-activity">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Sessions</CardTitle>
                  <CardDescription>Recently created learning sessions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentSessions.map((session, index) => (
                      <div 
                        key={session.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors animate-fade-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold text-sm">
                            {session.id}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{session.title}</p>
                            <p className="text-sm text-muted-foreground">{session.childName}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline" className="bg-success/10 text-success border-success/20 mb-1">
                            {session.status}
                          </Badge>
                          <p className="text-sm text-muted-foreground">
                            {new Date(session.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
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

export default Admin;