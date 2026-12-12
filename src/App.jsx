import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

// Components & Pages
import Navbar from './components/Navbar';
import ParticlesBg from './components/ParticlesBg';
import Footer from './components/Footer';
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

// Helper component to handle automatic anchor scrolling when returning from other routes
const RouteScrollHandler = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const targetId = location.state.scrollTo;
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
      // Clean state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return null;
};

// Layout wrapper for home page
const MainLayout = ({ isDarkMode, toggleTheme }) => {
  return (
    <>
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <main>
        <Home />
      </main>
      <Footer />
    </>
  );
};

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(true); // default to luxury black & gold mode
  const [appLoading, setAppLoading] = useState(true);

  // Sync theme with DOM body classes - always maintain luxury dark canvas
  useEffect(() => {
    document.body.classList.add('dark');
    document.documentElement.classList.add('dark');
    
    // Simulate luxury loader mounting
    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 1300);

    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    // We maintain luxury styling while allowing subtle ambient toggle if desired
    setIsDarkMode(prev => !prev);
  };

  return (
    <Router>
      <RouteScrollHandler />
      
      <AnimatePresence mode="wait">
        {appLoading ? (
          <motion.div
            key="app-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
            className="fixed inset-0 z-[9999] bg-[#050505] flex flex-col items-center justify-center text-[#F5F5F5]"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <div className="relative flex items-center justify-center mb-6">
                <div className="w-16 h-16 border-2 border-[#66501F] border-t-[#D4AF37] rounded-full animate-spin" />
                <Terminal className="w-6 h-6 text-[#D4AF37] absolute animate-pulse-slow" />
              </div>
              <h1 className="text-xl sm:text-2xl font-serif font-black tracking-widest bg-gradient-to-r from-[#FFF4D0] via-[#D4AF37] to-[#AA7C11] bg-clip-text text-transparent">
                AKASH K
              </h1>
              <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-2" />
              <p className="text-[11px] text-[#B5B0A5] font-mono uppercase tracking-[0.25em] animate-pulse">
                Luxury Portfolio
              </p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="app-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen relative bg-[#050505] text-[#F5F5F5]"
          >
            {/* Golden Constellation Particle Background */}
            <ParticlesBg />

            {/* Pages Routing */}
            <Routes>
              <Route path="/" element={<MainLayout isDarkMode={isDarkMode} toggleTheme={toggleTheme} />} />
              <Route path="/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </motion.div>
        )}
      </AnimatePresence>
    </Router>
  );
};

export default App;
