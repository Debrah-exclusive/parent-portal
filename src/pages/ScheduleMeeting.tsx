import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Calendar, Clock, User, Video, Phone, MessageSquare, CheckCircle, AlertCircle } from "lucide-react";

const ScheduleMeeting = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [meetingType, setMeetingType] = useState("");
  const [selectedChild, setSelectedChild] = useState("");
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const availableDates = [
    { value: "2024-01-22", label: "Monday, January 22" },
    { value: "2024-01-23", label: "Tuesday, January 23" },
    { value: "2024-01-24", label: "Wednesday, January 24" },
    { value: "2024-01-25", label: "Thursday, January 25" },
    { value: "2024-01-26", label: "Friday, January 26" },
    { value: "2024-01-29", label: "Monday, January 29" },
    { value: "2024-01-30", label: "Tuesday, January 30" }
  ];

  const timeSlots = [
    { value: "09:00", label: "9:00 AM", available: true },
    { value: "09:30", label: "9:30 AM", available: false },
    { value: "10:00", label: "10:00 AM", available: true },
    { value: "10:30", label: "10:30 AM", available: true },
    { value: "11:00", label: "11:00 AM", available: false },
    { value: "11:30", label: "11:30 AM", available: true },
    { value: "14:00", label: "2:00 PM", available: true },
    { value: "14:30", label: "2:30 PM", available: true },
    { value: "15:00", label: "3:00 PM", available: false },
    { value: "15:30", label: "3:30 PM", available: true },
    { value: "16:00", label: "4:00 PM", available: true },
    { value: "16:30", label: "4:30 PM", available: true }
  ];

  const meetingTypes = [
    { value: "progress", label: "Progress Review", icon: CheckCircle, description: "Discuss your child's learning progress and achievements" },
    { value: "concerns", label: "Address Concerns", icon: AlertCircle, description: "Discuss any challenges or concerns about your child's learning" },
    { value: "planning", label: "Learning Path Planning", icon: Calendar, description: "Plan future learning modules and set goals" },
    { value: "technical", label: "Technical Support", icon: MessageSquare, description: "Get help with platform features or technical issues" },
    { value: "general", label: "General Discussion", icon: User, description: "Open discussion about your child's experience" }
  ];

  const instructors = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      title: "Lead Robotics Instructor",
      specialties: ["Robotics", "AI Ethics", "STEM Education"],
      experience: "8 years",
      rating: 4.9,
      avatar: "/api/placeholder/64/64",
      nextAvailable: "Today at 2:00 PM"
    },
    {
      id: 2,
      name: "Prof. Michael Rodriguez",
      title: "Drone Programming Specialist",
      specialties: ["Drone Technology", "Programming", "Flight Safety"],
      experience: "6 years",
      rating: 4.8,
      avatar: "/api/placeholder/64/64",
      nextAvailable: "Tomorrow at 10:00 AM"
    },
    {
      id: 3,
      name: "Ms. Emily Watson",
      title: "Learning Experience Coordinator",
      specialties: ["Child Development", "Educational Psychology", "Parent Communication"],
      experience: "5 years",
      rating: 4.9,
      avatar: "/api/placeholder/64/64",
      nextAvailable: "Today at 4:30 PM"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md mx-auto text-center">
          <CardHeader>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-xl">Meeting Scheduled!</CardTitle>
            <CardDescription>
              Your meeting has been successfully scheduled. You'll receive a confirmation email shortly.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted p-4 rounded-lg text-left space-y-2">
              <p><strong>Date:</strong> {availableDates.find(d => d.value === selectedDate)?.label}</p>
              <p><strong>Time:</strong> {timeSlots.find(t => t.value === selectedTime)?.label}</p>
              <p><strong>Type:</strong> {meetingTypes.find(t => t.value === meetingType)?.label}</p>
              <p><strong>Child:</strong> {selectedChild}</p>
            </div>
            <div className="flex space-x-2">
              <Button onClick={() => setIsSubmitted(false)} variant="outline" className="flex-1">
                Schedule Another
              </Button>
              <Link to="/dashboard" className="flex-1">
                <Button className="w-full">
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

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
              <h1 className="text-xl font-bold text-foreground">Schedule Parent Meeting</h1>
              <p className="text-sm text-muted-foreground">Connect with our instructors and coordinators</p>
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
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Meeting Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Meeting Details</CardTitle>
                <CardDescription>
                  Please fill out the form below to schedule your meeting
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Meeting Type */}
                  <div className="space-y-3">
                    <Label>Meeting Type</Label>
                    <div className="grid md:grid-cols-2 gap-3">
                      {meetingTypes.map((type) => {
                        const IconComponent = type.icon;
                        return (
                          <Card 
                            key={type.value}
                            className={`cursor-pointer transition-all hover:shadow-md ${
                              meetingType === type.value ? 'ring-2 ring-primary bg-primary/5' : ''
                            }`}
                            onClick={() => setMeetingType(type.value)}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-start space-x-3">
                                <IconComponent className="w-5 h-5 text-primary mt-0.5" />
                                <div>
                                  <h4 className="font-medium text-sm">{type.label}</h4>
                                  <p className="text-xs text-muted-foreground mt-1">{type.description}</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>

                  {/* Child Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="child">Child</Label>
                    <Select value={selectedChild} onValueChange={setSelectedChild}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select child" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ava">Ava Johnson</SelectItem>
                        <SelectItem value="leo">Leo Johnson</SelectItem>
                        <SelectItem value="both">Both Children</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Date Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred Date</Label>
                    <Select value={selectedDate} onValueChange={setSelectedDate}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select date" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableDates.map((date) => (
                          <SelectItem key={date.value} value={date.value}>
                            {date.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Time Selection */}
                  {selectedDate && (
                    <div className="space-y-3">
                      <Label>Available Time Slots</Label>
                      <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                        {timeSlots.map((slot) => (
                          <Button
                            key={slot.value}
                            type="button"
                            variant={selectedTime === slot.value ? "default" : "outline"}
                            size="sm"
                            disabled={!slot.available}
                            onClick={() => setSelectedTime(slot.value)}
                            className={`${!slot.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                          >
                            {slot.label}
                            {!slot.available && <span className="ml-1 text-xs">(Taken)</span>}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Topic */}
                  <div className="space-y-2">
                    <Label htmlFor="topic">Meeting Topic (Optional)</Label>
                    <Input
                      id="topic"
                      placeholder="Brief description of what you'd like to discuss"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                    />
                  </div>

                  {/* Additional Notes */}
                  <div className="space-y-2">
                    <Label htmlFor="notes">Additional Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      placeholder="Any specific questions or concerns you'd like to address"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={!selectedDate || !selectedTime || !meetingType || !selectedChild}
                  >
                    Schedule Meeting
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Available Instructors */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>Available Instructors</span>
                </CardTitle>
                <CardDescription>
                  Meet our experienced team
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {instructors.map((instructor) => (
                  <div key={instructor.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                          {instructor.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{instructor.name}</h4>
                        <p className="text-xs text-muted-foreground">{instructor.title}</p>
                        <div className="flex items-center space-x-1 mt-1">
                          <span className="text-xs text-amber-600">★ {instructor.rating}</span>
                          <span className="text-xs text-muted-foreground">• {instructor.experience}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1">
                        {instructor.specialties.map((specialty, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-xs text-green-600 flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>Next available: {instructor.nextAvailable}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Meeting Options */}
            <Card>
              <CardHeader>
                <CardTitle>Meeting Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3 p-3 border rounded-lg">
                  <Video className="w-5 h-5 text-blue-600" />
                  <div>
                    <h4 className="font-medium text-sm">Video Call</h4>
                    <p className="text-xs text-muted-foreground">Zoom meeting link will be provided</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 border rounded-lg">
                  <Phone className="w-5 h-5 text-green-600" />
                  <div>
                    <h4 className="font-medium text-sm">Phone Call</h4>
                    <p className="text-xs text-muted-foreground">We'll call you at your registered number</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 border rounded-lg">
                  <MessageSquare className="w-5 h-5 text-purple-600" />
                  <div>
                    <h4 className="font-medium text-sm">In-Platform Chat</h4>
                    <p className="text-xs text-muted-foreground">Real-time messaging within xLabs</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ScheduleMeeting;