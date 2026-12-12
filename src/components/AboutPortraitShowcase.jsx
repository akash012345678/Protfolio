import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import akashSuit from '../assets/akash_suit.png';

/**
 * AboutPortraitShowcase:
 * Studio-lit 3D interactive portrait centerpiece featuring Akash in his black business suit,
 * with subtle golden rim lighting, seamless black fade blending, gentle idle floating,
 * and mouse-responsive 3D tilt that smoothly returns on cursor leave.
 */
const AboutPortraitShowcase = () => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(() =>
    typeof window !== 'undefined'
      ? 'ontouchstart' in window || navigator.maxTouchPoints > 0
      : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionHandler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', motionHandler);

    const resizeHandler = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    window.addEventListener('resize', resizeHandler);

    return () => {
      mediaQuery.removeEventListener('change', motionHandler);
      window.removeEventListener('resize', resizeHandler);
    };
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 105, mass: 0.85 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-1, 1], [7, -7]);
  const rotateY = useTransform(smoothX, [-1, 1], [-9, 9]);
  const rimShiftX = useTransform(smoothX, [-1, 1], [14, -14]);
  const rimShiftY = useTransform(smoothY, [-1, 1], [10, -10]);

  const disableMouseEffects = isTouchDevice || prefersReducedMotion;

  const handleMouseMove = (e) => {
    if (disableMouseEffects || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(nx);
    mouseY.set(ny);
    if (!isHovered) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[460px] mx-auto rounded-3xl bg-[#070707] border border-white/[0.08] overflow-hidden select-none shadow-[0_32px_80px_-20px_rgba(0,0,0,0.95)]"
      style={{ perspective: 1100 }}
    >
      {/* Subtle Top Champagne Hairline */}
      <div
        className="absolute inset-x-12 top-0 h-[1px] pointer-events-none z-30"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.48), rgba(245, 230, 183, 0.78), rgba(212, 175, 55, 0.48), transparent)',
        }}
      />

      {/* Soft Studio Overhead Key Light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 14%, rgba(245, 230, 183, 0.14) 0%, rgba(212, 175, 55, 0.05) 45%, transparent 76%)',
        }}
      />

      {/* Portrait Stage */}
      <div className="relative w-full h-[430px] sm:h-[500px] lg:h-[540px] flex items-end justify-center pt-6 overflow-hidden">
        {/* Golden Rim Backlight Separating Black Suit From Deep Black Backdrop */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[46%] rounded-full pointer-events-none transition-opacity duration-500"
          style={{
            x: disableMouseEffects ? 0 : rimShiftX,
            y: disableMouseEffects ? 0 : rimShiftY,
            width: '78%',
            height: '78%',
            opacity: isHovered ? 1 : 0.85,
            background:
              'radial-gradient(ellipse at center, rgba(245, 230, 183, 0.24) 0%, rgba(212, 175, 55, 0.14) 38%, rgba(212, 175, 55, 0.04) 60%, transparent 76%)',
            filter: 'blur(26px)',
          }}
        />

        {/* Secondary Subtle Shoulder Rim Highlight */}
        <div
          className="absolute left-1/2 top-[34%] -translate-x-1/2 w-56 sm:w-64 h-64 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(245, 230, 183, 0.16) 0%, transparent 70%)',
            filter: 'blur(18px)',
          }}
        />

        {/* Realistic Ground Contact Shadow */}
        <div
          className="absolute bottom-0 inset-x-0 h-28 pointer-events-none z-20"
          style={{
            background:
              'linear-gradient(to top, #050505 18%, rgba(5, 5, 5, 0.72) 55%, transparent 100%)',
          }}
        />

        {/* 3D Tilt + Gentle Float Portrait */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-10 h-full w-full flex items-end justify-center pointer-events-none"
        >
          <motion.div
            className="h-full flex items-end justify-center"
            style={{
              transformStyle: 'preserve-3d',
              rotateX: disableMouseEffects ? 0 : rotateX,
              rotateY: disableMouseEffects ? 0 : rotateY,
            }}
          >
            <motion.div
              animate={prefersReducedMotion ? {} : { y: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="h-full flex items-end justify-center"
            >
              <img
                src={akashSuit}
                alt="Akash K — Full-Stack Developer and AI/ML Engineer"
                className="h-[400px] sm:h-[470px] lg:h-[510px] w-auto object-contain object-bottom select-none"
                style={{
                  filter: isHovered
                    ? 'drop-shadow(0 24px 36px rgba(0, 0, 0, 0.96)) drop-shadow(0 0 24px rgba(245, 230, 183, 0.28))'
                    : 'drop-shadow(0 20px 30px rgba(0, 0, 0, 0.94)) drop-shadow(0 0 18px rgba(212, 175, 55, 0.20))',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 82%, rgba(0,0,0,0.78) 92%, transparent 100%)',
                  maskImage:
                    'linear-gradient(to bottom, black 82%, rgba(0,0,0,0.78) 92%, transparent 100%)',
                  transition: 'filter 0.35s ease',
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPortraitShowcase;
