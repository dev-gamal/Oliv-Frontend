import { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { useModals } from './hooks/useUI';
import ErrorBoundary from './components/common/ErrorBoundary';
import FullPageSpinner from './components/common/FullPageSpinner';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Layout Components (eager)
import TopNoticeBar from './components/layout/TopNoticeBar';
import Navbar from './components/layout/Navbar';
import MobileNavDrawer from './components/layout/MobileNavDrawer';
import Footer from './components/layout/Footer';
import ToastContainer from './components/layout/ToastContainer';
import HomePage from './pages/HomePage';

// Lazy-loaded Pages & Dashboards (code-split chunks)
const SearchPage = lazy(() => import('./pages/SearchPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ClientDashboard = lazy(() => import('./pages/ClientDashboard'));
const DriverDashboard = lazy(() => import('./pages/DriverDashboard'));
const MerchantDashboard = lazy(() => import('./pages/MerchantDashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Lazy-loaded Modals (Leaflet & heavy modals stay out of main bundle)
const CreateDeliveryModal = lazy(() => import('./components/modals/CreateDeliveryModal'));
const OffersModal = lazy(() => import('./components/modals/OffersModal'));
const DriverBiddingModal = lazy(() => import('./components/modals/DriverBiddingModal'));
const GpsTrackingModal = lazy(() => import('./components/modals/GpsTrackingModal'));
const ReceiptModal = lazy(() => import('./components/modals/ReceiptModal'));
const RateDriverModal = lazy(() => import('./components/modals/RateDriverModal'));
const NegotiationChatModal = lazy(() => import('./components/modals/NegotiationChatModal'));
const ClientLimitModal = lazy(() => import('./components/modals/ClientLimitModal'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function LazyModalsHost() {
  const { modalState } = useModals();

  return (
    <Suspense fallback={null}>
      {modalState.create && <CreateDeliveryModal />}
      {modalState.offers && <OffersModal />}
      {modalState.bidding && <DriverBiddingModal />}
      {modalState.gps && <GpsTrackingModal />}
      {modalState.receipt && <ReceiptModal />}
      {modalState.rate && <RateDriverModal />}
      {modalState.chat && <NegotiationChatModal />}
      {modalState.clientLimit && <ClientLimitModal />}
    </Suspense>
  );
}

export default function App() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <ErrorBoundary>
      <AppProvider>
        <div className="oliv-app min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased font-sans">
          <ScrollToTop />

          <TopNoticeBar />
          <Navbar onToggleMobileNav={() => setIsMobileNavOpen((prev) => !prev)} />
          <MobileNavDrawer isOpen={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} />

          <main className="flex-1">
            <ErrorBoundary>
              <Suspense fallback={<FullPageSpinner />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/annonces" element={<SearchPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />

                  <Route
                    path="/client-dashboard"
                    element={
                      <ProtectedRoute allow={['client', 'admin']}>
                        <ClientDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/driver-dashboard"
                    element={
                      <ProtectedRoute allow={['driver', 'admin']}>
                        <DriverDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/merchant-dashboard"
                    element={
                      <ProtectedRoute allow={['merchant', 'admin']}>
                        <MerchantDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin-dashboard"
                    element={
                      <ProtectedRoute allow={['admin', 'dispatch', 'finance']}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />

                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </main>

          <Footer />
          <LazyModalsHost />
          <ToastContainer />
        </div>
      </AppProvider>
    </ErrorBoundary>
  );
}
