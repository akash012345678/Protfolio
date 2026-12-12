import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Interactive3DCard:
 * Editorial 3D surface with restrained metallic accents, perspective mouse tilt,
 * subtle specular spotlight sheen, and smooth spring return on cursor leave.
 */
const Interactive3DCard = ({
  children,
  className = '',
  maxTilt = 8,
  glowColor = 'rgba(212, 175, 55, 0.16)',
  borderGlowColor = 'rgba(212, 175, 55, 0.48)',
  style = {},
}) => {
  const cardRef = useRef(null);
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
    const checkMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionHandler = (e) => setPrefersReducedMotion(e.matches);
    checkMotion.addEventListener('change', motionHandler);

    const checkTouch = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    window.addEventListener('resize', checkTouch);

    return () => {
      checkMotion.removeEventListener('change', motionHandler);
      window.removeEventListener('resize', checkTouch);
    };
  }, []);

  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const targetScale = useMotionValue(1);

  const springConfig = { damping: 26, stiffness: 140, mass: 0.7 };
  const smoothRotateX = useSpring(useTransform(targetY, [-1, 1], [maxTilt, -maxTilt]), springConfig);
  const smoothRotateY = useSpring(useTransform(targetX, [-1, 1], [-maxTilt, maxTilt]), springConfig);
  const smoothScale = useSpring(targetScale, springConfig);

  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (isTouchDevice || prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    targetX.set((x / rect.width - 0.5) * 2);
    targetY.set((y / rect.height - 0.5) * 2);
    targetScale.set(1.015);

    setSpotlightPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });

    if (!isHovered) setIsHovered(true);
  };

  const handleMouseEnter = () => {
    if (isTouchDevice || prefersReducedMotion) return;
    setIsHovered(true);
    targetScale.set(1.015);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    targetX.set(0);
    targetY.set(0);
    targetScale.set(1);
    setSpotlightPos({ x: 50, y: 50 });
  };

  return (
    <div className="relative w-full h-full" style={{ perspective: 1200 }}>
      <motion.div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative overflow-hidden rounded-2xl bg-[#101010]/95 backdrop-blur-xl border transition-colors duration-300 ${className}`}
        style={{
          transformStyle: 'preserve-3d',
          rotateX: isTouchDevice || prefersReducedMotion ? 0 : smoothRotateX,
          rotateY: isTouchDevice || prefersReducedMotion ? 0 : smoothRotateY,
          scale: isTouchDevice || prefersReducedMotion ? 1 : smoothScale,
          borderColor: isHovered ? borderGlowColor : 'rgba(255, 255, 255, 0.08)',
          boxShadow: isHovered
            ? `0 24px 52px -14px rgba(0, 0, 0, 0.92), 0 0 28px ${glowColor}`
            : '0 18px 40px -16px rgba(0, 0, 0, 0.85)',
          ...style,
        }}
      >
        {/* Subtle Top Metallic Hairline */}
        <div
          className="absolute inset-x-0 top-0 h-[1px] pointer-events-none transition-opacity duration-300"
          style={{
            opacity: isHovered ? 0.9 : 0.35,
            background: 'linear-gradient(90deg, transparent, rgba(245, 230, 183, 0.75), rgba(212, 175, 55, 0.85), transparent)',
          }}
        />

        {/* Cursor-Tracked Champagne Specular Reflection */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
          style={{
            opacity: isHovered ? 0.32 : 0.04,
            background: `radial-gradient(360px circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(245, 230, 183, 0.18), rgba(212, 175, 55, 0.06) 48%, transparent 72%)`,
          }}
        />

        {/* Content with subtle Z elevation */}
        <div className="relative z-20 h-full" style={{ transform: 'translateZ(20px)' }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export default Interactive3DCard;
