import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, CheckCircle, XCircle, Clock, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Button } from '../components/ui/button';
import { attendance, courses } from '../data/lms-data';
import { toast } from 'sonner';

function StudentAttendance() {
  const { user } = useAuth();
  const [selectedCourse, setSelectedCourse] = useState<string>('all');

  const studentAttendance = attendance.filter(a => a.studentId === user?.id);
  
  const filteredAttendance = selectedCourse === 'all' 
    ? studentAttendance 
    : studentAttendance.filter(a => a.courseId === selectedCourse);

  const attendanceStats = courses.map(course => {
    const courseAttendance = studentAttendance.filter(a => a.courseId === course.id);
    const present = courseAttendance.filter(a => a.status === 'present').length;
    const total = courseAttendance.length;
    const percentage = total > 0 ? (present / total) * 100 : 0;

    return {
      course,
      present,
      total,
      percentage,
    };
  });

  const overallPresent = studentAttendance.filter(a => a.status === 'present').length;
  const overallTotal = studentAttendance.length;
  const overallPercentage = (overallPresent / overallTotal) * 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Attendance</h1>
        <p className="text-gray-600">Track your class attendance</p>
      </div>

      {/* Overall Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Overall Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-4xl font-bold">{overallPercentage.toFixed(1)}%</p>
              <p className="text-sm text-gray-600">{overallPresent} of {overallTotal} classes</p>
            </div>
            <div className={`text-right ${overallPercentage >= 75 ? 'text-green-600' : 'text-red-600'}`}>
              <TrendingUp className="size-8 inline" />
              <p className="text-sm font-semibold mt-1">
                {overallPercentage >= 75 ? 'Good Standing' : 'Below Minimum'}
              </p>
            </div>
          </div>
          <Progress value={overallPercentage} className="h-3" />
          {overallPercentage < 75 && (
            <p className="text-sm text-red-600 mt-2">
              ⚠️ Minimum 75% attendance required
            </p>
          )}
        </CardContent>
      </Card>

      {/* Course-wise Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>Course-wise Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {attendanceStats.map(({ course, present, total, percentage }) => (
              <div key={course.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-semibold">{course.name}</h4>
                    <p className="text-sm text-gray-600">{course.code}</p>
                  </div>
                  <Badge variant={percentage >= 75 ? 'default' : 'destructive'}>
                    {percentage.toFixed(0)}%
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>{present} present of {total} classes</span>
                </div>
                <Progress value={percentage} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Records */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Attendance Records</CardTitle>
          <Select value={selectedCourse} onValueChange={setSelectedCourse}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Filter by course" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Courses</SelectItem>
              {courses.map(course => (
                <SelectItem key={course.id} value={course.id}>
                  {course.code}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredAttendance.map(record => (
              <div key={record.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  {record.status === 'present' ? (
                    <CheckCircle className="size-5 text-green-600" />
                  ) : record.status === 'late' ? (
                    <Clock className="size-5 text-orange-600" />
                  ) : (
                    <XCircle className="size-5 text-red-600" />
                  )}
                  <div>
                    <p className="font-semibold">{record.courseName}</p>
                    <p className="text-sm text-gray-600">{new Date(record.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <Badge 
                  variant={
                    record.status === 'present' ? 'default' : 
                    record.status === 'late' ? 'secondary' : 
                    'destructive'
                  }
                >
                  {record.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function TeacherAttendance() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0].id);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const handleMarkAttendance = () => {
    toast.success('Attendance marked successfully!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Mark Attendance</h1>
        <p className="text-gray-600">Record student attendance for your courses</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select Course & Date</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Course</label>
              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger>
                  <SelectValue />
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
              <label className="text-sm font-medium mb-2 block">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Student List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <img
                    src={`https://images.unsplash.com/photo-${1500000000000 + i * 1000}-example?w=40&q=80`}
                    alt="Student"
                    className="size-10 rounded-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/40';
                    }}
                  />
                  <div>
                    <p className="font-semibold">Student {i}</p>
                    <p className="text-sm text-gray-600">STU202400{i}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="text-green-600 hover:bg-green-50">
                    <CheckCircle className="size-4 mr-1" />
                    Present
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50">
                    <XCircle className="size-4 mr-1" />
                    Absent
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <Button className="w-full mt-4" onClick={handleMarkAttendance}>
            Save Attendance
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export function Attendance() {
  const { user } = useAuth();
  
  if (user?.role === 'teacher') return <TeacherAttendance />;
  return <StudentAttendance />;
}
