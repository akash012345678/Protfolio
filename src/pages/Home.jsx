import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, Mail, BookOpen, Cpu, Award, Send, 
  CheckCircle, AlertCircle, ExternalLink, Code2, 
  Database, Terminal, Settings, Briefcase, GraduationCap,
  Sparkles, Globe, MapPin, Code, Layers, ShieldCheck,
  Brain, Server, Phone, Calendar, Check
} from 'lucide-react';
import { getProjects } from '../services/projectService';
import { sendMessage } from '../services/messageService';
import Portrait3DShowcase from '../components/Portrait3DShowcase';
import Interactive3DCard from '../components/Interactive3DCard';
import TechnologyStackShowcase from '../components/TechnologyStackShowcase';
import AboutPortraitShowcase from '../components/AboutPortraitShowcase';
import akashPhoto from '../assets/akash_cutout.png';
import akashSeated from '../assets/akash_seated.jpg';
import akashSkillsStudy from '../assets/akash_skills_study.jpg';
import akashEducation from '../assets/akash_education.jpg';

// =========================================================================
// PORTRAIT IMAGE CONFIGURATION:
// Connected to Akash's uploaded photograph
// =========================================================================
const AKASH_PORTRAIT_IMAGE = akashPhoto;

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

const Home = () => {
  // --- Professional Dual Identity (Full-Stack Developer & AI/ML Engineer) ---
  const professionalRoles = [
    "Full-Stack Developer",
    "AI/ML Engineer"
  ];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % professionalRoles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [professionalRoles.length]);

  // --- Dynamic Projects State ---
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [selectedTechFilter, setSelectedTechFilter] = useState('All');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (err) {
        console.error("Error fetching projects:", err);
      } finally {
        setLoadingProjects(false);
      }
    };
    fetchProjects();
  }, []);

  // --- Skills Data (Aligned with Resume, No Fake Percentages) ---
  const skillCategories = [
    {
      title: 'Programming',
      subtitle: 'Core Languages',
      icon: Code,
      skills: ['Python', 'Java']
    },
    {
      title: 'Frontend',
      subtitle: 'User Interfaces',
      icon: Layers,
      skills: ['React.js']
    },
    {
      title: 'Backend',
      subtitle: 'APIs & Services',
      icon: Server,
      skills: ['Node.js', 'Express.js', 'FastAPI']
    },
    {
      title: 'Databases',
      subtitle: 'Data Storage',
      icon: Database,
      skills: ['MongoDB', 'MySQL', 'Supabase PostgreSQL']
    },
    {
      title: 'AI/ML',
      subtitle: 'Intelligence & Vision',
      icon: Brain,
      skills: ['Machine Learning', 'Computer Vision', 'OpenCV', 'YOLOv8', 'Sentence-BERT']
    },
    {
      title: 'Tools & Development',
      subtitle: 'Workflow & Security',
      icon: Settings,
      skills: ['Git', 'GitHub', 'Docker', 'REST APIs', 'JWT Authentication']
    },
    {
      title: 'Core CS',
      subtitle: 'Engineering Foundations',
      icon: Terminal,
      skills: ['OOP', 'DBMS', 'Cloud Computing']
    }
  ];

  // --- Experience Data ---
  const experiences = [
    {
      role: 'Infosys Springboard Intern',
      project: 'TrafficVision AI: AI-Powered Traffic Prediction & Congestion Management System',
      period: '2026',
      githubLink: 'https://github.com/akash012345678/Traffic-Vision-AI.git',
      tech: ['YOLOv8', 'OpenCV', 'Scikit-learn', 'FastAPI', 'React.js', 'Supabase PostgreSQL'],
      contributions: [
        'Built an AI-powered traffic intelligence platform integrating YOLOv8, OpenCV, Scikit-learn, FastAPI, React.js, and Supabase PostgreSQL for end-to-end detection, prediction, and congestion analysis.',
        'Implemented computer vision-based vehicle detection and real-time telemetry processing to convert live traffic streams into structured, analyzable data.',
        'Engineered 15-minute traffic and congestion forecasting, travel-time estimation, and Dijkstra-based route optimization to support data-driven operational decisions.',
        'Developed 3 role-based dashboards (Admin, Operator, Public) with heatmaps, analytics, reports, AI recommendations, and alerts.'
      ]
    }
  ];

  // --- Certifications Data ---
  const certifications = [
    {
      title: 'Troubleshooting',
      issuer: 'Cisco Networking Academy',
      date: '',
      tag: 'Networking'
    },
    {
      title: 'IoT & IIoT 4.0',
      issuer: 'CSE',
      date: '',
      tag: 'IoT Systems'
    },
    {
      title: 'Cloud Computing',
      issuer: 'CSE',
      date: '',
      tag: 'Cloud'
    },
    {
      title: 'Cryptography',
      issuer: 'Infosys',
      date: 'May 2025',
      tag: 'Security'
    },
    {
      title: 'Discipline Start',
      issuer: 'NPTEL',
      date: '',
      tag: 'NPTEL'
    }
  ];

  // --- Contact Form State ---
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [sendingStatus, setSendingStatus] = useState(null); // 'sending', 'success', 'error'
  const [statusMessage, setStatusMessage] = useState('');

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Full name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = 'Please provide a valid email';
    }
    if (!formData.subject.trim()) errors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      errors.message = 'Message details are required';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Write a description of at least 10 characters';
    }
    return errors;
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setSendingStatus('sending');

    try {
      await sendMessage(formData);
      setSendingStatus('success');
      setStatusMessage('Your message was successfully transmitted! Akash will respond to your inquiry shortly.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setSendingStatus('error');
      setStatusMessage('Failed to transmit message: ' + (err.message || 'System issues occurred.'));
    }
  };

  const handleDownloadCV = () => {
    const a = document.createElement('a');
    a.href = '/Akash_K_Resume.pdf';
    a.download = 'Akash K - Resume.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Get distinct tech filters
  const allTechs = ['All', ...new Set(projects.flatMap(p => p.technology))];

  const filteredProjects = selectedTechFilter === 'All' 
    ? projects 
    : projects.filter(p => p.technology.includes(selectedTechFilter));

  return (
    <div className="relative overflow-hidden w-full bg-[#050505] text-[#F5F5F5]">
      {/* Decorative Golden Glowing Ambient Orbs */}
      <div className="glow-orb orb-gold-1" />
      <div className="glow-orb orb-gold-2" />
      <div className="glow-orb orb-gold-3" />

      {/* 1. HERO SECTION */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 sm:pt-24 lg:pt-20 pb-8 lg:pb-10 relative overflow-hidden">
        {/* Subtle Luxury Geometric Grid Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#D4AF37 1px, transparent 1px)`,
            backgroundSize: '36px 36px'
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
          
          {/* Info Details Left Column - Optimized Spacing */}
          <div className="lg:col-span-6 flex flex-col items-start text-left space-y-4 sm:space-y-5 order-2 lg:order-1">
            
            {/* Status Pill in Champagne Gold - Availability */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#151515] text-[#F2D58A] border border-[#66501F]/80 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse flex-shrink-0" />
              <span className="tracking-wide">Open to Full-Stack Development &amp; AI/ML Opportunities.</span>
            </motion.div>

            {/* Main Headings with Elegant Serif Typography - Balanced Spacing */}
            <div className="space-y-2 w-full">
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex items-center gap-3"
              >
                <span className="h-[1.5px] w-8 bg-gradient-to-r from-[#D4AF37] to-transparent" />
                <h4 className="text-xs sm:text-sm font-semibold text-[#B5B0A5] uppercase tracking-[0.22em] font-mono">
                  FINAL-YEAR COMPUTER SCIENCE &amp; ENGINEERING STUDENT
                </h4>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl sm:text-6xl lg:text-7xl font-serif font-black text-[#F5F5F5] leading-[1.08] tracking-tight"
              >
                Hi, I'm <span className="bg-gradient-to-r from-[#FFF4D0] via-[#D4AF37] to-[#AA7C11] bg-clip-text text-transparent drop-shadow-sm">Akash K</span>
              </motion.h1>
            </div>

            {/* Professional Identity with Animated Role Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full max-w-xl"
            >
              <div className="relative inline-flex items-center gap-3 px-4 sm:px-5 py-2.5 rounded-2xl bg-[#101010]/95 border border-[#66501F]/80 shadow-[0_4px_25px_rgba(0,0,0,0.8),0_0_18px_rgba(212,175,55,0.2)] backdrop-blur-md overflow-hidden group">
                {/* Subtle Animated Gold Border Glow Effect */}
                <div 
                  className="absolute inset-0 pointer-events-none opacity-25 group-hover:opacity-45 transition-opacity"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255, 215, 106, 0.25), transparent)',
                    animation: 'gold-glow-rotate 10s linear infinite'
                  }}
                />

                <Terminal className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37] flex-shrink-0 animate-pulse" />
                
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#B5B0A5] font-semibold">
                    Role //
                  </span>
                  <div className="h-7 sm:h-8 overflow-hidden flex items-center min-w-[200px] sm:min-w-[240px]">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={professionalRoles[roleIndex]}
                        initial={{ opacity: 0, y: 12, filter: 'blur(3px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -12, filter: 'blur(3px)' }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        className="bg-gradient-to-r from-[#FFF4D0] via-[#D4AF37] to-[#FFD76A] bg-clip-text text-transparent font-serif text-lg sm:text-xl font-bold tracking-tight drop-shadow-sm"
                      >
                        {professionalRoles[roleIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[#B5B0A5] text-sm sm:text-base max-w-xl leading-relaxed font-sans"
            >
              I build <span className="text-[#F2D58A] font-medium">intelligent applications</span>, <span className="text-[#F2D58A] font-medium">scalable full-stack platforms</span>, and <span className="text-[#F2D58A] font-medium">AI-powered solutions</span> that solve real-world problems. Passionate about combining software engineering, machine learning, and computer vision to create impactful technology.
            </motion.p>

            {/* Action Buttons in Gold */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4 w-full pt-1"
            >
              <button
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className="btn-gold-primary flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-xs sm:text-sm tracking-wider font-bold active:scale-95 cursor-pointer shadow-lg"
              >
                <Mail className="w-4 h-4 text-[#050505]" />
                <span>Contact Me</span>
              </button>
              <button
                onClick={handleDownloadCV}
                className="btn-gold-outline flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-xs sm:text-sm tracking-wider font-bold active:scale-95 cursor-pointer shadow-md"
              >
                <Download className="w-4 h-4 text-[#D4AF37]" />
                <span>Download CV</span>
              </button>
            </motion.div>

            {/* Micro Social Handles */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center space-x-4 pt-4 border-t border-[#66501F]/40 w-full max-w-xl"
            >
              <span className="text-[11px] text-[#8C6E1B] uppercase tracking-[0.2em] font-bold font-mono">Connect</span>
              <a
                href="https://github.com/akash012345678"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#151515] border border-[#66501F]/60 text-[#D4AF37] hover:border-[#D4AF37] hover:text-[#FFD76A] hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all"
                aria-label="GitHub Profile (Akash)"
                title="GitHub: Akash"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/akash-k"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#151515] border border-[#66501F]/60 text-[#D4AF37] hover:border-[#D4AF37] hover:text-[#FFD76A] hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all"
                aria-label="LinkedIn Profile (Akash K)"
                title="LinkedIn: Akash K"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:akash07k06@gmail.com"
                className="p-2.5 rounded-xl bg-[#151515] border border-[#66501F]/60 text-[#D4AF37] hover:border-[#D4AF37] hover:text-[#FFD76A] hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all"
                aria-label="Send Email"
                title="akash07k06@gmail.com"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Towering 3D Full-Body Showcase */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center order-1 lg:order-2 w-full relative">
            <Portrait3DShowcase portraitSrc={AKASH_PORTRAIT_IMAGE} />
          </div>
        </div>
      </section>

      {/* 2. ABOUT ME SECTION - LEFT PORTRAIT / RIGHT CONTENT */}
      <section
        id="about"
        className="py-20 sm:py-24 bg-[#050505] border-y border-white/[0.06] transition-colors duration-300 relative overflow-hidden"
      >
        {/* Subtle Editorial Spotlight Backdrop */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(212, 175, 55, 0.08) 0%, rgba(245, 230, 183, 0.02) 45%, transparent 75%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16 sm:space-y-20">
          {/* Balanced 12-Column Layout: LEFT Portrait (5) / RIGHT Content & Academic Cards (7) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* LEFT COLUMN: Akash's Professional Black-Suit Portrait (Stacked first on mobile) */}
            <div className="lg:col-span-5 w-full order-1">
              <AboutPortraitShowcase />
            </div>

            {/* RIGHT COLUMN: Heading, Professional Roles, Bio & Academic Details */}
            <div className="lg:col-span-7 flex flex-col space-y-7 text-left order-2">
              <div className="space-y-4 border-b border-white/[0.08] pb-6">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-[#D4AF37]" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#A8A8A8]">
                    01 / About Me
                  </span>
                </div>

                <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-serif font-black text-[#F5F5F5] leading-[1.08] tracking-tight">
                  Beyond Code.{' '}
                  <span className="bg-gradient-to-r from-[#F5E6B7] via-[#D4AF37] to-[#A68526] bg-clip-text text-transparent">
                    Building Intelligence.
                  </span>
                </h2>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
                  <span className="text-base sm:text-lg font-serif font-bold text-[#F5F5F5]">
                    Akash K
                  </span>
                  <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#D4AF37]" />
                  <span className="text-xs sm:text-sm font-mono text-[#F5E6B7] tracking-wider">
                    Full-Stack Developer | AI/ML Engineer
                  </span>
                </div>
              </div>

              {/* Concise Editorial Introduction */}
              <div className="space-y-4">
                <p className="text-[#F5F5F5] text-base sm:text-lg leading-relaxed font-sans">
                  I'm <span className="text-[#F5E6B7] font-medium">Akash K</span>, a Computer Science and Engineering student passionate about building intelligent applications and scalable digital solutions.
                </p>
                <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed font-sans">
                  I combine full-stack development, machine learning, and computer vision to transform complex ideas into practical technology.
                </p>
                <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed font-sans">
                  I enjoy developing end-to-end applications, experimenting with intelligent systems, and solving real-world engineering challenges.
                </p>
              </div>

              {/* Academic & CGPA Editorial Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <Interactive3DCard maxTilt={6} className="p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-9 h-9 rounded-lg bg-[#16130c] border border-[#D4AF37]/30 flex items-center justify-center">
                      <GraduationCap className="w-4 h-4 text-[#F5E6B7]" />
                    </div>
                    <span className="text-[11px] font-mono tracking-wider text-[#D4AF37]">
                      2023–2027
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A8A8A8] block">
                      Academic Standing
                    </span>
                    <h3 className="text-lg font-serif font-bold text-[#F5F5F5] leading-snug">
                      Final-Year CSE Student
                    </h3>
                    <p className="text-xs text-[#A8A8A8] font-sans leading-relaxed pt-1">
                      National Engineering College, Kovilpatti
                    </p>
                  </div>
                </Interactive3DCard>

                <Interactive3DCard maxTilt={6} className="p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-[#16130c] border border-[#D4AF37]/30 flex items-center justify-center">
                      <Award className="w-4 h-4 text-[#F5E6B7]" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A8A8A8]">
                      CGPA
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A8A8A8] block">
                      Cumulative Score
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <h3 className="text-4xl sm:text-5xl font-serif font-black bg-gradient-to-r from-[#F5E6B7] via-[#D4AF37] to-[#A68526] bg-clip-text text-transparent leading-none">
                        7.63
                      </h3>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
                        CGPA
                      </span>
                    </div>
                    <div className="mt-3 h-[1px] w-16 bg-gradient-to-r from-[#D4AF37]/70 to-transparent" />
                  </div>
                </Interactive3DCard>
              </div>
            </div>
          </div>

          {/* Distinctive Interactive Technology Stack Showcase */}
          <TechnologyStackShowcase />

          {/* Editorial Closing Section: Engineering Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="pt-12 sm:pt-14 border-t border-white/[0.08] relative text-center max-w-2xl mx-auto"
          >
            {/* Cinematic Soft Backlight */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[440px] h-36 pointer-events-none -z-10"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.12) 0%, rgba(245, 230, 183, 0.04) 45%, transparent 72%)',
              }}
            />

            <span className="text-[10px] font-mono uppercase tracking-[0.32em] text-[#A8A8A8] block mb-4">
              Engineering Philosophy
            </span>

            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#F5F5F5] tracking-tight leading-tight">
              Think. Build.{' '}
              <span className="bg-gradient-to-r from-[#F5E6B7] via-[#D4AF37] to-[#A68526] bg-clip-text text-transparent">
                Innovate.
              </span>
            </h3>

            <div className="flex items-center justify-center gap-3 my-4">
              <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#F5E6B7]" />
              <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
            </div>

            <p className="text-sm sm:text-base font-serif italic text-[#F5E6B7]/90 tracking-wide">
              Turning ideas into intelligent solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. SKILLS SECTION - TWO-COLUMN EDITORIAL LAYOUT */}
      <section id="skills" className="py-20 sm:py-24 bg-[#050505] transition-colors duration-300 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* LEFT COLUMN (Desktop & Tablet): Technical Skills Heading + Compact Skill Cards */}
            <div className="md:col-span-7 order-2 md:order-1 space-y-8 text-left">
              {/* Editorial Heading */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-3 border-b border-white/[0.08] pb-6"
              >
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-[#D4AF37]" />
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                    Capabilities
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#F5F5F5] flex items-center gap-3 leading-tight">
                  <Cpu className="w-7 h-7 text-[#D4AF37] flex-shrink-0" />
                  <span>Technical Skills</span>
                </h2>
              </motion.div>

              {/* Compact Skill Category Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {skillCategories.map((category, idx) => {
                  const IconComponent = category.icon;
                  const isLastOdd = idx === skillCategories.length - 1;
                  return (
                    <motion.div
                      key={category.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -3 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className={`rounded-2xl bg-[#0c0c0c]/95 border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 p-4 sm:p-5 transition-all duration-300 shadow-[0_12px_30px_-15px_rgba(0,0,0,0.9)] ${
                        isLastOdd ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-[#15120b] border border-[#D4AF37]/30 flex items-center justify-center flex-shrink-0">
                            <IconComponent className="w-4 h-4 text-[#D4AF37]" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-serif font-bold text-[#F5F5F5] text-base leading-tight truncate">
                              {category.title}
                            </h3>
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#A8A8A8] block truncate">
                              {category.subtitle}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-3.5">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121212] border border-[#D4AF37]/18 hover:border-[#F5E6B3]/55 text-xs font-medium text-[#F5F5F5] hover:text-[#F5E6B3] transition-colors font-sans"
                          >
                            <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Soft Skills & Languages Summary */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="rounded-2xl bg-[#0c0c0c]/95 border border-[#D4AF37]/20 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#D4AF37] mr-1">
                    Soft Skills:
                  </span>
                  {['Leadership', 'Collaboration', 'Communication'].map((soft) => (
                    <span
                      key={soft}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#121212] border border-white/[0.08] text-[#F5E6B3]"
                    >
                      <Check className="w-3 h-3 text-[#D4AF37]" />
                      {soft}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#D4AF37] mr-1">
                    Languages:
                  </span>
                  {['English', 'Tamil'].map((lang) => (
                    <span
                      key={lang}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#121212] border border-white/[0.08] text-[#F5F5F5]"
                    >
                      <Globe className="w-3 h-3 text-[#D4AF37]" />
                      {lang}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* RIGHT COLUMN (Desktop & Tablet) / TOP (Mobile): Akash's Golden Study-Room Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="md:col-span-5 order-1 md:order-2 w-full flex items-center justify-center relative"
            >
              {/* Subtle Golden Ambient Glow Behind Portrait */}
              <div
                className="absolute inset-0 m-auto w-[85%] h-[85%] rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(212, 175, 55, 0.22) 0%, rgba(245, 230, 179, 0.08) 45%, transparent 72%)',
                  filter: 'blur(36px)',
                }}
              />

              {/* Clean Seamless Portrait Container Blending Into #050505 */}
              <div className="relative w-full max-w-[480px] aspect-[10/10.4] rounded-3xl overflow-hidden bg-[#050505]">
                <img
                  src={akashSkillsStudy}
                  alt="Akash K — Study Room Engineering Portrait"
                  className="w-full h-full object-cover object-top select-none"
                />

                {/* Soft Edge Vignette Blending Naturally Into Jet Black */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(5, 5, 5, 0.28) 0%, transparent 18%, transparent 66%, rgba(5, 5, 5, 0.72) 88%, #050505 100%)',
                  }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(5, 5, 5, 0.55) 0%, transparent 14%, transparent 86%, rgba(5, 5, 5, 0.55) 100%)',
                  }}
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. EXPERIENCE SECTION */}
      <section id="experience" className="py-24 bg-[#0a0a0a] border-y border-[#66501F]/40 transition-colors duration-300 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37] bg-[#D4AF37]/10 border border-[#66501F]/60 px-4 py-1.5 rounded-full inline-block">
              Internship
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#F5F5F5] mt-4 flex items-center justify-center gap-3">
              <Briefcase className="w-7 h-7 text-[#D4AF37]" />
              <span>Experience</span>
            </h2>
            <div className="gold-divider mt-4">
              <span className="w-2 h-2 rotate-45 bg-[#D4AF37]" />
            </div>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.role + exp.period}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="glassmorphism-card glow-border p-6 sm:p-8 rounded-2xl border-l-4 border-l-[#D4AF37] text-left shadow-2xl space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#66501F]/40 pb-5">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#D4AF37]/15 border border-[#66501F] text-[#FFD76A]">
                        <Calendar className="w-3 h-3 text-[#D4AF37]" />
                        {exp.period}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#A68832] font-bold">
                        Industry Internship
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#F5F5F5] pt-1">
                      {exp.role} – <span className="text-[#FFD76A]">TrafficVision AI</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#B5B0A5] font-sans">
                      {exp.project}
                    </p>
                  </div>

                  {exp.githubLink && (
                    <a
                      href={exp.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-outline inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider self-start flex-shrink-0"
                    >
                      <Github className="w-4 h-4 text-[#D4AF37]" />
                      <span>View Repository</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
                    </a>
                  )}
                </div>

                {/* Contributions List */}
                <ul className="space-y-3">
                  {exp.contributions.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-3 text-xs sm:text-sm text-[#B5B0A5] leading-relaxed font-sans">
                      <CheckCircle className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-[#66501F]/30">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg bg-[#101010] border border-[#66501F]/60 text-[11px] font-mono font-semibold text-[#F2D58A]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROJECTS SECTION */}
      <section id="projects" className="py-24 transition-colors duration-300 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37] bg-[#D4AF37]/10 border border-[#66501F]/60 px-4 py-1.5 rounded-full inline-block">
              Engineering
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#F5F5F5] mt-4 flex items-center justify-center gap-3">
              <BookOpen className="w-7 h-7 text-[#D4AF37]" />
              <span>Featured Projects</span>
            </h2>
            <div className="gold-divider mt-4">
              <span className="w-2 h-2 rotate-45 bg-[#D4AF37]" />
            </div>
            <p className="text-xs font-mono font-semibold text-[#B5B0A5] mt-3 uppercase tracking-wider">
              AI/ML, Computer Vision, and Full-Stack applications built from the ground up.
            </p>
          </div>

          {/* Tech Filters */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {allTechs.map((tech) => (
              <button
                key={tech}
                onClick={() => setSelectedTechFilter(tech)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-sm tracking-wide ${
                  selectedTechFilter === tech
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#F2D58A] to-[#B89327] text-[#050505] shadow-[0_2px_15px_rgba(212,175,55,0.35)]'
                    : 'bg-[#151515] border border-[#66501F]/70 text-[#B5B0A5] hover:border-[#D4AF37] hover:text-[#F2D58A]'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          {loadingProjects ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-12 h-12 border-2 border-[#66501F] border-t-[#D4AF37] rounded-full animate-spin mb-4" />
              <span className="text-xs text-[#B5B0A5] font-mono uppercase tracking-widest animate-pulse">Loading Projects...</span>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -8, scale: 1.01 }}
                    transition={{ duration: 0.3 }}
                    key={project._id}
                    className="glassmorphism-card glow-border overflow-hidden rounded-2xl flex flex-col h-full shadow-lg group cursor-default"
                  >
                    {/* Project 16:9 Visual Banner (Clear & Unobstructed) */}
                    <div className="aspect-video w-full overflow-hidden relative bg-[#080808] flex items-center justify-center border-b border-[#66501F]/45">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          className="w-full h-full object-cover opacity-95 group-hover:scale-[1.03] group-hover:opacity-100 transition-all duration-700"
                        />
                      ) : null}
                      {/* Subtle Dark Edge Vignette & Warm Gold Top Lighting */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(212, 175, 55, 0.08) 0%, transparent 28%, transparent 72%, rgba(10, 10, 10, 0.65) 100%)'
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow text-left space-y-4">
                      <div className="space-y-2.5">
                        <h3 className="text-[#F5F5F5] font-serif font-bold text-xl sm:text-2xl leading-snug group-hover:text-[#FFD76A] transition-colors">
                          {project.title}
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technology.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 rounded bg-[#101010] text-[10px] font-bold text-[#F2D58A] border border-[#66501F]/70 font-mono uppercase tracking-wider"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-[#B5B0A5] leading-relaxed flex-grow font-sans">
                        {project.description}
                      </p>

                      {/* Action Links */}
                      <div className="flex items-center justify-between border-t border-[#66501F]/30 pt-4 mt-auto">
                        {project.githubLink ? (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs font-bold text-[#D4AF37] hover:text-[#FFD76A] transition-colors"
                          >
                            <Github className="w-4 h-4 text-[#D4AF37]" />
                            <span>GitHub Repository</span>
                          </a>
                        ) : (
                          <span className="text-xs text-[#66501F] font-semibold cursor-not-allowed">
                            Repository Private
                          </span>
                        )}

                        {project.liveLink ? (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs font-bold text-[#FFD76A] hover:underline transition-colors"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-[#8C6E1B] font-medium font-mono">
                            <Code2 className="w-3.5 h-3.5" />
                            Source Available
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* 6. EDUCATION SECTION - EDITORIAL TWO-COLUMN LAYOUT */}
      <section id="education" className="py-20 sm:py-24 bg-[#050505] border-y border-white/[0.06] transition-colors duration-300 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* LEFT SIDE (Desktop & Tablet): Academic Journey Heading & Qualification Cards */}
            <div className="md:col-span-7 order-2 md:order-1 space-y-7 text-left">
              {/* Prominent Editorial Heading */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-3 border-b border-white/[0.08] pb-6"
              >
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-[#D4AF37]" />
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                    Academic Journey
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#F5F5F5] flex items-center gap-3 leading-tight">
                  <GraduationCap className="w-7 h-7 text-[#D4AF37] flex-shrink-0" />
                  <span>Education</span>
                </h2>
              </motion.div>

              {/* Academic Qualification Cards */}
              <div className="space-y-4">
                {/* Undergraduate */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className="group rounded-2xl bg-[#121212] border border-[#D4AF37]/25 hover:border-[#D4AF37]/70 border-l-2 border-l-[#D4AF37] p-5 sm:p-6 transition-all duration-300 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.9)] hover:shadow-[0_20px_44px_-14px_rgba(212,175,55,0.22)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#19140a] border border-[#D4AF37]/35 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <GraduationCap className="w-5 h-5 text-[#D4AF37]" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#F5E6B3]/80 block">
                          Undergraduate
                        </span>
                        <h3 className="text-lg sm:text-xl font-serif font-bold text-[#F5F5F5] leading-snug group-hover:text-[#F5E6B3] transition-colors">
                          B.E. Computer Science and Engineering
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A8A8A8] font-sans">
                          National Engineering College, Kovilpatti
                        </p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1.5 ml-13 sm:ml-0">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#1a150b] border border-[#D4AF37]/35 text-[#D4AF37]">
                        2023–2027
                      </span>
                      <span className="text-sm font-serif font-bold text-[#F5E6B3]">
                        CGPA: 7.63
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Higher Secondary (HSC) */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                  className="group rounded-2xl bg-[#121212] border border-[#D4AF37]/20 hover:border-[#D4AF37]/65 p-5 sm:p-6 transition-all duration-300 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.9)] hover:shadow-[0_20px_44px_-14px_rgba(212,175,55,0.20)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#19140a] border border-[#D4AF37]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <BookOpen className="w-5 h-5 text-[#D4AF37]" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A8A8A8] block">
                          Higher Secondary
                        </span>
                        <h3 className="text-lg sm:text-xl font-serif font-bold text-[#F5F5F5] leading-snug group-hover:text-[#F5E6B3] transition-colors">
                          HSC (Higher Secondary Certificate)
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A8A8A8] font-sans">
                          A.V.Rm.V Matriculation Higher Secondary School, Ambasamudram
                        </p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1.5 ml-13 sm:ml-0">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#171717] border border-[#D4AF37]/30 text-[#D4AF37]">
                        2021–2023
                      </span>
                      <span className="text-sm font-serif font-bold text-[#F5E6B3]">
                        79.5%
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Secondary (SSLC) - Preserved Exactly */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.16 }}
                  className="group rounded-2xl bg-[#121212] border border-[#D4AF37]/20 hover:border-[#D4AF37]/65 p-5 sm:p-6 transition-all duration-300 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.9)] hover:shadow-[0_20px_44px_-14px_rgba(212,175,55,0.20)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#19140a] border border-[#D4AF37]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-5 h-5 text-[#D4AF37]" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A8A8A8] block">
                          Secondary Schooling
                        </span>
                        <h3 className="text-lg sm:text-xl font-serif font-bold text-[#F5F5F5] leading-snug group-hover:text-[#F5E6B3] transition-colors">
                          SSLC (Secondary School Leaving Certificate)
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A8A8A8] font-sans">
                          A.V.Rm.V Matriculation Higher Secondary School, Ambasamudram
                        </p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1.5 ml-13 sm:ml-0">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#171717] border border-[#D4AF37]/30 text-[#D4AF37]">
                        2020–2021
                      </span>
                      <span className="text-sm font-serif font-bold text-[#F5E6B3]">
                        Completed
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* RIGHT SIDE (Desktop & Tablet) / TOP (Mobile): Warm Golden Academic Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="md:col-span-5 order-1 md:order-2 w-full flex justify-center relative"
            >
              {/* Subtle Golden Ambient Glow Behind Portrait */}
              <div
                className="absolute inset-0 m-auto w-[85%] h-[85%] rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(212, 175, 55, 0.22) 0%, rgba(245, 230, 179, 0.08) 45%, transparent 72%)',
                  filter: 'blur(36px)',
                }}
              />

              <div className="relative w-full max-w-[460px] aspect-[10/10.5] rounded-3xl overflow-hidden bg-[#050505]">
                <img
                  src={akashEducation}
                  alt="Akash K — Academic Portrait"
                  className="w-full h-full object-cover object-top select-none"
                />

                {/* Soft Edge Vignette Blending Naturally Into Jet Black */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(5, 5, 5, 0.22) 0%, transparent 16%, transparent 68%, rgba(5, 5, 5, 0.72) 90%, #050505 100%)',
                  }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(5, 5, 5, 0.5) 0%, transparent 12%, transparent 88%, rgba(5, 5, 5, 0.5) 100%)',
                  }}
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 7. CERTIFICATIONS SECTION */}
      <section id="certifications" className="py-24 transition-colors duration-300 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37] bg-[#D4AF37]/10 border border-[#66501F]/60 px-4 py-1.5 rounded-full inline-block">
              Credentials
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#F5F5F5] mt-4 flex items-center justify-center gap-3">
              <Award className="w-7 h-7 text-[#D4AF37]" />
              <span>Certifications</span>
            </h2>
            <div className="gold-divider mt-4">
              <span className="w-2 h-2 rotate-45 bg-[#D4AF37]" />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glassmorphism-card glow-border p-6 rounded-2xl text-left flex flex-col justify-between space-y-5 shadow-lg border border-[#66501F]/60 relative overflow-hidden w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#66501F] flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[#101010] border border-[#66501F]/70 text-[#F2D58A]">
                    {cert.tag}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-serif font-bold text-[#F5F5F5] text-xl leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#B5B0A5] font-sans">
                    Issued by <span className="text-[#FFD76A]">{cert.issuer}</span>
                  </p>
                </div>

                <div className="pt-3 border-t border-[#66501F]/30 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#8C6E1B] uppercase tracking-wider font-bold">
                    Verified Credential
                  </span>
                  {cert.date && (
                    <span className="text-[#F2D58A] font-semibold">
                      {cert.date}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT SECTION */}
      <section id="contact" className="py-24 bg-[#050505] border-t border-[#66501F]/40 transition-colors duration-300 relative overflow-hidden">
        {/* Subtle Gold Ambient Studio Glow */}
        <div
          className="absolute top-24 left-1/4 w-[480px] h-[480px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, rgba(212, 175, 55, 0.02) 48%, transparent 72%)',
            filter: 'blur(40px)',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37] bg-[#D4AF37]/10 border border-[#66501F]/60 px-4 py-1.5 rounded-full inline-block">
              Get in touch
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#F5F5F5] mt-4 flex items-center justify-center gap-3">
              <Mail className="w-7 h-7 text-[#D4AF37]" />
              <span>Contact Console</span>
            </h2>
            <div className="gold-divider mt-4">
              <span className="w-2 h-2 rotate-45 bg-[#D4AF37]" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 max-w-6xl mx-auto items-start">
            
            {/* LEFT COLUMN: Seated Portrait + Personal Introduction + Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="lg:col-span-5 flex flex-col space-y-6"
            >
              {/* Rounded-Rectangle Portrait Frame with Subtle Golden Rim Lighting & Hover Animation */}
              <div className="relative group rounded-3xl p-[1px] bg-gradient-to-br from-[#D4AF37]/55 via-[#66501F]/40 to-[#D4AF37]/20 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.95),0_0_28px_rgba(212,175,55,0.12)] hover:shadow-[0_28px_70px_-12px_rgba(0,0,0,0.98),0_0_40px_rgba(212,175,55,0.24)] transition-all duration-500">
                <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#080808] aspect-[10/9]">
                  <img
                    src={akashSeated}
                    alt="Akash K — Seated Studio Portrait"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  {/* Subtle Dark Bottom Vignette & Golden Rim Edge */}
                  <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(212, 175, 55, 0.08) 0%, transparent 25%, transparent 68%, rgba(5, 5, 5, 0.72) 100%)',
                    }}
                  />
                  <div
                    className="absolute inset-0 rounded-[calc(1.5rem-1px)] pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      boxShadow: 'inset 0 0 28px rgba(212, 175, 55, 0.16)',
                    }}
                  />
                </div>
              </div>

              {/* Personal Introduction */}
              <div className="space-y-2 text-left pt-1">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#F5F5F5] leading-tight">
                  Let's <span className="text-[#D4AF37]">Connect</span>
                </h3>
                <p className="text-[#B5B0A5] text-xs sm:text-sm leading-relaxed font-sans">
                  Always open to meaningful conversations, innovative ideas, and exciting opportunities.
                </p>
              </div>

              {/* Contact Details & Social Links */}
              <div className="space-y-3">
                <div className="rounded-2xl bg-[#101010]/90 border border-[#66501F]/50 px-4 py-3.5 flex items-center gap-3.5 text-left hover:border-[#D4AF37]/60 transition-colors">
                  <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#66501F]/60 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] font-mono font-bold text-[#8C6E1B] block uppercase tracking-widest">LOCATION</span>
                    <span className="text-xs sm:text-sm font-medium text-[#F5F5F5] block truncate">
                      Ambasamudram, Tamil Nadu, India
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="mailto:akash07k06@gmail.com"
                    className="rounded-2xl bg-[#101010]/90 border border-[#66501F]/50 px-4 py-3.5 flex items-center gap-3 text-left hover:border-[#D4AF37]/70 transition-colors min-w-0"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#66501F]/60 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-[#D4AF37]" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[9px] font-mono font-bold text-[#8C6E1B] block uppercase tracking-widest">EMAIL</span>
                      <span className="text-xs font-medium text-[#F5F5F5] hover:text-[#FFD76A] block truncate">
                        akash07k06@gmail.com
                      </span>
                    </div>
                  </a>

                  <a
                    href="tel:+916379094177"
                    className="rounded-2xl bg-[#101010]/90 border border-[#66501F]/50 px-4 py-3.5 flex items-center gap-3 text-left hover:border-[#D4AF37]/70 transition-colors min-w-0"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/10 border border-[#66501F]/60 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-[#D4AF37]" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[9px] font-mono font-bold text-[#8C6E1B] block uppercase tracking-widest">PHONE</span>
                      <span className="text-xs font-medium text-[#F5F5F5] hover:text-[#FFD76A] block truncate">
                        +91 6379094177
                      </span>
                    </div>
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://linkedin.com/in/akash-k"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl bg-[#101010]/90 border border-[#66501F]/50 px-4 py-3.5 flex items-center gap-3 text-left hover:border-[#D4AF37] hover:bg-[#14120c] transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[9px] font-mono font-bold text-[#8C6E1B] block uppercase tracking-widest">LINKEDIN</span>
                      <span className="text-xs font-semibold text-[#F5F5F5] truncate block">Akash K</span>
                    </div>
                  </a>
                  <a
                    href="https://github.com/akash012345678"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl bg-[#101010]/90 border border-[#66501F]/50 px-4 py-3.5 flex items-center gap-3 text-left hover:border-[#D4AF37] hover:bg-[#14120c] transition-all"
                  >
                    <Github className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[9px] font-mono font-bold text-[#8C6E1B] block uppercase tracking-widest">GITHUB</span>
                      <span className="text-xs font-semibold text-[#F5F5F5] truncate block">Akash</span>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Existing Contact Form with Refined Spacing & Styling */}
            <div className="lg:col-span-7 w-full">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
                className="relative rounded-3xl bg-[#0d0d0d]/95 backdrop-blur-xl p-6 sm:p-8 lg:p-10 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.95)] border border-[#66501F]/65 overflow-hidden"
              >
                {/* Subtle Top Metallic Accent */}
                <div
                  className="absolute inset-x-12 top-0 h-[1px] pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.55), rgba(242, 213, 138, 0.75), rgba(212, 175, 55, 0.55), transparent)',
                  }}
                />

                <div className="text-left border-b border-[#66501F]/35 pb-5 mb-6">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#D4AF37] block">
                    Direct Inquiry
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#F5F5F5] mt-1">
                    Send a Message
                  </h3>
                </div>

                <form onSubmit={handleContactSubmit} className="space-y-5 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-[10px] font-mono font-bold text-[#B5B0A5] uppercase tracking-wider block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-3.5 rounded-xl border text-xs sm:text-sm bg-[#070707] text-[#F5F5F5] placeholder-[#6e6a62] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all ${
                          formErrors.name 
                            ? 'border-red-500' 
                            : 'border-[#66501F]/55 hover:border-[#D4AF37]/50'
                        }`}
                        placeholder="John Doe"
                      />
                      {formErrors.name && <span className="text-[10px] text-red-400 font-bold block">{formErrors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-[10px] font-mono font-bold text-[#B5B0A5] uppercase tracking-wider block">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-3.5 rounded-xl border text-xs sm:text-sm bg-[#070707] text-[#F5F5F5] placeholder-[#6e6a62] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all ${
                          formErrors.email 
                            ? 'border-red-500' 
                            : 'border-[#66501F]/55 hover:border-[#D4AF37]/50'
                        }`}
                        placeholder="john@example.com"
                      />
                      {formErrors.email && <span className="text-[10px] text-red-400 font-bold block">{formErrors.email}</span>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-[10px] font-mono font-bold text-[#B5B0A5] uppercase tracking-wider block">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-xl border text-xs sm:text-sm bg-[#070707] text-[#F5F5F5] placeholder-[#6e6a62] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all ${
                        formErrors.subject 
                          ? 'border-red-500' 
                          : 'border-[#66501F]/55 hover:border-[#D4AF37]/50'
                      }`}
                      placeholder="Project Inquiries / Collaboration"
                    />
                    {formErrors.subject && <span className="text-[10px] text-red-400 font-bold block">{formErrors.subject}</span>}
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-[10px] font-mono font-bold text-[#B5B0A5] uppercase tracking-wider block">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      rows="6"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-xl border text-xs sm:text-sm bg-[#070707] text-[#F5F5F5] placeholder-[#6e6a62] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all resize-none ${
                        formErrors.message 
                          ? 'border-red-500' 
                          : 'border-[#66501F]/55 hover:border-[#D4AF37]/50'
                      }`}
                      placeholder="Share details about your request..."
                    />
                    {formErrors.message && <span className="text-[10px] text-red-400 font-bold block">{formErrors.message}</span>}
                  </div>

                  {/* Status Indicator Alerts */}
                  {sendingStatus && (
                    <div 
                      className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-xs font-semibold ${
                        sendingStatus === 'success'
                          ? 'bg-[#151515] text-[#FFD76A] border-[#D4AF37]'
                          : sendingStatus === 'error'
                          ? 'bg-[#151515] text-red-400 border-red-800'
                          : 'bg-[#151515] text-[#F2D58A] border-[#66501F] animate-pulse'
                      }`}
                    >
                      {sendingStatus === 'success' ? (
                        <CheckCircle className="w-4 h-4 flex-shrink-0 text-[#D4AF37]" />
                      ) : sendingStatus === 'error' ? (
                        <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
                      ) : (
                        <div className="w-4 h-4 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin flex-shrink-0" />
                      )}
                      <span>
                        {sendingStatus === 'sending' ? 'Transmitting details through secure console...' : statusMessage}
                      </span>
                    </div>
                  )}

                  {/* Submit Button in Gold */}
                  <button
                    type="submit"
                    disabled={sendingStatus === 'sending'}
                    className="btn-gold-primary flex items-center justify-center gap-2 w-full py-4 rounded-xl text-xs uppercase tracking-widest active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#050505]" />
                    <span>Transmit Message</span>
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
