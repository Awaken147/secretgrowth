'use client';

import { useEffect, useRef, useCallback } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  char?: string;
  life: number;
  maxLife: number;
}

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);

  const colors = ['#00FF9F', '#00F0FF', '#A855F7', '#00FF9F'];
  const chars = 'SG01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

  const createParticle = useCallback((w: number, h: number): Particle => ({
    x: Math.random() * w,
    y: -10,
    vx: (Math.random() - 0.5) * 0.3,
    vy: 0.5 + Math.random() * 1.5,
    size: 10 + Math.random() * 4,
    opacity: 0.03 + Math.random() * 0.08,
    color: colors[Math.floor(Math.random() * colors.length)],
    char: chars[Math.floor(Math.random() * chars.length)],
    life: 0,
    maxLife: 200 + Math.random() * 300,
  }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize particles
    const maxParticles = Math.min(80, Math.floor(window.innerWidth / 15));
    for (let i = 0; i < maxParticles; i++) {
      const p = createParticle(canvas.width, canvas.height);
      p.y = Math.random() * canvas.height;
      p.life = Math.random() * p.maxLife;
      particlesRef.current.push(p);
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        const lifeRatio = p.life / p.maxLife;
        const fadeIn = Math.min(lifeRatio * 5, 1);
        const fadeOut = Math.max(1 - (lifeRatio - 0.7) / 0.3, 0);
        const alpha = p.opacity * fadeIn * (lifeRatio > 0.7 ? fadeOut : 1);

        if (p.char) {
          ctx.font = `${p.size}px monospace`;
          ctx.fillStyle = p.color + Math.floor(alpha * 255).toString(16).padStart(2, '0');
          ctx.fillText(p.char, p.x, p.y);
        }

        // Reset particle when it goes off screen or dies
        if (p.y > canvas.height + 20 || p.life > p.maxLife) {
          particlesRef.current[i] = createParticle(canvas.width, canvas.height);
        }
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [createParticle]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
      aria-hidden="true"
    />
  );
}

export function CyberGrid() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
      <div className="absolute inset-0 bg-grid animate-grid-pulse" />
      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, transparent 0%, #050508 70%)',
        }}
      />
    </div>
  );
}

export function FloatingOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -top-40 -left-40 w-80 h-80 rounded-full animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(0,255,159,0.06) 0%, transparent 70%)',
          animationDelay: '0s',
        }}
      />
      <div
        className="absolute top-1/3 -right-20 w-60 h-60 rounded-full animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(0,240,255,0.05) 0%, transparent 70%)',
          animationDelay: '2s',
        }}
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-72 h-72 rounded-full animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.04) 0%, transparent 70%)',
          animationDelay: '4s',
        }}
      />
    </div>
  );
}
