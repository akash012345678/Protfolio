import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sun, Moon, Menu, X, ShieldAlert, Sparkles } from 'lucide-react';
import { getCurrentUser } from '../services/authService';

const Navbar = ({ isDarkMode, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Skills', to: 'skills' },
    { name: 'Experience', to: 'experience' },
    { name: 'Projects', to: 'projects' },
    { name: 'Education', to: 'education' },
    { name: 'Certifications', to: 'certifications' },
    { name: 'Contact', to: 'contact' },
  ];

  // Watch for scroll position, calculate progress & detect active section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Progress bar calc
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }

      // Detect active section on home page
      if (location.pathname === '/') {
        const sectionIds = ['contact', 'certifications', 'education', 'projects', 'experience', 'skills', 'about', 'home'];
        const scrollPosition = window.scrollY + 250;

        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el) {
            const top = el.offsetTop;
            if (scrollPosition >= top) {
              setActiveSection(id);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location]);

  // Update Admin status on location changes
  useEffect(() => {
    setIsAdminLoggedIn(!!getCurrentUser());
  }, [location]);

  const handleLinkClick = (id) => {
    setIsOpen(false);
    setActiveSection(id);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050505]/90 backdrop-blur-md py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)] border-b border-[#66501F]/40'
          : 'bg-transparent py-5'
      }`}
    >
      {/* Scroll Progress Bar in Metallic Gold */}
      <div 
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#66501F] via-[#D4AF37] to-[#FFD76A] transition-all duration-100 ease-out origin-left shadow-[0_0_8px_rgba(212,175,55,0.6)]"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo with Luxury Serif Brand Mark */}
          <div 
            className="flex-shrink-0 cursor-pointer flex items-center gap-2 group" 
            onClick={() => handleLinkClick('home')}
          >
            <div className="w-8 h-8 rounded-lg bg-[#151515] border border-[#66501F] flex items-center justify-center group-hover:border-[#D4AF37] group-hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all">
              <span className="font-serif font-black text-xs text-[#D4AF37]">AK</span>
            </div>
            <span className="text-xl sm:text-2xl font-serif font-bold tracking-[0.18em] bg-gradient-to-r from-[#FFF4D0] via-[#D4AF37] to-[#AA7C11] bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
              AKASH K
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-5 xl:space-x-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.to;
              return (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link.to)}
                  className={`relative text-xs uppercase tracking-widest font-semibold transition-all cursor-pointer py-1 ${
                    isActive
                      ? 'text-[#FFD76A] font-bold'
                      : 'text-[#B5B0A5] hover:text-[#D4AF37]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full" />
                  )}
                </button>
              );
            })}

            {/* Admin Login/Dashboard Indicator */}
            {isAdminLoggedIn ? (
              <Link
                to="/admin"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#151515] text-[#D4AF37] border border-[#66501F] hover:border-[#D4AF37] hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Dashboard</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#B5B0A5] hover:text-[#F2D58A] bg-[#101010] border border-[#66501F]/60 hover:border-[#D4AF37] transition-all"
              >
                <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                <span>Portal</span>
              </Link>
            )}

            {/* Ambient Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-[#151515] border border-[#66501F]/50 hover:border-[#D4AF37] text-[#D4AF37] hover:shadow-[0_0_12px_rgba(212,175,55,0.25)] transition-all cursor-pointer"
              aria-label="Toggle Atmosphere"
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 text-[#FFD76A]" />
              ) : (
                <Moon className="w-4 h-4 text-[#F2D58A]" />
              )}
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-full bg-[#151515] border border-[#66501F]/60 text-[#D4AF37]"
              aria-label="Toggle Atmosphere"
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 text-[#FFD76A]" />
              ) : (
                <Moon className="w-4 h-4 text-[#F2D58A]" />
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-md bg-[#151515] border border-[#66501F] text-[#D4AF37] hover:bg-[#1a1a1a] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#101010] border-b border-[#66501F]/60 shadow-2xl animate-fade-in-down">
          <div className="px-4 pt-3 pb-5 space-y-2 flex flex-col items-start">
            {navLinks.map((link) => {
              const isActive = activeSection === link.to;
              return (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link.to)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm tracking-wider uppercase font-semibold transition-all ${
                    isActive
                      ? 'bg-[#151515] text-[#FFD76A] border-l-2 border-[#D4AF37]'
                      : 'text-[#B5B0A5] hover:text-[#D4AF37] hover:bg-[#151515]'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}

            <div className="w-full border-t border-[#66501F]/40 my-2 pt-3">
              {isAdminLoggedIn ? (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#F2D58A] text-[#050505] font-bold text-center text-xs transition-all shadow-md"
                >
                  <ShieldAlert className="w-4 h-4" />
                  Admin Dashboard
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-[#66501F] bg-[#151515] text-[#F2D58A] hover:border-[#D4AF37] text-xs font-semibold text-center transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Admin Portal
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
