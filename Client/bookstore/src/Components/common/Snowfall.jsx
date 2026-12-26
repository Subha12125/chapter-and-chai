import React, { useEffect, useRef } from 'react';

export const Snowfall = ({ count }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    const flakeCount =
      count || Math.min(110, Math.max(55, Math.floor((width * height) / 14000)));

    const createFlake = (initial = false) => {
      const depth = Math.random(); // 0 = far/small, 1 = close/larger
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -12,
        r: 1.4 + depth * 3.4,
        speedY: 0.45 + depth * 1.15,
        drift: 0.25 + depth * 0.65,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.008 + Math.random() * 0.015,
        opacity: 0.45 + depth * 0.45,
        isCrystal: depth > 0.78 && Math.random() > 0.55,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.012,
      };
    };

    const flakes = Array.from({ length: flakeCount }, () => createFlake(true));

    const drawCrystal = (f) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      const arm = f.r * 1.45;
      ctx.strokeStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.lineWidth = 1.05;
      ctx.lineCap = 'round';
      ctx.shadowColor = 'rgba(130, 112, 96, 0.35)';
      ctx.shadowBlur = 3;

      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-arm, 0);
        ctx.lineTo(arm, 0);
        ctx.stroke();
        ctx.rotate(Math.PI / 3);
      }
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += f.phaseSpeed;
        f.y += f.speedY;
        f.x += Math.sin(f.phase) * f.drift + 0.12; // subtle gentle breeze
        f.angle += f.spin;

        if (f.y > height + 16) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x > width + 16) f.x = -16;
        if (f.x < -16) f.x = width + 16;

        if (f.isCrystal) {
          drawCrystal(f);
        } else {
          // Subtle warm-slate shadow so flakes read crisply on BOTH light parchment and dark forest green
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r + 0.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(148, 134, 122, ${f.opacity * 0.24})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(tick);
    };

    animationId = requestAnimationFrame(tick);

    const handleResize = () => setSize();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[400]"
    />
  );
};
