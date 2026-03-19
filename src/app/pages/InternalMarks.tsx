import { Award, TrendingUp, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { internalMarks } from '../data/lms-data';

export function InternalMarks() {
  const averagePercentage = internalMarks.reduce((sum, m) => sum + (m.total / m.maxMarks) * 100, 0) / internalMarks.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Internal Assessment Marks</h1>
        <p className="text-gray-600">View your continuous evaluation scores</p>
      </div>

      {/* Overall Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Overall Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-4xl font-bold">{averagePercentage.toFixed(1)}%</p>
              <p className="text-sm text-gray-600">Average across all courses</p>
            </div>
            <div className="text-right">
              <TrendingUp className="size-8 text-green-600 inline" />
              <p className="text-sm font-semibold text-green-600 mt-1">Excellent</p>
            </div>
          </div>
          <Progress value={averagePercentage} className="h-3" />
        </CardContent>
      </Card>

      {/* Course-wise Marks */}
      <div className="space-y-4">
        {internalMarks.map((mark) => {
          const percentage = (mark.total / mark.maxMarks) * 100;
          const grade = percentage >= 90 ? 'A+' : percentage >= 80 ? 'A' : percentage >= 70 ? 'B+' : percentage >= 60 ? 'B' : 'C';

          return (
            <Card key={mark.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{mark.courseName}</CardTitle>
                  <Badge className="text-lg px-4 py-1">
                    {mark.total} / {mark.maxMarks}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Marks Breakdown */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-3 bg-blue-50 rounded-lg text-center">
                    <p className="text-sm text-gray-600 mb-1">Test 1</p>
                    <p className="text-2xl font-bold text-blue-600">{mark.test1}</p>
                    <p className="text-xs text-gray-500">out of 20</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg text-center">
                    <p className="text-sm text-gray-600 mb-1">Test 2</p>
                    <p className="text-2xl font-bold text-green-600">{mark.test2}</p>
                    <p className="text-xs text-gray-500">out of 20</p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg text-center">
                    <p className="text-sm text-gray-600 mb-1">Assignment</p>
                    <p className="text-2xl font-bold text-orange-600">{mark.assignment}</p>
                    <p className="text-xs text-gray-500">out of 25</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg text-center">
                    <p className="text-sm text-gray-600 mb-1">Attendance</p>
                    <p className="text-2xl font-bold text-purple-600">{mark.attendance}</p>
                    <p className="text-xs text-gray-500">out of 10</p>
                  </div>
                </div>

                {/* Performance */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Performance</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">{percentage.toFixed(1)}%</span>
                      <Badge variant={percentage >= 80 ? 'default' : percentage >= 60 ? 'secondary' : 'destructive'}>
                        Grade: {grade}
                      </Badge>
                    </div>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>

                {/* Visual Breakdown */}
                <div className="flex items-center gap-2 text-sm">
                  <BarChart3 className="size-4 text-gray-600" />
                  <div className="flex-1 flex gap-1">
                    <div 
                      className="bg-blue-500 h-2 rounded" 
                      style={{ width: `${(mark.test1 / mark.maxMarks) * 100}%` }}
                    />
                    <div 
                      className="bg-green-500 h-2 rounded" 
                      style={{ width: `${(mark.test2 / mark.maxMarks) * 100}%` }}
                    />
                    <div 
                      className="bg-orange-500 h-2 rounded" 
                      style={{ width: `${(mark.assignment / mark.maxMarks) * 100}%` }}
                    />
                    <div 
                      className="bg-purple-500 h-2 rounded" 
                      style={{ width: `${(mark.attendance / mark.maxMarks) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Grading Scale</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <Badge>A+</Badge>
              <span className="text-gray-600">90-100%</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge>A</Badge>
              <span className="text-gray-600">80-89%</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge>B+</Badge>
              <span className="text-gray-600">70-79%</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge>B</Badge>
              <span className="text-gray-600">60-69%</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">C</Badge>
              <span className="text-gray-600">Below 60%</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
