import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LeadPopup from './components/LeadPopup';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import GlobalReach from './pages/GlobalReach';
import Contact from './pages/Contact';

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return null;
}

export default function App() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [prefilledCourse, setPrefilledCourse] = useState('');
  const location = useLocation();

  useEffect(() => {
    setIsPopupOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const hasSeenPopup = window.sessionStorage.getItem('sa-uniway-popup-seen');

    if (hasSeenPopup) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setIsPopupOpen(true);
      window.sessionStorage.setItem('sa-uniway-popup-seen', 'true');
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const openPopup = (course = '') => {
    setPrefilledCourse(course);
    setIsPopupOpen(true);
    window.sessionStorage.setItem('sa-uniway-popup-seen', 'true');
  };

  return (
    <div className="min-h-screen bg-white text-brand-ink">
      <ScrollToTop />
      <Header onOpenPopup={openPopup} />
      <main>
        <Routes>
          <Route path="/" element={<Home onOpenPopup={openPopup} />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services onOpenPopup={openPopup} />} />
          <Route path="/global-reach" element={<GlobalReach onOpenPopup={openPopup} />} />
          <Route path="/contact" element={<Contact onOpenPopup={openPopup} />} />
        </Routes>
      </main>
      <Footer />
      <LeadPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        prefilledCourse={prefilledCourse}
      />
    </div>
  );
}
