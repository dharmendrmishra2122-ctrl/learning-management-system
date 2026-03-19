import { createBrowserRouter, Navigate } from 'react-router';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Courses } from './pages/Courses';
import { Assignments } from './pages/Assignments';
import { Attendance } from './pages/Attendance';
import { InternalMarks } from './pages/InternalMarks';
import { Results } from './pages/Results';
import { Fees } from './pages/Fees';
import { Timetable } from './pages/Timetable';
import { Notices } from './pages/Notices';
import { DashboardLayout } from './components/DashboardLayout';

export const lmsRouter = createBrowserRouter([
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/register',
    Component: Register,
  },
  {
    path: '/',
    Component: DashboardLayout,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', Component: Dashboard },
      { path: 'courses', Component: Courses },
      { path: 'assignments', Component: Assignments },
      { path: 'attendance', Component: Attendance },
      { path: 'internal-marks', Component: InternalMarks },
      { path: 'results', Component: Results },
      { path: 'fees', Component: Fees },
      { path: 'timetable', Component: Timetable },
      { path: 'notices', Component: Notices },
      { path: 'students', element: <div className="p-8"><h1 className="text-3xl">Students Management</h1><p className="text-gray-600 mt-2">Student management module</p></div> },
      { path: 'teachers', element: <div className="p-8"><h1 className="text-3xl">Teachers Management</h1><p className="text-gray-600 mt-2">Teacher management module</p></div> },
    ],
  },
]);
