import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage, ProfilePage, RequireAuth } from '../../features/auth';
import { TasksPage } from '../../features/tasks';
import { NotificationsPage } from '../../features/notifications';
import { Loader } from '../../shared/ui';
import { AppLayout } from '../layout/AppLayout';

// The dashboard is loaded lazily: its code (with the charts library)
// is downloaded only when the user opens the dashboard.
const DashboardPage = lazy(() =>
  import('../../features/dashboard').then((module) => ({ default: module.DashboardPage })),
);

// All pages of the app. Every page belongs to a feature.
// Pages inside <RequireAuth> are visible only after login.
export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        element={
          <RequireAuth>
            <AppLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route
          path="/dashboard"
          element={
            <Suspense fallback={<Loader />}>
              <DashboardPage />
            </Suspense>
          }
        />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
