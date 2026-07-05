import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useTheme } from './hooks/useTheme.js';
import { useTweaks } from './hooks/useTweaks.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import HomeScreen        from './screens/HomeScreen.jsx';
import HotelsScreen      from './screens/HotelsScreen.jsx';
import DetailScreen      from './screens/DetailScreen.jsx';
import BookingScreen     from './screens/BookingScreen.jsx';
import LoginScreen       from './screens/LoginScreen.jsx';
import ProfileScreen     from './screens/ProfileScreen.jsx';
import ReservationScreen from './screens/ReservationScreen.jsx';
import HostScreen        from './screens/HostScreen.jsx';
import AddRoomsScreen    from './screens/AddRoomsScreen.jsx';
import AboutScreen       from './screens/AboutScreen.jsx';
import JournalScreen     from './screens/JournalScreen.jsx';
import JournalPostScreen from './screens/JournalPostScreen.jsx';
import HelpScreen        from './screens/HelpScreen.jsx';
import ContactScreen     from './screens/ContactScreen.jsx';
import LegalScreen       from './screens/LegalScreen.jsx';
import BecomeHostScreen  from './screens/BecomeHostScreen.jsx';
import NotFoundScreen    from './screens/NotFoundScreen.jsx';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Need a slight delay to ensure the page has rendered before scrolling
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          // Adjust for header height (usually ~70px)
          const headerOffset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 50);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [theme, setTheme]   = useTheme();
  const [tweaks, setTweak]  = useTweaks(theme);

  return (
    <BrowserRouter>
      <div className="app">
        <ScrollToTop />
        <Header theme={theme} setTheme={setTheme} />
        <main className="main">
          <Routes>
            <Route path="/"                element={<HomeScreen />} />
            <Route path="/hotels"          element={<HotelsScreen />} />
            <Route path="/hotel/:slug"     element={<DetailScreen />} />
            <Route path="/booking"         element={<ProtectedRoute requireRole="customer"><BookingScreen /></ProtectedRoute>} />
            <Route path="/login"           element={<LoginScreen />} />
            <Route path="/profile"         element={<ProtectedRoute requireRole="customer"><ProfileScreen /></ProtectedRoute>} />
            <Route path="/reservations/:id" element={<ProtectedRoute requireRole="customer"><ReservationScreen /></ProtectedRoute>} />
            <Route path="/host/dashboard"  element={<ProtectedRoute requireRole="host"><HostScreen /></ProtectedRoute>} />
            <Route path="/host/profile"    element={<ProtectedRoute requireRole="host"><HostScreen tab="profile" /></ProtectedRoute>} />
            <Route path="/host/add-rooms"  element={<ProtectedRoute requireRole="host"><AddRoomsScreen /></ProtectedRoute>} />

            {/* Static editorial pages */}
            <Route path="/about"           element={<AboutScreen />} />
            <Route path="/journal"         element={<JournalScreen />} />
            <Route path="/journal/:slug"   element={<JournalPostScreen />} />
            <Route path="/help"            element={<HelpScreen />} />
            <Route path="/contact"         element={<ContactScreen />} />
            <Route path="/legal"           element={<LegalScreen />} />
            <Route path="/become-host"     element={<BecomeHostScreen />} />

            <Route path="*"                element={<NotFoundScreen />} />
          </Routes>
        </main>
        <Footer theme={theme} />
      </div>
    </BrowserRouter>
  );
}
