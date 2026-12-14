import React, { Component, Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { PageSkeleton } from './components/ui/Skeleton';
import { AuthProvider } from './context/AuthContext';
import { CareerDataProvider } from './context/CareerDataContext';
import { ToastProvider } from './context/ToastContext';

// Lazy-loaded pages for optimal bundle splitting and fast initial render
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const ResumeUploadPage = lazy(() =>
  import('./pages/ResumeUploadPage').then((m) => ({ default: m.ResumeUploadPage }))
);
const AIResultsPage = lazy(() =>
  import('./pages/AIResultsPage').then((m) => ({ default: m.AIResultsPage }))
);
const MockInterviewPage = lazy(() =>
  import('./pages/MockInterviewPage').then((m) => ({ default: m.MockInterviewPage }))
);
const JobsPage = lazy(() => import('./pages/JobsPage').then((m) => ({ default: m.JobsPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const SignupPage = lazy(() =>
  import('./pages/SignupPage').then((m) => ({ default: m.SignupPage }))
);
const ForgotPasswordPage = lazy(() =>
  import('./pages/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage }))
);

interface ErrorBoundaryState {
  hasError: boolean;
}

class RouteErrorBoundary extends Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-4">
          <h2 className="text-2xl font-bold text-white">Something went wrong loading this view</h2>
          <p className="text-sm text-slate-400">
            A new version of CareerAI may have been deployed. Reload to load the latest bundle.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const AppRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <RouteErrorBoundary key={location.pathname}>
      <Suspense fallback={<PageSkeleton />}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/resume-upload" element={<ResumeUploadPage />} />
          <Route path="/results" element={<AIResultsPage />} />
          <Route path="/interview" element={<MockInterviewPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </RouteErrorBoundary>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <CareerDataProvider>
            <Layout>
              <AppRoutes />
            </Layout>
          </CareerDataProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
