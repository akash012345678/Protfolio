import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Code2, Brain, Eye, Scan, Zap, Layers, ArrowUpRight } from 'lucide-react';
import Interactive3DCard from './Interactive3DCard';

const CORE_TECHNOLOGIES = [
  {
    id: 'python',
    index: '01',
    name: 'Python',
    domain: 'Core Language',
    summary: 'Primary language powering AI/ML pipelines, computer vision systems, and asynchronous FastAPI backends.',
    stack: ['FastAPI', 'OpenCV', 'Scikit-learn'],
    icon: Terminal,
  },
  {
    id: 'java',
    index: '02',
    name: 'Java',
    domain: 'Object-Oriented Engineering',
    summary: 'Applied across object-oriented design, data structures, and structured problem solving.',
    stack: ['OOP', 'Core CS', 'Algorithms'],
    icon: Code2,
  },
  {
    id: 'aiml',
    index: '03',
    name: 'AI/ML',
    domain: 'Intelligent Systems',
    summary: 'Semantic search, knowledge graphs, and predictive modeling for research discovery and traffic forecasting.',
    stack: ['Sentence-BERT', 'FAISS', 'Scikit-learn'],
    icon: Brain,
  },
  {
    id: 'cv',
    index: '04',
    name: 'Computer Vision',
    domain: 'Visual Intelligence',
    summary: 'Real-time video stream processing, facial landmark analysis, and live telemetry extraction.',
    stack: ['MediaPipe', 'EAR Analysis', 'Telemetry'],
    icon: Eye,
  },
  {
    id: 'opencv-yolo',
    index: '05',
    name: 'OpenCV & YOLOv8',
    domain: 'Real-Time Detection',
    summary: 'Object detection and continuous visual monitoring built into safety and traffic intelligence platforms.',
    stack: ['YOLOv8', 'OpenCV', 'Real-Time Alerts'],
    icon: Scan,
  },
  {
    id: 'fastapi',
    index: '06',
    name: 'FastAPI',
    domain: 'Backend & REST APIs',
    summary: 'High-performance Python API services integrated with SQLAlchemy, Supabase PostgreSQL, and React.',
    stack: ['REST APIs', 'SQLAlchemy', 'PostgreSQL'],
    icon: Zap,
  },
  {
    id: 'mern',
    index: '07',
    name: 'MERN Stack',
    domain: 'Full-Stack Web',
    summary: 'End-to-end web applications combining responsive React.js dashboards with Node.js, Express.js, MongoDB, and JWT.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    icon: Layers,
  },
];

/**
 * Custom architectural metallic icon medallion with layered geometric framing.
 */
const MetallicIconEmblem = ({ icon: IconComp, active, size = 'md' }) => {
  const dims = size === 'lg' ? 'w-14 h-14' : 'w-10 h-10';
  const iconDims = size === 'lg' ? 'w-6 h-6' : 'w-4 h-4';

  return (
    <div
      className={`relative ${dims} rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
        active
          ? 'bg-gradient-to-br from-[#231c0e] to-[#101010] border border-[#D4AF37]/70 shadow-[0_8px_22px_rgba(212,175,55,0.22)]'
          : 'bg-[#141414] border border-white/[0.08]'
      }`}
    >
      {/* Precision corner tick accents */}
      <span
        className={`absolute top-1 left-1 w-1.5 h-1.5 border-t border-l transition-colors duration-300 ${
          active ? 'border-[#F5E6B7]' : 'border-[#D4AF37]/40'
        }`}
      />
      <span
        className={`absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r transition-colors duration-300 ${
          active ? 'border-[#F5E6B7]' : 'border-[#D4AF37]/40'
        }`}
      />
      <IconComp
        className={`${iconDims} transition-colors duration-300 ${
          active ? 'text-[#F5E6B7]' : 'text-[#D4AF37]'
        }`}
      />
    </div>
  );
};

const TechnologyStackShowcase = () => {
  const [selectedId, setSelectedId] = useState(CORE_TECHNOLOGIES[0].id);
  const activeTech =
    CORE_TECHNOLOGIES.find((item) => item.id === selectedId) || CORE_TECHNOLOGIES[0];

  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-5 text-left">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#D4AF37] block">
            Core Engineering &amp; AI Stack
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#F5F5F5] mt-1.5">
            Selected Capabilities
          </h3>
        </div>
        <span className="text-xs font-mono text-[#A8A8A8]">
          Select or hover a discipline to inspect
        </span>
      </div>

      {/* Asymmetrical 12-Column Interactive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Spotlight Stage (5 Cols) */}
        <div className="lg:col-span-5 flex">
          <Interactive3DCard maxTilt={6} className="p-7 sm:p-8 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTech.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="flex flex-col justify-between h-full space-y-8 text-left relative"
              >
                {/* Muted Watermark Index */}
                <span className="absolute -top-2 right-0 text-6xl sm:text-7xl font-serif font-black text-white/[0.04] select-none pointer-events-none leading-none">
                  {activeTech.index}
                </span>

                <div className="space-y-5">
                  <MetallicIconEmblem icon={activeTech.icon} active size="lg" />

                  <div className="space-y-1.5">
                    <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D4AF37] block">
                      {activeTech.index} — {activeTech.domain}
                    </span>
                    <h4 className="text-2xl sm:text-3xl font-serif font-bold text-[#F5F5F5]">
                      {activeTech.name}
                    </h4>
                  </div>

                  <p className="text-sm text-[#A8A8A8] leading-relaxed font-sans">
                    {activeTech.summary}
                  </p>
                </div>

                {/* Associated Stack Tags */}
                <div className="space-y-3 pt-5 border-t border-white/[0.08]">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A8A8A8] block">
                    Applied Ecosystem
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeTech.stack.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-[11px] font-mono bg-[#050505] border border-white/[0.09] text-[#F5E6B7]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </Interactive3DCard>
        </div>

        {/* Right Interactive Architectural Tiles (7 Cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {CORE_TECHNOLOGIES.map((tech, idx) => {
            const isActive = tech.id === activeTech.id;
            const isLastOdd = idx === CORE_TECHNOLOGIES.length - 1;

            return (
              <motion.button
                key={tech.id}
                type="button"
                onMouseEnter={() => setSelectedId(tech.id)}
                onFocus={() => setSelectedId(tech.id)}
                onClick={() => setSelectedId(tech.id)}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className={`group relative text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 overflow-hidden ${
                  isLastOdd ? 'sm:col-span-2' : ''
                } ${
                  isActive
                    ? 'bg-[#14120d] border-[#D4AF37]/55 shadow-[0_14px_34px_-14px_rgba(212,175,55,0.28)]'
                    : 'bg-[#101010] border-white/[0.07] hover:border-[#D4AF37]/35 hover:bg-[#13120f]'
                }`}
              >
                {/* Left Metallic Accent Strip when active */}
                <span
                  className={`absolute left-0 top-3 bottom-3 w-[2px] rounded-r transition-opacity duration-300 ${
                    isActive
                      ? 'bg-gradient-to-b from-[#F5E6B7] via-[#D4AF37] to-transparent opacity-100'
                      : 'opacity-0'
                  }`}
                />

                <div className="flex items-center gap-3.5 min-w-0">
                  <MetallicIconEmblem icon={tech.icon} active={isActive} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-[#A8A8A8]">
                        {tech.index}
                      </span>
                      <span
                        className={`text-sm sm:text-base font-serif font-bold truncate transition-colors ${
                          isActive
                            ? 'text-[#F5E6B7]'
                            : 'text-[#F5F5F5] group-hover:text-[#F5E6B7]'
                        }`}
                      >
                        {tech.name}
                      </span>
                    </div>
                    <span className="text-xs font-sans text-[#A8A8A8] block truncate mt-0.5">
                      {tech.domain}
                    </span>
                  </div>
                </div>

                <ArrowUpRight
                  className={`w-4 h-4 flex-shrink-0 transition-all duration-300 ${
                    isActive
                      ? 'text-[#F5E6B7] translate-x-0.5 -translate-y-0.5'
                      : 'text-[#A8A8A8]/50 group-hover:text-[#D4AF37]'
                  }`}
                />
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TechnologyStackShowcase;
