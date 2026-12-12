import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { 
  User, Sparkles, GraduationCap, 
  Award, Cpu, Layers, Compass, Zap, Eye, Scan, Code2
} from 'lucide-react';

/**
 * 3D Background Canvas:
 * Renders rotating golden orbital energy rings, 3D floating stardust,
 * curved golden light trails, and abstract 3D wireframe geometric structures.
 */
const Holographic3DCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * (window.devicePixelRatio || 1);
      canvas.height = rect.height * (window.devicePixelRatio || 1);
      ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
    };

    resize();
    window.addEventListener('resize', resize);

    // 3D Stardust Particles
    const numParticles = 65;
    const particles = [];
    const fov = 340;

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 650,
        y: (Math.random() - 0.5) * 780,
        z: Math.random() * 550 + 40,
        size: Math.random() * 2.2 + 0.8,
        color: Math.random() > 0.4 ? '#D4AF37' : '#FFD76A',
        speedZ: Math.random() * 0.45 + 0.2,
      });
    }

    // 3D Geometric Floating Wireframe Structures
    const geoNodes = [
      { x: -180, y: -170, z: 260, size: 26, rotX: 0.012, rotY: 0.015, angleX: 0, angleY: 0 },
      { x: 190, y: 140, z: 280, size: 30, rotX: -0.01, rotY: 0.018, angleX: 0, angleY: 0 },
      { x: 180, y: -190, z: 320, size: 22, rotX: 0.015, rotY: -0.012, angleX: 0, angleY: 0 },
    ];

    let angle = 0;

    const render = () => {
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);
      const cx = width / 2;
      const cy = height / 2 - 20;

      ctx.clearRect(0, 0, width, height);
      angle += 0.007;

      ctx.save();
      ctx.translate(cx, cy);

      // 1. Rotating 3D Golden Energy Rings around subject
      const rings = [
        { radius: 230, tilt: 0.65, rotSpeed: 1, color: 'rgba(212, 175, 55, 0.28)', dash: [6, 8] },
        { radius: 290, tilt: -0.52, rotSpeed: -0.7, color: 'rgba(242, 213, 138, 0.20)', dash: [] },
        { radius: 180, tilt: 0.78, rotSpeed: 1.4, color: 'rgba(255, 215, 106, 0.30)', dash: [4, 6] },
      ];

      rings.forEach((r) => {
        ctx.beginPath();
        const currentRot = angle * r.rotSpeed;
        for (let theta = 0; theta <= Math.PI * 2; theta += 0.06) {
          const rx = r.radius * Math.cos(theta);
          const rz = r.radius * Math.sin(theta);
          const ry = rz * r.tilt;

          // 3D rotation math
          const px = rx * Math.cos(currentRot) - rz * Math.sin(currentRot);
          const py = ry;
          const pz = rx * Math.sin(currentRot) + rz * Math.cos(currentRot) + 380;

          const scale = fov / pz;
          const sx = px * scale;
          const sy = py * scale;

          if (theta === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 1.3;
        if (r.dash.length) ctx.setLineDash(r.dash);
        else ctx.setLineDash([]);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // 2. Abstract 3D Geometric Floating Wireframe Structures (Octahedrons)
      geoNodes.forEach((geo) => {
        geo.angleX += geo.rotX;
        geo.angleY += geo.rotY;

        const vertices = [
          { x: 0, y: -geo.size, z: 0 },
          { x: geo.size, y: 0, z: 0 },
          { x: 0, y: 0, z: geo.size },
          { x: -geo.size, y: 0, z: 0 },
          { x: 0, y: 0, z: -geo.size },
          { x: 0, y: geo.size, z: 0 },
        ];

        // Rotate vertices
        const projected = vertices.map((v) => {
          let x1 = v.x * Math.cos(geo.angleY) + v.z * Math.sin(geo.angleY);
          let z1 = -v.x * Math.sin(geo.angleY) + v.z * Math.cos(geo.angleY);
          let y2 = v.y * Math.cos(geo.angleX) - z1 * Math.sin(geo.angleX);
          let z2 = v.y * Math.sin(geo.angleX) + z1 * Math.cos(geo.angleX);

          const finalX = geo.x + x1;
          const finalY = geo.y + y2;
          const finalZ = geo.z + z2 + 380;

          const scale = fov / finalZ;
          return { sx: finalX * scale, sy: finalY * scale };
        });

        // Draw edges of octahedron
        const edges = [
          [0, 1], [0, 2], [0, 3], [0, 4],
          [5, 1], [5, 2], [5, 3], [5, 4],
          [1, 2], [2, 3], [3, 4], [4, 1]
        ];

        ctx.strokeStyle = 'rgba(212, 175, 55, 0.20)';
        ctx.lineWidth = 0.9;
        edges.forEach(([i, j]) => {
          ctx.beginPath();
          ctx.moveTo(projected[i].sx, projected[i].sy);
          ctx.lineTo(projected[j].sx, projected[j].sy);
          ctx.stroke();
        });
      });

      // 3. Curved Golden Light Trails
      ctx.beginPath();
      const trailAngle = angle * 0.7;
      const trailRadius = 260;
      for (let t = 0; t < 1.2; t += 0.05) {
        const theta = trailAngle - t;
        const tx = trailRadius * Math.cos(theta);
        const tz = trailRadius * Math.sin(theta);
        const ty = Math.sin(theta * 2) * 60;
        const pz = tz + 400;
        const scale = fov / pz;
        const sx = tx * scale;
        const sy = ty * scale;
        if (t === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = 'rgba(255, 215, 106, 0.22)';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.restore();

      // 4. Render 3D Gold Dust Particles
      particles.forEach((p) => {
        p.z -= p.speedZ;
        if (p.z <= 10) {
          p.z = 580;
          p.x = (Math.random() - 0.5) * 650;
          p.y = (Math.random() - 0.5) * 780;
        }

        const scale = fov / p.z;
        const px = cx + p.x * scale;
        const py = cy + p.y * scale;
        const pSize = Math.max(0.6, p.size * scale);
        const alpha = Math.min(0.75, (1 - p.z / 580) * 0.85);

        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(px, py, pSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none -z-10"
      style={{ opacity: 0.95 }}
    />
  );
};

/**
 * Large Golden Circular Rings BEHIND Akash:
 * Concentric glowing golden orbital rings framing the subject from behind.
 */
const BehindBackdropRings = () => {
  return (
    <div 
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center -z-20"
      style={{ transform: 'translateZ(-50px)' }}
    >
      {/* Outer Ring: Slow rotating dashed technical ring */}
      <div 
        className="w-[380px] sm:w-[460px] md:w-[500px] lg:w-[540px] xl:w-[580px] h-[380px] sm:h-[460px] md:h-[500px] lg:h-[540px] xl:h-[580px] rounded-full border border-dashed border-[#D4AF37]/35 animate-spin pointer-events-none"
        style={{ animationDuration: '45s' }}
      />

      {/* Middle Ring: Glowing metallic gold ring with soft shadow */}
      <div 
        className="absolute w-[300px] sm:w-[370px] md:w-[400px] lg:w-[440px] xl:w-[470px] h-[300px] sm:h-[370px] md:h-[400px] lg:h-[440px] xl:h-[470px] rounded-full border-2 border-[#D4AF37]/60 pointer-events-none"
        style={{
          boxShadow: '0 0 45px rgba(212, 175, 55, 0.35), inset 0 0 35px rgba(212, 175, 55, 0.2)'
        }}
      />

      {/* Inner Accent Ring: Champagne gold line */}
      <div className="absolute w-[220px] sm:w-[270px] md:w-[300px] lg:w-[330px] xl:w-[360px] h-[220px] sm:h-[270px] md:h-[300px] lg:h-[330px] xl:h-[360px] rounded-full border border-[#FFD76A]/40 pointer-events-none" />

      {/* Center Golden Radiant Spotlight Aura directly behind the silhouette */}
      <div className="absolute w-72 sm:w-96 lg:w-[440px] h-72 sm:h-96 lg:h-[440px] rounded-full bg-gradient-to-tr from-[#D4AF37]/25 via-[#F2D58A]/12 to-transparent blur-3xl pointer-events-none" />
    </div>
  );
};

/**
 * Futuristic 3D Circular Platform (Pedestal Dais):
 * Positioned beneath Akash's white sneakers with multi-layered glowing laser rings,
 * upward projector light beams, and a dark reflective ground plane.
 */
const FuturisticPedestal = () => {
  return (
    <div 
      className="absolute -bottom-6 sm:-bottom-8 left-1/2 -translate-x-1/2 w-[340px] sm:w-[420px] lg:w-[480px] h-[150px] pointer-events-none flex items-center justify-center -z-10"
      style={{
        perspective: 900,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Upward Volumetric Holographic Spotlight Column */}
      <div 
        className="absolute bottom-6 w-60 sm:w-76 lg:w-88 h-[440px] bg-gradient-to-t from-[#D4AF37]/35 via-[#D4AF37]/08 to-transparent blur-2xl pointer-events-none"
        style={{
          clipPath: 'polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)',
        }}
      />

      {/* 3D Tilted Elliptical Pedestal Platform */}
      <div 
        className="relative w-68 sm:w-[360px] lg:w-[420px] h-68 sm:h-[360px] lg:h-[420px] rounded-full flex items-center justify-center"
        style={{
          transform: 'rotateX(76deg) translateZ(-15px)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Outer Ring: Rotating Dashed Tech Laser Ring */}
        <div 
          className="absolute inset-0 rounded-full border-2 border-dashed border-[#D4AF37]/60 animate-spin"
          style={{ animationDuration: '28s' }}
        />

        {/* Ring 2: Metallic Gold Glowing Perimeter Ring */}
        <div 
          className="absolute inset-3 rounded-full border-2 border-[#D4AF37]"
          style={{
            boxShadow: '0 0 45px rgba(212, 175, 55, 0.75), inset 0 0 30px rgba(212, 175, 55, 0.5)',
          }}
        />

        {/* Ring 3: Concentric Champagne Line */}
        <div className="absolute inset-8 rounded-full border border-[#F2D58A]/55" />

        {/* Ring 4: Inner Glowing Core Dais */}
        <div 
          className="absolute inset-14 rounded-full bg-gradient-to-b from-[#D4AF37]/50 via-[#66501F]/35 to-[#080808]/95 backdrop-blur-md border border-[#FFD76A]"
          style={{
            boxShadow: '0 0 55px rgba(212, 175, 55, 0.7), inset 0 0 40px rgba(255, 215, 106, 0.5)',
          }}
        >
          {/* Central Grid Crosshairs */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
            <div className="h-full w-[1.5px] bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent absolute" />
          </div>
          {/* Center glowing emitter core */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FFD76A] shadow-[0_0_28px_#D4AF37] animate-pulse" />
        </div>

        {/* Cardinal Axis Markers */}
        <div className="absolute top-0 w-2.5 h-2.5 rounded-full bg-[#FFD76A] shadow-[0_0_14px_#D4AF37]" />
        <div className="absolute bottom-0 w-2.5 h-2.5 rounded-full bg-[#FFD76A] shadow-[0_0_14px_#D4AF37]" />
        <div className="absolute left-0 w-2.5 h-2.5 rounded-full bg-[#FFD76A] shadow-[0_0_14px_#D4AF37]" />
        <div className="absolute right-0 w-2.5 h-2.5 rounded-full bg-[#FFD76A] shadow-[0_0_14px_#D4AF37]" />
      </div>

      {/* Dark Floor Contact Shadow beneath white sneakers */}
      <div className="absolute bottom-1 w-60 sm:w-[320px] h-10 bg-black/95 rounded-full blur-md" />
    </div>
  );
};

/**
 * Floating 3D Identity Card with Independent Oscillation
 */
const FloatingInfoCard = ({ 
  icon: Icon, 
  title, 
  value, 
  subtitle, 
  positionStyles, 
  translateZ = 85,
  floatY = [-5, 6, -5],
  duration = 5.2,
  delay = 0,
}) => {
  return (
    <motion.div
      className={`absolute ${positionStyles} px-4 py-2.5 rounded-2xl bg-[#0c0c0c]/95 backdrop-blur-2xl border border-[#D4AF37]/80 shadow-[0_20px_45px_rgba(0,0,0,0.95)] flex items-center gap-3 z-40 pointer-events-auto group cursor-default select-none whitespace-nowrap`}
      style={{ 
        transform: `translateZ(${translateZ}px)`,
        boxShadow: '0 20px 45px -10px rgba(0, 0, 0, 0.95), 0 0 25px rgba(212, 175, 55, 0.35)'
      }}
      animate={{ y: floatY }}
      transition={{
        repeat: Infinity,
        duration: duration,
        ease: 'easeInOut',
        delay: delay,
      }}
      whileHover={{ 
        scale: 1.08, 
        borderColor: '#FFD76A',
        boxShadow: '0 25px 55px -10px rgba(0, 0, 0, 0.95), 0 0 35px rgba(212, 175, 55, 0.55)'
      }}
    >
      {/* Icon with glowing container */}
      <div className="w-8 h-8 rounded-xl bg-[#1a150c] border border-[#66501F] flex items-center justify-center flex-shrink-0 group-hover:border-[#D4AF37] transition-colors">
        <Icon className="w-4 h-4 text-[#FFD76A] group-hover:scale-110 transition-transform" />
      </div>

      {/* Content */}
      <div className="text-left">
        <span className="text-[9px] text-[#D4AF37] uppercase font-mono font-bold tracking-[0.2em] block">
          {title}
        </span>
        <span className="text-xs font-serif font-bold text-[#FFFFFF] block leading-tight">
          {value}
        </span>
        {subtitle && (
          <span className="text-[9px] text-[#B5B0A5] font-sans font-medium block mt-0.5">
            {subtitle}
          </span>
        )}
      </div>

      {/* Subtle indicator dot */}
      <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] opacity-60 group-hover:opacity-100 group-hover:shadow-[0_0_8px_#D4AF37] transition-all ml-1" />
    </motion.div>
  );
};

/**
 * Floating Technology Badge Pill:
 * Small sleek golden badges floating around Akash's silhouette:
 * Python & AI, FastAPI, OpenCV, YOLOv8, MERN Stack.
 */
const FloatingTechBadge = ({ label, icon: Icon, positionStyles, translateZ = 75, delay = 0 }) => {
  return (
    <motion.div
      className={`absolute ${positionStyles} px-3.5 py-1.5 rounded-full bg-[#0d0d0d]/95 backdrop-blur-xl border border-[#D4AF37]/70 text-[10px] font-mono font-bold text-[#FFD76A] shadow-[0_10px_25px_rgba(0,0,0,0.9),0_0_15px_rgba(212,175,55,0.25)] flex items-center gap-2 z-30 pointer-events-none select-none hover:border-[#FFD76A] transition-colors`}
      style={{ transform: `translateZ(${translateZ}px)` }}
      animate={{ y: [-4, 5, -4] }}
      transition={{
        repeat: Infinity,
        duration: 4.6,
        ease: 'easeInOut',
        delay: delay,
      }}
    >
      {Icon ? (
        <Icon className="w-3.5 h-3.5 text-[#D4AF37]" />
      ) : (
        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
      )}
      <span className="tracking-wide">{label}</span>
    </motion.div>
  );
};

/**
 * Premium Interactive 3D Profile Photo Showcase:
 * - Initially remains in its natural position with gentle floating idle animation.
 * - When user moves cursor over portrait:
 *   - Dynamically calculates cursor position relative to the image.
 *   - Applies smooth CSS 3D transforms (rotateX, rotateY) tilting in opposite direction.
 *   - Subtle scale enhancement (1.035) and soft golden glow.
 * - When cursor leaves:
 *   - Smoothly glides back to rotateX(0deg), rotateY(0deg), scale(1) with spring damping.
 * - For touch devices:
 *   - Bypasses mouse-dependent tilt, preserving smooth idle floating.
 * - Layered 3D backdrop rings, futuristic dais, floating tech badges, and identity cards.
 */
const Portrait3DShowcase = ({ portraitSrc }) => {
  const containerRef = useRef(null);
  const portraitTargetRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Check reduced motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Check touch devices
  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();
    window.addEventListener('resize', checkTouch);
    return () => window.removeEventListener('resize', checkTouch);
  }, []);

  // Interactive 3D tilt values with smooth spring physics
  const targetTiltX = useMotionValue(0);
  const targetTiltY = useMotionValue(0);
  const targetScale = useMotionValue(1);

  const springConfig = { damping: 24, stiffness: 130, mass: 0.75 };
  const smoothTiltX = useSpring(targetTiltX, springConfig);
  const smoothTiltY = useSpring(targetTiltY, springConfig);
  const smoothScale = useSpring(targetScale, springConfig);

  // When mouse moves over the portrait:
  // Dynamically calculate cursor position relative to the image and tilt in the OPPOSITE direction
  const handlePortraitMouseMove = (e) => {
    if (isTouchDevice || prefersReducedMotion || !portraitTargetRef.current) return;
    const rect = portraitTargetRef.current.getBoundingClientRect();
    
    // Position relative to portrait center (-1 to +1)
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = ((x / rect.width) - 0.5) * 2;
    const normY = ((y / rect.height) - 0.5) * 2;

    // Opposite tilt:
    // Cursor to the right (normX > 0) -> rotateY tilted opposite (-normX * maxTilt)
    // Cursor to the bottom (normY > 0) -> rotateX tilted opposite (normY * maxTilt)
    const maxTilt = 12; // Natural and subtle
    targetTiltX.set(normY * maxTilt);
    targetTiltY.set(-normX * maxTilt);
    targetScale.set(1.035);
    if (!isHovered) setIsHovered(true);
  };

  // When cursor leaves the portrait:
  // Smoothly animate back to rotateX(0deg), rotateY(0deg), scale(1)
  const handlePortraitMouseLeave = () => {
    setIsHovered(false);
    targetTiltX.set(0);
    targetTiltY.set(0);
    targetScale.set(1);
  };

  const handlePortraitMouseEnter = () => {
    if (isTouchDevice || prefersReducedMotion) return;
    setIsHovered(true);
    targetScale.set(1.035);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[580px] sm:h-[630px] lg:h-[660px] xl:h-[700px] flex items-center justify-center select-none"
      style={{ perspective: 1500 }}
    >
      {/* 3D Depth Canvas (Orbiting Energy Rings, Geometry & Particles) */}
      <Holographic3DCanvas />

      {/* Main 3D Floating Rig */}
      <motion.div
        className="relative w-auto h-full flex items-center justify-center"
        style={{
          transformStyle: 'preserve-3d',
        }}
        animate={prefersReducedMotion ? {} : { y: [-6, 7, -6] }}
        transition={{
          repeat: Infinity,
          duration: 6.5,
          ease: 'easeInOut',
        }}
      >
        {/* ============================================================== */}
        {/* LAYER 1: Large Golden Circular Rings BEHIND Akash              */}
        {/* ============================================================== */}
        <BehindBackdropRings />

        {/* ============================================================== */}
        {/* LAYER 2: Futuristic 3D Circular Platform Dais beneath feet      */}
        {/* ============================================================== */}
        <FuturisticPedestal />

        {/* ============================================================== */}
        {/* LAYER 3: INTERACTIVE 3D FULL-BODY PORTRAIT                     */}
        {/* ============================================================== */}
        <div 
          ref={portraitTargetRef}
          onMouseEnter={handlePortraitMouseEnter}
          onMouseMove={handlePortraitMouseMove}
          onMouseLeave={handlePortraitMouseLeave}
          className="relative h-full flex items-end justify-center select-none pb-4 sm:pb-6 cursor-pointer"
          style={{ 
            transform: 'translateZ(30px)',
            transformStyle: 'preserve-3d',
          }}
        >
          {portraitSrc ? (
            <motion.div 
              className="relative h-full flex items-end justify-center group/cutout"
              style={{
                transformStyle: 'preserve-3d',
                rotateX: prefersReducedMotion ? 0 : smoothTiltX,
                rotateY: prefersReducedMotion ? 0 : smoothTiltY,
                scale: prefersReducedMotion ? 1 : smoothScale,
              }}
            >
              {/* Subtle Golden Silhouette Aura / Rim Glow */}
              <div 
                className="absolute inset-x-0 bottom-4 top-10 bg-gradient-to-t from-[#D4AF37]/35 via-[#F2D58A]/15 to-transparent blur-2xl pointer-events-none -z-10 transition-opacity duration-500"
                style={{ 
                  transform: 'scale(1.08)',
                  opacity: isHovered ? 0.9 : 0.55
                }}
              />

              {/* 
                THE FULL-BODY TRANSPARENT CUTOUT:
                Interactive mouse-following 3D tilt with soft golden glow on hover
              */}
              <img
                src={portraitSrc}
                alt="Akash K - Full-Stack Developer & AI/ML Engineer"
                className="w-auto h-[480px] sm:h-[530px] lg:h-[570px] xl:h-[610px] max-h-[82vh] object-contain object-bottom pointer-events-none select-none transition-all duration-300 ease-out"
                style={{
                  filter: isHovered
                    ? 'drop-shadow(0 25px 45px rgba(0, 0, 0, 0.98)) drop-shadow(0 0 38px rgba(212, 175, 55, 0.65)) drop-shadow(0 0 15px rgba(255, 215, 106, 0.45))'
                    : 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.95)) drop-shadow(0 0 25px rgba(212, 175, 55, 0.35))',
                }}
              />
            </motion.div>
          ) : (
            <div className="w-64 h-[500px] flex items-center justify-center">
              <User className="w-20 h-20 text-[#D4AF37]/50" />
            </div>
          )}
        </div>

        {/* ============================================================== */}
        {/* LAYER 4: FLOATING TECHNOLOGY BADGES AROUND SILHOUETTE          */}
        {/* Python & AI, FastAPI, OpenCV, YOLOv8, MERN Stack               */}
        {/* ============================================================== */}
        <FloatingTechBadge 
          label="Python & AI" 
          icon={Cpu} 
          positionStyles="top-32 -left-10 sm:-left-16 lg:-left-22" 
          translateZ={75} 
          delay={0.2} 
        />
        <FloatingTechBadge 
          label="FastAPI" 
          icon={Zap} 
          positionStyles="top-36 -right-10 sm:-right-16 lg:-right-22" 
          translateZ={75} 
          delay={0.6} 
        />
        <FloatingTechBadge 
          label="OpenCV" 
          icon={Eye} 
          positionStyles="top-64 -left-12 sm:-left-20 lg:-left-26" 
          translateZ={80} 
          delay={1.0} 
        />
        <FloatingTechBadge 
          label="YOLOv8" 
          icon={Scan} 
          positionStyles="bottom-52 -right-12 sm:-right-20 lg:-right-26" 
          translateZ={80} 
          delay={1.4} 
        />
        <FloatingTechBadge 
          label="MERN Stack" 
          icon={Layers} 
          positionStyles="bottom-32 -left-10 sm:-left-16 lg:-left-22" 
          translateZ={85} 
          delay={1.8} 
        />

        {/* ============================================================== */}
        {/* LAYER 5: 4 FLOATING IDENTITY CARDS                             */}
        {/* ============================================================== */}

        {/* Card 1 – ACADEMICS: B.E. Computer Science (Top-Left) */}
        <FloatingInfoCard
          icon={GraduationCap}
          title="ACADEMICS"
          value="B.E. Computer Science"
          subtitle="National Eng. College"
          positionStyles="top-4 -left-8 sm:-left-24 lg:-left-32 xl:-left-36"
          translateZ={90}
          floatY={[-4, 7, -4]}
          duration={5.4}
          delay={0.2}
        />

        {/* Card 2 – SPECIALTY: AI/ML & Full-Stack (Top-Right) */}
        <FloatingInfoCard
          icon={Layers}
          title="SPECIALTY"
          value="AI/ML & Full-Stack"
          subtitle="CV, FastAPI & MERN"
          positionStyles="top-4 -right-8 sm:-right-24 lg:-right-32 xl:-right-36"
          translateZ={95}
          floatY={[6, -5, 6]}
          duration={5.8}
          delay={0.6}
        />

        {/* Card 3 – IDENTITY: Akash K (Bottom-Left) */}
        <FloatingInfoCard
          icon={User}
          title="IDENTITY"
          value="Akash K"
          subtitle="Final-Year CSE Student"
          positionStyles="bottom-14 -left-8 sm:-left-24 lg:-left-32 xl:-left-36"
          translateZ={92}
          floatY={[-6, 5, -6]}
          duration={4.8}
          delay={1.0}
        />

        {/* Card 4 – CGPA: 7.63 (Bottom-Right) */}
        <FloatingInfoCard
          icon={Award}
          title="CGPA"
          value="7.63"
          subtitle="B.E. CSE (2023–2027)"
          positionStyles="bottom-14 -right-8 sm:-right-24 lg:-right-32 xl:-right-36"
          translateZ={96}
          floatY={[5, -6, 5]}
          duration={6.2}
          delay={1.4}
        />

      </motion.div>
    </div>
  );
};

export default Portrait3DShowcase;
