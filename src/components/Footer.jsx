import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';

const Github = (props) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#080808] border-t border-[#66501F]/50 py-14 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand Logo */}
          <div className="text-center md:text-left">
            <span className="text-2xl font-serif font-black tracking-[0.2em] bg-gradient-to-r from-[#FFF4D0] via-[#D4AF37] to-[#AA7C11] bg-clip-text text-transparent">
              AKASH K
            </span>
            <p className="text-xs text-[#B5B0A5] mt-1 font-sans">
              Final-Year Computer Science &amp; Engineering Student • Ambasamudram, Tamil Nadu, India
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-3.5">
            <a
              href="https://github.com/akash012345678"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[#151515] border border-[#66501F]/60 text-[#D4AF37] hover:border-[#D4AF37] hover:text-[#FFD76A] hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:-translate-y-1 transition-all duration-300"
              aria-label="GitHub Profile (Akash)"
              title="GitHub: Akash"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/akash-k"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[#151515] border border-[#66501F]/60 text-[#D4AF37] hover:border-[#D4AF37] hover:text-[#FFD76A] hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:-translate-y-1 transition-all duration-300"
              aria-label="LinkedIn Profile (Akash K)"
              title="LinkedIn: Akash K"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:akash07k06@gmail.com"
              className="p-2.5 rounded-full bg-[#151515] border border-[#66501F]/60 text-[#D4AF37] hover:border-[#D4AF37] hover:text-[#FFD76A] hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:-translate-y-1 transition-all duration-300"
              aria-label="Email Address"
              title="akash07k06@gmail.com"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="border-t border-[#66501F]/30 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#B5B0A5]">
          <p>© {new Date().getFullYear()} Akash K — All rights reserved.</p>
          <p className="mt-2 sm:mt-0 font-mono text-[11px] text-[#A68832]">
            Crafted with Distinction & Engineering Precision
          </p>
        </div>
      </div>

      {/* Floating Scroll To Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute right-6 -top-5 md:right-12 p-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F2D58A] text-[#050505] shadow-[0_4px_20px_rgba(212,175,55,0.4)] hover:shadow-[0_6px_25px_rgba(212,175,55,0.6)] transition-all hover:scale-110 active:scale-95 cursor-pointer"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5 font-bold" />
      </button>
    </footer>
  );
};

export default Footer;
