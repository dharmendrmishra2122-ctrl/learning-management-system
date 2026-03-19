import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, MapPin, User, Plus, Edit, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { timetable, courses } from '../data/lms-data';
import { toast } from 'sonner';

function StudentTeacherTimetable() {
  const { user } = useAuth();
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const timeSlots = ['09:00 AM - 10:00 AM', '10:00 AM - 11:00 AM', '11:00 AM - 12:00 PM', '12:00 PM - 01:00 PM', '02:00 PM - 03:00 PM', '03:00 PM - 04:00 PM'];

  // Filter timetable for student's semester or teacher's courses
  const filteredTimetable = user?.role === 'student' 
    ? timetable.filter(slot => slot.semester === user?.semester)
    : timetable;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Class Timetable</h1>
        <p className="text-gray-600">View your weekly class schedule</p>
      </div>

      {/* Timetable Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border p-3 bg-gray-50 text-left min-w-[100px]">Time / Day</th>
                  {days.map(day => (
                    <th key={day} className="border p-3 bg-gray-50 text-center min-w-[150px]">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map(time => (
                  <tr key={time}>
                    <td className="border p-3 bg-gray-50 font-medium text-sm">
                      {time}
                    </td>
                    {days.map(day => {
                      const slot = filteredTimetable.find(s => s.day === day && s.time === time);
                      
                      return (
                        <td key={`${day}-${time}`} className="border p-2">
                          {slot ? (
                            <div className="bg-blue-50 p-3 rounded-lg hover:bg-blue-100 transition-colors">
                              <p className="font-semibold text-sm mb-1">{slot.courseName}</p>
                              <div className="space-y-1">
                                <p className="text-xs text-gray-600 flex items-center gap-1">
                                  <User className="size-3" />
                                  {slot.teacherName}
                                </p>
                                <p className="text-xs text-gray-600 flex items-center gap-1">
                                  <MapPin className="size-3" />
                                  {slot.room}
                                </p>
                              </div>
                            </div>
                          ) : (
                            <div className="p-3 text-center text-gray-400 text-xs">-</div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Today's Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="size-5" />
            Today's Classes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredTimetable.slice(0, 3).map(slot => (
              <div key={slot.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-blue-600 text-white p-3 rounded-lg text-center min-w-[80px]">
                  <Clock className="size-4 mx-auto mb-1" />
                  <p className="text-xs font-semibold">{slot.time.split(' - ')[0]}</p>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold">{slot.courseName}</h4>
                  <p className="text-sm text-gray-600">{slot.teacherName}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-700">{slot.room}</p>
                  <p className="text-xs text-gray-500">{slot.day}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function AdminTimetable() {
  const [isCreating, setIsCreating] = useState(false);
  const [selectedSemester, setSelectedSemester] = useState('5');
  const [newSlot, setNewSlot] = useState({
    day: '',
    time: '',
    courseId: '',
    room: '',
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const timeSlots = ['09:00 AM - 10:00 AM', '10:00 AM - 11:00 AM', '11:00 AM - 12:00 PM', '12:00 PM - 01:00 PM', '02:00 PM - 03:00 PM', '03:00 PM - 04:00 PM'];

  const filteredTimetable = timetable.filter(slot => slot.semester.toString() === selectedSemester);

  const handleCreate = () => {
    if (!newSlot.day || !newSlot.time || !newSlot.courseId || !newSlot.room) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.success('Timetable slot created successfully!');
    setIsCreating(false);
    setNewSlot({ day: '', time: '', courseId: '', room: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Timetable Management</h1>
          <p className="text-gray-600">Create and manage class schedules</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedSemester} onValueChange={setSelectedSemester}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                <SelectItem key={sem} value={sem.toString()}>
                  Semester {sem}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Dialog open={isCreating} onOpenChange={setIsCreating}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="size-4 mr-2" />
                Add Slot
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Timetable Slot</DialogTitle>
                <DialogDescription>Create a new class schedule entry</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Day</Label>
                    <Select value={newSlot.day} onValueChange={(value) => setNewSlot({ ...newSlot, day: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select day" />
                      </SelectTrigger>
                      <SelectContent>
                        {days.map(day => (
                          <SelectItem key={day} value={day}>{day}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Time</Label>
                    <Select value={newSlot.time} onValueChange={(value) => setNewSlot({ ...newSlot, time: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map(time => (
                          <SelectItem key={time} value={time}>{time}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Course</Label>
                  <Select value={newSlot.courseId} onValueChange={(value) => setNewSlot({ ...newSlot, courseId: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select course" />
                    </SelectTrigger>
                    <SelectContent>
                      {courses.map(course => (
                        <SelectItem key={course.id} value={course.id}>
                          {course.code} - {course.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Room</Label>
                  <Input
                    value={newSlot.room}
                    onChange={(e) => setNewSlot({ ...newSlot, room: e.target.value })}
                    placeholder="e.g., Room 301"
                  />
                </div>
                <Button className="w-full" onClick={handleCreate}>
                  Create Slot
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Timetable Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Semester {selectedSemester} Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border p-3 bg-gray-50 text-left">Time / Day</th>
                  {days.map(day => (
                    <th key={day} className="border p-3 bg-gray-50 text-center min-w-[150px]">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map(time => (
                  <tr key={time}>
                    <td className="border p-3 bg-gray-50 font-medium text-sm">
                      {time}
                    </td>
                    {days.map(day => {
                      const slot = filteredTimetable.find(s => s.day === day && s.time === time);
                      
                      return (
                        <td key={`${day}-${time}`} className="border p-2">
                          {slot ? (
                            <div className="bg-blue-50 p-3 rounded-lg group relative">
                              <p className="font-semibold text-sm mb-1">{slot.courseName}</p>
                              <p className="text-xs text-gray-600">{slot.teacherName}</p>
                              <p className="text-xs text-gray-600">{slot.room}</p>
                              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                                <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                                  <Edit className="size-3" />
                                </Button>
                                <Button size="sm" variant="ghost" className="h-6 w-6 p-0 text-red-600">
                                  <Trash2 className="size-3" />
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="p-3 text-center text-gray-400 text-xs">-</div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function Timetable() {
  const { user } = useAuth();
  
  if (user?.role === 'admin') return <AdminTimetable />;
  return <StudentTeacherTimetable />;
}
