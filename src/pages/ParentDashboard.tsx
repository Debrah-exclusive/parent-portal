import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import {
  User,
  Calendar,
  Video,
  Star,
  LogOut,
  Search,
  LayoutDashboard,
  BookOpen,
  Clock,
  DollarSign,
  Award,
  HelpCircle,
  Bell,
  MoreVertical,
  AlertTriangle,
  Check
} from "lucide-react";

const ParentDashboard = () => {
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

  // Current date for calendar
  const currentDate = new Date();
  const currentDay = currentDate.getDate();
  const currentMonth = currentDate.toLocaleString('default', { month: 'long' });

  // Mock calendar data
  const daysInMonth = 30; // Simplified for June
  const startDay = 4; // Thursday (0 = Sunday)
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Mock class data
  const ongoingClass = {
    name: "Mathematical Methods",
    code: "MTS 241",
    time: "8am–10am",
    lecturer: "Dr. John Simon",
    venue: "JAO 2 Lecture Theatre"
  };

  const upNextClass = {
    name: "Algorithms & Data Structures",
    code: "CSC 261",
    time: "11am–12pm",
    lecturer: "Dr. Cynthia A.",
    venue: "Multipurpose Building 2"
  };

  const laterClasses = [
    {
      name: "Neural Networks",
      code: "CSC 231",
      time: "2pm–3pm",
      lecturer: "Dr. Cynthia A."
    },
    {
      name: "Applied Statistics",
      code: "CSC 231",
      time: "11am–12pm",
      lecturer: "Dr. Cynthia A."
    }
  ];

  // Mock notifications
  const notifications = [
    {
      id: 1,
      type: "warning",
      title: "Portal Maintenance",
      message: "Notice about portal downtime"
    },
    {
      id: 2,
      type: "success",
      title: "Computer Science SA",
      message: "Reminder about fee payments"
    }
  ];

  // Mock attendance data
  const attendancePercentage = 25;
  const attendanceStatus = [
    { subject: "MTS 241", status: "Verified" },
    { subject: "CSC 261", status: "Pending" }
  ];

  // Mock courses data
  const courses = [
    {
      name: "Mathematical Methods",
      hours: 4,
      frequency: "Twice weekly",
      color: "orange"
    },
    {
      name: "Algorithms & Data Structures",
      hours: 3,
      frequency: "Twice weekly",
      color: "purple"
    }
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Sidebar Navigation */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0">
        <div className="p-4 border-b border-gray-200 flex items-center space-x-3">
          <img 
            src="/xlabs-uploads/xlabs-logo.png" 
            alt="XLabsGH" 
            className="h-8 w-auto"
          />
          <span className="font-semibold text-lg">Parent Portal</span>
        </div>
        
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search..." 
              className="pl-9 bg-gray-50 border-gray-200 w-full"
            />
          </div>
        </div>
        
        <ScrollArea className="flex-1 py-2">
          <div className="space-y-1 px-3">
            <Link to="/dashboard" className="flex items-center space-x-3 px-3 py-2 rounded-md bg-mint-green text-green-800 font-medium">
              <LayoutDashboard className="h-5 w-5" />
              <span>Dashboard</span>
            </Link>
            
            <Link to="/courses" className="flex items-center space-x-3 px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100">
              <BookOpen className="h-5 w-5" />
              <span>Courses</span>
            </Link>
            
            <Link to="/schedule" className="flex items-center space-x-3 px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100">
              <Clock className="h-5 w-5" />
              <span>Schedule</span>
            </Link>
            
            <Link to="/finances" className="flex items-center space-x-3 px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100">
              <DollarSign className="h-5 w-5" />
              <span>Finances</span>
            </Link>
            
            <Link to="/results" className="flex items-center space-x-3 px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100">
              <Award className="h-5 w-5" />
              <span>Results</span>
            </Link>
            
            <Link to="/help" className="flex items-center space-x-3 px-3 py-2 rounded-md text-gray-600 hover:bg-gray-100">
              <HelpCircle className="h-5 w-5" />
              <span>Help</span>
            </Link>
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t border-gray-200">
          <Button variant="outline" className="w-full justify-start" size="sm">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto">
        {/* Top Header with Profile */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="container mx-auto px-6 py-3 flex justify-between items-center">
            <h1 className="text-xl font-semibold">Dashboard</h1>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
              </Button>
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarImage src="/placeholder.svg" alt="Danielle Attah" />
                  <AvatarFallback>DA</AvatarFallback>
                </Avatar>
                <span className="font-medium">Danielle Attah</span>
              </div>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Main Dashboard Content */}
        <div className="container mx-auto px-6 py-8">
          {/* Classes Section */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold mb-4">Classes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Ongoing Now */}
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-sm font-medium text-gray-500">ONGOING NOW</CardTitle>
                    <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">LIVE</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{ongoingClass.name}</h3>
                        <p className="text-sm text-gray-500">{ongoingClass.code}</p>
                      </div>
                      <Badge variant="outline" className="text-gray-600">{ongoingClass.time}</Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm"><span className="text-gray-500">Lecturer:</span> {ongoingClass.lecturer}</p>
                      <p className="text-sm"><span className="text-gray-500">Venue:</span> {ongoingClass.venue}</p>
                    </div>
                    <div className="flex space-x-3 pt-2">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white">JOIN</Button>
                      <Button variant="outline" className="border-green-500 text-green-600 hover:bg-green-50">SHARE</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Up Next */}
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-sm font-medium text-gray-500">UP NEXT</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{upNextClass.name}</h3>
                        <p className="text-sm text-gray-500">{upNextClass.code}</p>
                      </div>
                      <Badge variant="outline" className="text-gray-600">{upNextClass.time}</Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm"><span className="text-gray-500">Lecturer:</span> {upNextClass.lecturer}</p>
                      <p className="text-sm"><span className="text-gray-500">Venue:</span> {upNextClass.venue}</p>
                    </div>
                    <div className="flex space-x-3 pt-2">
                      <Button variant="outline" className="border-amber-500 text-amber-600 hover:bg-amber-50">
                        <Calendar className="mr-2 h-4 w-4" />
                        ADD REMINDER
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Happening Later Today */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold mb-4">Happening Later Today</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {laterClasses.map((cls, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <h3 className="font-semibold">{cls.name}</h3>
                    <p className="text-sm text-gray-500">{cls.code}</p>
                    <div className="flex justify-between items-center mt-2">
                      <p className="text-sm">{cls.time}</p>
                      <p className="text-sm text-gray-600">{cls.lecturer}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
              <Card className="border-dashed border-2 border-gray-300 bg-gray-50">
                <CardContent className="p-4 flex flex-col items-center justify-center h-full">
                  <Button variant="ghost" className="text-gray-500">
                    <Calendar className="mr-2 h-4 w-4" />
                    Add Event
                  </Button>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Notifications and Attendance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div key={notification.id} className="flex items-start space-x-3">
                      <div className={`p-2 rounded-full ${notification.type === 'warning' ? 'bg-amber-100' : 'bg-green-100'}`}>
                        {notification.type === 'warning' ? 
                          <AlertTriangle className="h-4 w-4 text-amber-600" /> : 
                          <Check className="h-4 w-4 text-green-600" />}
                      </div>
                      <div>
                        <h4 className="font-medium">{notification.title}</h4>
                        <p className="text-sm text-gray-600">{notification.message}</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="link" className="text-blue-600 p-0 h-auto">View notifications</Button>
                </div>
              </CardContent>
            </Card>

            {/* Virtual Class Attendance */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Virtual Class Attendance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Current Attendance</span>
                      <span className="text-sm font-medium">{attendancePercentage}%</span>
                    </div>
                    <Progress value={attendancePercentage} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    {attendanceStatus.map((item, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm">{item.subject}</span>
                        <Badge variant="outline" className={item.status === 'Verified' ? 'text-green-600 bg-green-50' : 'text-amber-600 bg-amber-50'}>
                          {item.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  
                  <Button variant="link" className="text-blue-600 p-0 h-auto">View history</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Right Utility Panel */}
      <aside className="w-80 bg-white border-l border-gray-200 h-screen sticky top-0 overflow-y-auto">
        {/* Calendar Widget */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold">Calendar</h2>
            <Button variant="link" className="text-blue-600 p-0 h-auto text-sm">View schedule</Button>
          </div>
          
          <div className="text-center mb-4">
            <h3 className="font-medium text-lg">{currentMonth}</h3>
          </div>
          
          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
              <div key={i} className="text-xs font-medium text-gray-500">{day}</div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-1 text-center">
            {/* Empty cells for days before the 1st */}
            {Array.from({ length: startDay }, (_, i) => (
              <div key={`empty-${i}`} className="h-8 w-8 text-xs rounded-full flex items-center justify-center text-gray-400"></div>
            ))}
            
            {/* Calendar days */}
            {calendarDays.map((day) => (
              <div 
                key={day} 
                className={`h-8 w-8 text-xs rounded-full flex items-center justify-center cursor-pointer ${day === currentDay ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
              >
                {day}
              </div>
            ))}
          </div>
        </div>
        
        {/* Courses Section */}
        <div className="p-4">
          <h2 className="font-semibold mb-4">Courses</h2>
          
          <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-md">
            <div className="flex items-start space-x-2">
              <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800">You are yet to register for courses this year.</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {courses.map((course, index) => (
              <div key={index} className="border border-gray-200 rounded-md p-3">
                <h3 className="font-medium">{course.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{course.hours} hours weekly – {course.frequency}</p>
                <Button 
                  className={`w-full ${course.color === 'orange' ? 'bg-orange-500 hover:bg-orange-600' : 'bg-purple-500 hover:bg-purple-600'} text-white`}
                >
                  COURSEWARE
                </Button>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};

export default ParentDashboard;