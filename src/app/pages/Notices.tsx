import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Bell, Plus, Edit, Trash2, Calendar, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { notices } from '../data/lms-data';
import { toast } from 'sonner';

function StudentTeacherNotices() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredNotices = selectedCategory === 'all' 
    ? notices 
    : notices.filter(n => n.category === selectedCategory);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'exam': return '📝';
      case 'event': return '🎉';
      case 'academic': return '📚';
      default: return '📢';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Notice Board</h1>
        <p className="text-gray-600">Stay updated with latest announcements</p>
      </div>

      {/* Category Filters */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList>
          <TabsTrigger value="all">All Notices</TabsTrigger>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="academic">Academic</TabsTrigger>
          <TabsTrigger value="exam">Examinations</TabsTrigger>
          <TabsTrigger value="event">Events</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedCategory} className="space-y-4 mt-6">
          {filteredNotices.map((notice) => (
            <Card key={notice.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{getCategoryIcon(notice.category)}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-semibold mb-1">{notice.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="size-4" />
                          {new Date(notice.date).toLocaleDateString('en-US', { 
                            day: 'numeric', 
                            month: 'long', 
                            year: 'numeric' 
                          })}
                          <span>•</span>
                          <span>Posted by {notice.postedBy}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant={getPriorityColor(notice.priority)}>
                          {notice.priority}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {notice.category}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-gray-700">{notice.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {filteredNotices.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Bell className="size-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-semibold mb-2">No notices found</h3>
            <p className="text-gray-600">Check back later for updates</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function AdminNotices() {
  const [isCreating, setIsCreating] = useState(false);
  const [newNotice, setNewNotice] = useState({
    title: '',
    description: '',
    category: 'general' as 'general' | 'academic' | 'exam' | 'event',
    priority: 'medium' as 'low' | 'medium' | 'high',
  });

  const handleCreate = () => {
    if (!newNotice.title || !newNotice.description) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success('Notice published successfully!');
    setIsCreating(false);
    setNewNotice({ title: '', description: '', category: 'general', priority: 'medium' });
  };

  const handleDelete = (id: string) => {
    toast.success('Notice deleted successfully!');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Manage Notices</h1>
          <p className="text-gray-600">Create and manage system notices</p>
        </div>
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="size-4 mr-2" />
              Create Notice
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Notice</DialogTitle>
              <DialogDescription>Publish a notice to all users</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Title *</Label>
                <Input
                  value={newNotice.title}
                  onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
                  placeholder="Notice title"
                />
              </div>
              <div>
                <Label>Description *</Label>
                <Textarea
                  value={newNotice.description}
                  onChange={(e) => setNewNotice({ ...newNotice, description: e.target.value })}
                  placeholder="Notice description"
                  rows={5}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Category</Label>
                  <Select 
                    value={newNotice.category} 
                    onValueChange={(value: any) => setNewNotice({ ...newNotice, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="academic">Academic</SelectItem>
                      <SelectItem value="exam">Examination</SelectItem>
                      <SelectItem value="event">Event</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Priority</Label>
                  <Select 
                    value={newNotice.priority} 
                    onValueChange={(value: any) => setNewNotice({ ...newNotice, priority: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button className="w-full" onClick={handleCreate}>
                Publish Notice
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {notices.map((notice) => (
          <Card key={notice.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{notice.title}</h3>
                    <Badge variant={getPriorityColor(notice.priority)}>
                      {notice.priority}
                    </Badge>
                    <Badge variant="outline" className="capitalize">
                      {notice.category}
                    </Badge>
                  </div>
                  <p className="text-gray-700 mb-3">{notice.description}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="size-4" />
                    {new Date(notice.date).toLocaleDateString()}
                    <span>•</span>
                    <span>Posted by {notice.postedBy}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Edit className="size-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleDelete(notice.id)}
                  >
                    <Trash2 className="size-4 text-red-600" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function Notices() {
  const { user } = useAuth();
  
  if (user?.role === 'admin') return <AdminNotices />;
  return <StudentTeacherNotices />;
}
