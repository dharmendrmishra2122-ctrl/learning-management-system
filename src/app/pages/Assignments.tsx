import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  ClipboardList, 
  Calendar, 
  Upload, 
  CheckCircle, 
  Clock, 
  Award,
  Plus,
  Edit,
  Trash2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { assignments, courses } from '../data/lms-data';
import { toast } from 'sonner';

function StudentAssignments() {
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [submissionFile, setSubmissionFile] = useState<string>('');

  const pendingAssignments = assignments.filter(a => a.status === 'pending');
  const submittedAssignments = assignments.filter(a => a.status === 'submitted');
  const gradedAssignments = assignments.filter(a => a.status === 'graded');

  const handleSubmit = () => {
    if (!submissionFile) {
      toast.error('Please provide submission details');
      return;
    }
    toast.success('Assignment submitted successfully!');
    setSelectedAssignment(null);
    setSubmissionFile('');
  };

  const AssignmentCard = ({ assignment }: { assignment: any }) => {
    const daysUntilDue = Math.ceil((new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    const isOverdue = daysUntilDue < 0;
    
    return (
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1">{assignment.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{assignment.courseName}</p>
              <p className="text-sm text-gray-700">{assignment.description}</p>
            </div>
            <Badge variant={
              assignment.status === 'graded' ? 'default' :
              assignment.status === 'submitted' ? 'secondary' :
              isOverdue ? 'destructive' : 'outline'
            }>
              {assignment.status}
            </Badge>
          </div>

          <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Calendar className="size-4" />
              Due: {new Date(assignment.dueDate).toLocaleDateString()}
            </div>
            <div className="flex items-center gap-1">
              <Award className="size-4" />
              {assignment.maxMarks} marks
            </div>
          </div>

          {assignment.status === 'graded' && (
            <div className="p-3 bg-green-50 rounded-lg mb-4">
              <p className="text-sm font-semibold text-green-800">
                Score: {assignment.marksObtained}/{assignment.maxMarks}
              </p>
              {assignment.feedback && (
                <p className="text-xs text-green-700 mt-1">Feedback: {assignment.feedback}</p>
              )}
            </div>
          )}

          {assignment.status === 'submitted' && (
            <div className="p-3 bg-blue-50 rounded-lg mb-4">
              <p className="text-sm text-blue-800">
                Submitted on {assignment.submissionDate && new Date(assignment.submissionDate).toLocaleDateString()}
              </p>
            </div>
          )}

          {assignment.status === 'pending' && (
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  className="w-full" 
                  onClick={() => setSelectedAssignment(assignment)}
                >
                  <Upload className="size-4 mr-2" />
                  Submit Assignment
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Submit Assignment</DialogTitle>
                  <DialogDescription>{assignment.title}</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label>Submission Details</Label>
                    <Textarea
                      placeholder="Add any comments or notes..."
                      value={submissionFile}
                      onChange={(e) => setSubmissionFile(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Upload File</Label>
                    <Input type="file" />
                  </div>
                  <Button className="w-full" onClick={handleSubmit}>
                    Submit
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Assignments</h1>
        <p className="text-gray-600">View and submit your course assignments</p>
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            Pending ({pendingAssignments.length})
          </TabsTrigger>
          <TabsTrigger value="submitted">
            Submitted ({submittedAssignments.length})
          </TabsTrigger>
          <TabsTrigger value="graded">
            Graded ({gradedAssignments.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4 mt-6">
          {pendingAssignments.map(assignment => (
            <AssignmentCard key={assignment.id} assignment={assignment} />
          ))}
          {pendingAssignments.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <CheckCircle className="size-12 mx-auto mb-4 text-green-500" />
                <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
                <p className="text-gray-600">No pending assignments</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="submitted" className="space-y-4 mt-6">
          {submittedAssignments.map(assignment => (
            <AssignmentCard key={assignment.id} assignment={assignment} />
          ))}
        </TabsContent>

        <TabsContent value="graded" className="space-y-4 mt-6">
          {gradedAssignments.map(assignment => (
            <AssignmentCard key={assignment.id} assignment={assignment} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function TeacherAssignments() {
  const [isCreating, setIsCreating] = useState(false);
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    courseId: '',
    description: '',
    dueDate: '',
    maxMarks: '',
  });

  const handleCreate = () => {
    if (!newAssignment.title || !newAssignment.courseId || !newAssignment.dueDate) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success('Assignment created successfully!');
    setIsCreating(false);
    setNewAssignment({ title: '', courseId: '', description: '', dueDate: '', maxMarks: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Manage Assignments</h1>
          <p className="text-gray-600">Create and manage course assignments</p>
        </div>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="size-4 mr-2" />
              Create Assignment
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Assignment</DialogTitle>
              <DialogDescription>Add a new assignment for your course</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Title *</Label>
                <Input
                  value={newAssignment.title}
                  onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                  placeholder="Assignment title"
                />
              </div>
              <div>
                <Label>Course *</Label>
                <Select
                  value={newAssignment.courseId}
                  onValueChange={(value) => setNewAssignment({ ...newAssignment, courseId: value })}
                >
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
                <Label>Description</Label>
                <Textarea
                  value={newAssignment.description}
                  onChange={(e) => setNewAssignment({ ...newAssignment, description: e.target.value })}
                  placeholder="Assignment description"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Due Date *</Label>
                  <Input
                    type="date"
                    value={newAssignment.dueDate}
                    onChange={(e) => setNewAssignment({ ...newAssignment, dueDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Max Marks</Label>
                  <Input
                    type="number"
                    value={newAssignment.maxMarks}
                    onChange={(e) => setNewAssignment({ ...newAssignment, maxMarks: e.target.value })}
                    placeholder="100"
                  />
                </div>
              </div>
              <Button className="w-full" onClick={handleCreate}>
                Create Assignment
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {assignments.map(assignment => (
          <Card key={assignment.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-1">{assignment.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{assignment.courseName}</p>
                  <p className="text-sm text-gray-700 mb-3">{assignment.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="size-4" />
                      Due: {new Date(assignment.dueDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Award className="size-4" />
                      {assignment.maxMarks} marks
                    </div>
                    <Badge>{assignment.status}</Badge>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Edit className="size-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="size-4 text-red-600" />
                  </Button>
                </div>
              </div>

              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  Submissions: 32/45 • Graded: 24/32
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function Assignments() {
  const { user } = useAuth();
  
  if (user?.role === 'teacher') return <TeacherAssignments />;
  return <StudentAssignments />;
}
