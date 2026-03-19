import { BookOpen, User, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { courses } from '../data/lms-data';

export function Courses() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">My Courses</h1>
        <p className="text-gray-600">View all your enrolled courses</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <BookOpen className="size-6 text-blue-600" />
                </div>
                <Badge>{course.credits} Credits</Badge>
              </div>
              <CardTitle className="text-lg">{course.name}</CardTitle>
              <p className="text-sm text-gray-600">{course.code}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <User className="size-4" />
                  {course.teacherName}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Award className="size-4" />
                  Semester {course.semester}
                </div>
                <div className="pt-2">
                  <p className="text-xs text-gray-600 mb-2">Course Progress</p>
                  <Progress value={75} className="h-2" />
                  <p className="text-xs text-gray-500 mt-1">75% Complete</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
