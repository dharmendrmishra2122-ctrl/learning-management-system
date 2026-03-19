import { RouterProvider } from 'react-router';
import { AuthProvider } from './context/AuthContext';
import { lmsRouter } from './lms-routes';

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={lmsRouter} />
    </AuthProvider>
  );
}
