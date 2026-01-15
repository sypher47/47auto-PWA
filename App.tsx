import React, { Suspense, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import BottomNav from './components/BottomNav';

// Lazy load screens
const ServiceTracker = React.lazy(() => import('./screens/ServiceTracker'));
const Shop = React.lazy(() => import('./screens/Shop'));
const Garage = React.lazy(() => import('./screens/Garage'));
const JobBoard = React.lazy(() => import('./screens/JobBoard'));
const Onboarding = React.lazy(() => import('./screens/Onboarding'));
const BookService = React.lazy(() => import('./screens/BookService'));
const RateService = React.lazy(() => import('./screens/RateService'));
const DriverProfile = React.lazy(() => import('./screens/DriverProfile'));
const ServiceHistory = React.lazy(() => import('./screens/ServiceHistory'));

// Mechanic Screens
const JobDetails = React.lazy(() => import('./screens/JobDetails'));
const MyJobs = React.lazy(() => import('./screens/MyJobs'));
const MechanicProfile = React.lazy(() => import('./screens/MechanicProfile'));
const Earnings = React.lazy(() => import('./screens/Earnings'));
const Notifications = React.lazy(() => import('./screens/Notifications'));

// Loading component
const Loading = () => (
  <div className="min-h-screen bg-brand-navy flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-coral"></div>
  </div>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

import { UserProvider, useUser } from './context/UserContext';

const AppContent: React.FC = () => {
  const { user, isLoading } = useUser();
  const location = useLocation();

  if (isLoading) {
    return <Loading />;
  }

  if (!user) {
    return (
      <Suspense fallback={<Loading />}>
        <Onboarding onComplete={() => {
          // Context update handles the state change, forcing re-render
        }} />
      </Suspense>
    );
  }

  return (
    <>
      <Suspense fallback={<Loading />}>
        <Routes>
          {user.role === 'driver' ? (
            // Driver Routes
            <>
              <Route path="/" element={<ServiceTracker />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/garage" element={<Garage />} />
              <Route path="/book" element={<BookService />} />
              <Route path="/rate" element={<RateService />} />
              <Route path="/profile" element={<DriverProfile />} />
              <Route path="/history" element={<ServiceHistory />} />
              <Route path="/notifications" element={<Notifications />} />
              {/* Fallback for driver */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </>
          ) : (
            // Mechanic Routes
            <>
              <Route path="/jobs" element={<JobBoard />} />
              <Route path="/jobs/:id" element={<JobDetails />} />
              <Route path="/my-jobs" element={<MyJobs />} />
              <Route path="/profile" element={<MechanicProfile />} />
              <Route path="/earnings" element={<Earnings />} />
              {/* Fallback for mechanic */}
              <Route path="*" element={<Navigate to="/jobs" replace />} />
            </>
          )}
        </Routes>
      </Suspense>
      <BottomNav />
    </>
  );
};

import ErrorBoundary from './components/ErrorBoundary';

const App: React.FC = () => {
  return (
    <UserProvider>
      <Router>
        <ErrorBoundary>
          <ScrollToTop />
          <div className="antialiased min-h-screen font-sans selection:bg-brand-teal selection:text-white bg-brand-navy">
            <AppContent />
          </div>
        </ErrorBoundary>
      </Router>
    </UserProvider>
  );
};

export default App;