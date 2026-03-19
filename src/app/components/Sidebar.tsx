import { Link, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  BookOpen, 
  ClipboardList, 
  DollarSign, 
  UserCheck, 
  Award, 
  FileText, 
  Calendar, 
  Bell,
  Users,
  LogOut,
  GraduationCap
} from 'lucide-react';
import { Button } from './ui/button';
import { cn } from './ui/utils';

export function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const studentLinks = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/courses', icon: BookOpen, label: 'My Courses' },
    { to: '/assignments', icon: ClipboardList, label: 'Assignments' },
    { to: '/attendance', icon: UserCheck, label: 'Attendance' },
    { to: '/internal-marks', icon: Award, label: 'Internal Marks' },
    { to: '/results', icon: FileText, label: 'Results' },
    { to: '/fees', icon: DollarSign, label: 'Fees' },
    { to: '/timetable', icon: Calendar, label: 'Timetable' },
    { to: '/notices', icon: Bell, label: 'Notices' },
  ];

  const teacherLinks = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/courses', icon: BookOpen, label: 'My Courses' },
    { to: '/assignments', icon: ClipboardList, label: 'Assignments' },
    { to: '/attendance', icon: UserCheck, label: 'Attendance' },
    { to: '/internal-marks', icon: Award, label: 'Internal Marks' },
    { to: '/students', icon: Users, label: 'Students' },
    { to: '/timetable', icon: Calendar, label: 'Timetable' },
    { to: '/notices', icon: Bell, label: 'Notices' },
  ];

  const adminLinks = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/students', icon: Users, label: 'Students' },
    { to: '/teachers', icon: Users, label: 'Teachers' },
    { to: '/courses', icon: BookOpen, label: 'Courses' },
    { to: '/fees', icon: DollarSign, label: 'Fee Management' },
    { to: '/timetable', icon: Calendar, label: 'Timetable' },
    { to: '/notices', icon: Bell, label: 'Notices' },
    { to: '/results', icon: FileText, label: 'Results' },
  ];

  const links = user?.role === 'student' 
    ? studentLinks 
    : user?.role === 'teacher' 
    ? teacherLinks 
    : adminLinks;

  return (
    <aside className="w-64 bg-white border-r min-h-screen flex flex-col">
      <div className="p-6 border-b">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <GraduationCap className="size-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg">EduPortal</h1>
            <p className="text-xs text-gray-600">Learning Management</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.to;
          
          return (
            <Link key={link.to} to={link.to}>
              <Button
                variant="ghost"
                className={cn(
                  'w-full justify-start',
                  isActive && 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                )}
              >
                <Icon className="size-4 mr-3" />
                {link.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t">
        <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
          <img
            src={user?.profileImage || 'https://via.placeholder.com/40'}
            alt={user?.name}
            className="size-10 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm truncate">{user?.name}</p>
            <p className="text-xs text-gray-600 capitalize">{user?.role}</p>
          </div>
        </div>
        <Button
          variant="outline"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={logout}
        >
          <LogOut className="size-4 mr-3" />
          Logout
        </Button>
      </div>
    </aside>
  );
}
