import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { Sidebar } from './Sidebar';
import { Toaster } from './ui/sonner';

export function DashboardLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
      <Toaster />
    </div>
  );
}
