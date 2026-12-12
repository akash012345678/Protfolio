import { useEffect, useRef } from 'react';

const ParticlesBg = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId;
    let particles = [];
    const particleCount = window.innerWidth < 768 ? 18 : 34;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class GoldParticle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.6;
        this.speedX = (Math.random() - 0.5) * 0.22;
        this.speedY = (Math.random() - 0.5) * 0.22;
        // Luxury golden palette
        const palette = [
          'rgba(212, 175, 55, 0.55)', // Metallic gold
          'rgba(242, 213, 138, 0.45)', // Champagne gold
          'rgba(255, 215, 106, 0.35)', // Warm golden yellow
          'rgba(140, 110, 27, 0.30)',  // Deep bronze gold
        ];
        this.color = palette[Math.floor(Math.random() * palette.length)];
        this.alpha = Math.random() * 0.5 + 0.25;
        this.pulseSpeed = Math.random() * 0.015 + 0.005;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        this.alpha += this.pulseSpeed;
        if (this.alpha > 0.85 || this.alpha < 0.2) {
          this.pulseSpeed = -this.pulseSpeed;
        }

        if (this.x > canvas.width) this.x = 0;
        else if (this.x < 0) this.x = canvas.width;

        if (this.y > canvas.height) this.y = 0;
        else if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new GoldParticle());
      }
    };

    init();

    // Curved golden waves in the background
    let waveOffset = 0;

    const drawGoldenWaves = () => {
      waveOffset += 0.004;
      const h = canvas.height;
      const w = canvas.width;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, h * 0.75);

      for (let x = 0; x <= w; x += 30) {
        const y = h * 0.82 + Math.sin(x * 0.002 + waveOffset) * 25 + Math.cos(x * 0.001 - waveOffset * 0.5) * 15;
        ctx.lineTo(x, y);
      }

      ctx.strokeStyle = 'rgba(212, 175, 55, 0.04)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Second harmonic wave
      ctx.beginPath();
      ctx.moveTo(0, h * 0.88);
      for (let x = 0; x <= w; x += 30) {
        const y = h * 0.88 + Math.sin(x * 0.003 - waveOffset * 0.8) * 20;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(242, 213, 138, 0.03)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    };

    const connectParticles = () => {
      const maxDistance = 130;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.12;
            ctx.strokeStyle = `rgba(212, 175, 55, ${opacity})`;
            ctx.lineWidth = 0.65;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw ambient wave lines
      drawGoldenWaves();

      // Update and draw particles
      particles.forEach((particle) => {
        if (!prefersReducedMotion) {
          particle.update();
        }
        particle.draw();
      });

      connectParticles();
      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none transition-opacity duration-500 opacity-80"
    />
  );
};

export default ParticlesBg;
