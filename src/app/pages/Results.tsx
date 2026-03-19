import { FileText, Award, TrendingUp, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useState } from 'react';
import { results } from '../data/lms-data';

export function Results() {
  const [selectedSemester, setSelectedSemester] = useState('4');

  const semesterResults = results.filter(r => r.semester.toString() === selectedSemester);
  
  const totalCredits = semesterResults.reduce((sum, r) => sum + r.credits, 0);
  const weightedGradePoints = semesterResults.reduce((sum, r) => {
    const gradePoint = r.grade === 'A' ? 4.0 : r.grade === 'B+' ? 3.5 : r.grade === 'B' ? 3.0 : 2.5;
    return sum + (gradePoint * r.credits);
  }, 0);
  const sgpa = weightedGradePoints / totalCredits;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Examination Results</h1>
          <p className="text-gray-600">View your semester exam results</p>
        </div>
        <Select value={selectedSemester} onValueChange={setSelectedSemester}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="4">Semester 4</SelectItem>
            <SelectItem value="3">Semester 3</SelectItem>
            <SelectItem value="2">Semester 2</SelectItem>
            <SelectItem value="1">Semester 1</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Semester Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">SGPA</CardTitle>
            <Award className="size-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{sgpa.toFixed(2)}</div>
            <p className="text-xs text-gray-600 mt-1">Semester Grade Point</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Credits</CardTitle>
            <FileText className="size-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalCredits}</div>
            <p className="text-xs text-gray-600 mt-1">Credits earned</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Courses</CardTitle>
            <TrendingUp className="size-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{semesterResults.length}</div>
            <p className="text-xs text-gray-600 mt-1">Completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Status</CardTitle>
            <Award className="size-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <Badge className="text-lg px-4 py-1 bg-green-600">
              All Pass
            </Badge>
            <p className="text-xs text-gray-600 mt-2">No backlogs</p>
          </CardContent>
        </Card>
      </div>

      {/* Course Results */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Course-wise Results</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="size-4 mr-2" />
            Download Marksheet
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Course</th>
                  <th className="text-center py-3 px-4">Credits</th>
                  <th className="text-center py-3 px-4">Internal</th>
                  <th className="text-center py-3 px-4">External</th>
                  <th className="text-center py-3 px-4">Total</th>
                  <th className="text-center py-3 px-4">Grade</th>
                  <th className="text-center py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {semesterResults.map((result) => (
                  <tr key={result.id} className="border-b hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <p className="font-semibold">{result.courseName}</p>
                    </td>
                    <td className="text-center py-4 px-4">{result.credits}</td>
                    <td className="text-center py-4 px-4">{result.internalMarks}/75</td>
                    <td className="text-center py-4 px-4">{result.externalMarks}/75</td>
                    <td className="text-center py-4 px-4 font-semibold">{result.totalMarks}/150</td>
                    <td className="text-center py-4 px-4">
                      <Badge variant="outline" className="font-bold">
                        {result.grade}
                      </Badge>
                    </td>
                    <td className="text-center py-4 px-4">
                      <Badge variant={result.status === 'pass' ? 'default' : 'destructive'}>
                        {result.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary Footer */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-600">Total Credits</p>
                <p className="text-xl font-bold">{totalCredits}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">SGPA</p>
                <p className="text-xl font-bold text-blue-600">{sgpa.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Percentage</p>
                <p className="text-xl font-bold">
                  {((semesterResults.reduce((sum, r) => sum + r.totalMarks, 0) / (semesterResults.length * 150)) * 100).toFixed(1)}%
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Result</p>
                <Badge className="mt-1 text-base px-4 py-1 bg-green-600">
                  Pass
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grade Point System */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Grade Point System</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <Badge className="mb-2">A+</Badge>
              <p className="text-gray-600">4.0 GP</p>
              <p className="text-xs text-gray-500">90-100%</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <Badge className="mb-2">A</Badge>
              <p className="text-gray-600">4.0 GP</p>
              <p className="text-xs text-gray-500">80-89%</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <Badge className="mb-2">B+</Badge>
              <p className="text-gray-600">3.5 GP</p>
              <p className="text-xs text-gray-500">70-79%</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <Badge className="mb-2">B</Badge>
              <p className="text-gray-600">3.0 GP</p>
              <p className="text-xs text-gray-500">60-69%</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <Badge variant="secondary" className="mb-2">C</Badge>
              <p className="text-gray-600">2.5 GP</p>
              <p className="text-xs text-gray-500">50-59%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
