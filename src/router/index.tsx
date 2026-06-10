import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/authStore';
import { AppShell } from '@/components/layout/AppShell';
import { SkeletonCard } from '@/components/ui/Spinner';

// Lazy load all pages
const LandingPage = lazy(() => import('@/pages/shared/LandingPage').then(m => ({ default: m.LandingPage })));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage').then(m => ({ default: m.LoginPage })));
const SchoolSetupPage = lazy(() => import('@/pages/auth/SchoolSetupPage').then(m => ({ default: m.SchoolSetupPage })));
const NotFoundPage = lazy(() => import('@/pages/shared/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

// Parent
const ParentHome = lazy(() => import('@/pages/parent/ParentHome').then(m => ({ default: m.ParentHome })));
const ParentResults = lazy(() => import('@/pages/parent/ParentResults').then(m => ({ default: m.ParentResults })));
const ParentMessages = lazy(() => import('@/pages/parent/ParentMessages').then(m => ({ default: m.ParentMessages })));
const ParentPayments = lazy(() => import('@/pages/parent/ParentPayments').then(m => ({ default: m.ParentPayments })));
const ParentTripTracker = lazy(() => import('@/pages/parent/ParentTripTracker').then(m => ({ default: m.ParentTripTracker })));
const ParentHomework = lazy(() => import('@/pages/parent/ParentHomework').then(m => ({ default: m.ParentHomework })));
const ParentCalendar = lazy(() => import('@/pages/parent/ParentCalendar').then(m => ({ default: m.ParentCalendar })));
const ParentGallery = lazy(() => import('@/pages/parent/ParentGallery').then(m => ({ default: m.ParentGallery })));
const ParentMore = lazy(() => import('@/pages/parent/ParentMore').then(m => ({ default: m.ParentMore })));

// Teacher
const TeacherHome = lazy(() => import('@/pages/teacher/TeacherHome').then(m => ({ default: m.TeacherHome })));
const TeacherMarkbook = lazy(() => import('@/pages/teacher/TeacherMarkbook').then(m => ({ default: m.TeacherMarkbook })));
const TeacherAssignments = lazy(() => import('@/pages/teacher/TeacherAssignments').then(m => ({ default: m.TeacherAssignments })));
const TeacherMessages = lazy(() => import('@/pages/teacher/TeacherMessages').then(m => ({ default: m.TeacherMessages })));
const TeacherRegister = lazy(() => import('@/pages/teacher/TeacherRegister').then(m => ({ default: m.TeacherRegister })));
const TeacherLibrary = lazy(() => import('@/pages/teacher/TeacherLibrary').then(m => ({ default: m.TeacherLibrary })));
const TeacherPastoral = lazy(() => import('@/pages/teacher/TeacherPastoral').then(m => ({ default: m.TeacherPastoral })));

// Student
const StudentHome = lazy(() => import('@/pages/student/StudentHome').then(m => ({ default: m.StudentHome })));
const StudentAssignments = lazy(() => import('@/pages/student/StudentAssignments').then(m => ({ default: m.StudentAssignments })));
const StudentResults = lazy(() => import('@/pages/student/StudentResults').then(m => ({ default: m.StudentResults })));
const StudentLibrary = lazy(() => import('@/pages/student/StudentLibrary').then(m => ({ default: m.StudentLibrary })));
const StudentMessages = lazy(() => import('@/pages/student/StudentMessages').then(m => ({ default: m.StudentMessages })));

// Management
const ManagementOverview = lazy(() => import('@/pages/management/ManagementOverview').then(m => ({ default: m.ManagementOverview })));
const ManagementFinance = lazy(() => import('@/pages/management/ManagementFinance').then(m => ({ default: m.ManagementFinance })));
const ManagementStudents = lazy(() => import('@/pages/management/ManagementStudents').then(m => ({ default: m.ManagementStudents })));
const ManagementBroadcast = lazy(() => import('@/pages/management/ManagementBroadcast').then(m => ({ default: m.ManagementBroadcast })));
const ManagementStaff = lazy(() => import('@/pages/management/ManagementStaff').then(m => ({ default: m.ManagementStaff })));
const ManagementSettings = lazy(() => import('@/pages/management/ManagementSettings').then(m => ({ default: m.ManagementSettings })));

const Loader = () => (
  <div className="p-4 space-y-3">
    <SkeletonCard /><SkeletonCard /><SkeletonCard />
  </div>
);

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

const AuthRedirect = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, user } = useAuthStore();
  if (!isAuthenticated) return <>{children}</>;
  const routes: Record<string, string> = {
    parent: '/parent', teacher: '/teacher', student: '/student',
    management: '/management', school_admin: '/management', finance: '/management',
  };
  return <Navigate to={routes[user?.role || 'parent'] || '/parent'} replace />;
};

export const AppRouter = () => {
  const location = useLocation();
  return (
    <Suspense fallback={<Loader />}>
      <Routes location={location}>
        {/* Public */}
        <Route path="/" element={<AuthRedirect><LandingPage /></AuthRedirect>} />
        <Route path="/login" element={<AuthRedirect><LoginPage /></AuthRedirect>} />
        <Route path="/setup" element={<SchoolSetupPage />} />

        {/* Protected portals */}
        <Route element={<ProtectedRoute><AppShell /></ProtectedRoute>}>
          {/* Parent */}
          <Route path="/parent" element={<ParentHome />} />
          <Route path="/parent/results" element={<ParentResults />} />
          <Route path="/parent/messages" element={<ParentMessages />} />
          <Route path="/parent/payments" element={<ParentPayments />} />
          <Route path="/parent/trip-tracker" element={<ParentTripTracker />} />
          <Route path="/parent/homework" element={<ParentHomework />} />
          <Route path="/parent/calendar" element={<ParentCalendar />} />
          <Route path="/parent/gallery" element={<ParentGallery />} />
          <Route path="/parent/more" element={<ParentMore />} />

          {/* Teacher */}
          <Route path="/teacher" element={<TeacherHome />} />
          <Route path="/teacher/markbook" element={<TeacherMarkbook />} />
          <Route path="/teacher/assignments" element={<TeacherAssignments />} />
          <Route path="/teacher/messages" element={<TeacherMessages />} />
          <Route path="/teacher/register" element={<TeacherRegister />} />
          <Route path="/teacher/library" element={<TeacherLibrary />} />
          <Route path="/teacher/pastoral" element={<TeacherPastoral />} />

          {/* Student */}
          <Route path="/student" element={<StudentHome />} />
          <Route path="/student/assignments" element={<StudentAssignments />} />
          <Route path="/student/results" element={<StudentResults />} />
          <Route path="/student/library" element={<StudentLibrary />} />
          <Route path="/student/messages" element={<StudentMessages />} />

          {/* Management */}
          <Route path="/management" element={<ManagementOverview />} />
          <Route path="/management/finance" element={<ManagementFinance />} />
          <Route path="/management/students" element={<ManagementStudents />} />
          <Route path="/management/broadcast" element={<ManagementBroadcast />} />
          <Route path="/management/staff" element={<ManagementStaff />} />
          <Route path="/management/settings" element={<ManagementSettings />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};
