import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Layout Components
import TopNoticeBar from './components/layout/TopNoticeBar';
import Navbar from './components/layout/Navbar';
import MobileNavDrawer from './components/layout/MobileNavDrawer';
import Footer from './components/layout/Footer';
import ToastContainer from './components/layout/ToastContainer';

// Modals
import CreateDeliveryModal from './components/modals/CreateDeliveryModal';
import OffersModal from './components/modals/OffersModal';
import DriverBiddingModal from './components/modals/DriverBiddingModal';
import GpsTrackingModal from './components/modals/GpsTrackingModal';
import ReceiptModal from './components/modals/ReceiptModal';
import RateDriverModal from './components/modals/RateDriverModal';
import NegotiationChatModal from './components/modals/NegotiationChatModal';
import ClientLimitModal from './components/modals/ClientLimitModal';

// Pages
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ClientDashboard from './pages/ClientDashboard';
import DriverDashboard from './pages/DriverDashboard';
import MerchantDashboard from './pages/MerchantDashboard';
import AdminDashboard from './pages/AdminDashboard';

// Helper component to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <AppProvider>
      <div className="oliv-app min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased font-sans">
        <ScrollToTop />
        
        {/* Top Announcement Ribbon */}
        <TopNoticeBar />

        {/* Global Navigation Bar */}
        <Navbar />

        {/* Mobile Navigation Drawer */}
        <MobileNavDrawer />

        {/* Main Application Routes */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/annonces" element={<SearchPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/client-dashboard" element={<ClientDashboard />} />
            <Route path="/driver-dashboard" element={<DriverDashboard />} />
            <Route path="/merchant-dashboard" element={<MerchantDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            {/* Catch-all redirect to Home */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Global Floating Modals */}
        <CreateDeliveryModal />
        <OffersModal />
        <DriverBiddingModal />
        <GpsTrackingModal />
        <ReceiptModal />
        <RateDriverModal />
        <NegotiationChatModal />
        <ClientLimitModal />

        {/* Toast Notification Container */}
        <ToastContainer />
      </div>
    </AppProvider>
  );
}
