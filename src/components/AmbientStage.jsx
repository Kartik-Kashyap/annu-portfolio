import { useEffect, useRef, useState } from 'react';

export default function AmbientStage({ activeSection, scrollProgress, isDarkSection }) {
  const canvasRef = useRef(null);
  const [cursor, setCursor] = useState({ x: -100, y: -100, label: '', visible: false });

  // Ambient floating particles on canvas themed to current active section
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let animId;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 2 + Math.random() * 4.5,
      vx: -0.25 + Math.random() * 0.5,
      vy: 0.25 + Math.random() * 0.65,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      phase: i * 0.7,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mode = activeSection?.id || 'hero';

      for (const p of particles) {
        p.x += p.vx + Math.sin(p.phase) * 0.2;
        p.y += p.vy;
        p.rot += p.vrot;
        p.phase += 0.015;

        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width + 20) p.x = -20;
        if (p.x < -20) p.x = canvas.width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (mode === 'hero' || mode === 'damura' || mode === 'research') {
          // Soft Sakura petal shape
          ctx.fillStyle = mode === 'damura' ? 'rgba(230, 80, 110, 0.25)' : 'rgba(222, 130, 148, 0.28)';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.4, p.r * 0.75, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === 'neel-meen' || mode === 'contact') {
          // Indigo water shimmer / thread speck
          ctx.fillStyle = 'rgba(165, 212, 245, 0.26)';
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 0.6, 0, Math.PI * 2);
          ctx.fill();
        } else if (mode === 'enchanted') {
          // Ballroom gold dust
          ctx.fillStyle = 'rgba(243, 182, 31, 0.28)';
          ctx.fillRect(-p.r * 0.4, -p.r * 0.4, p.r * 0.8, p.r * 0.8);
        } else {
          // Roots crimson & gold fiber speck
          ctx.fillStyle = 'rgba(255, 222, 89, 0.22)';
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [activeSection]);

  // Custom Cursor Halo listener
  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    const onMove = (e) => {
      const target = e.target.closest('[data-cursor]');
      setCursor({
        x: e.clientX,
        y: e.clientY,
        label: target ? target.getAttribute('data-cursor') : '',
        visible: true,
      });
    };
    const onLeave = () => setCursor((c) => ({ ...c, visible: false }));
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div
        id="tone-backdrop"
        aria-hidden="true"
        style={{ backgroundColor: activeSection?.tone || '#FAF6EE' }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -2,
          pointerEvents: 'none',
        }}
      />
      <div className="paper-grain" aria-hidden="true" />

      {/* Wayline Progress */}
      <aside className="wayline" aria-hidden="true">
        <div
          className="wayline-pill"
          style={{
            background: isDarkSection ? 'rgba(250,246,238,0.14)' : 'rgba(17,38,66,0.88)',
            border: isDarkSection ? '1px solid rgba(255,255,255,0.22)' : 'none',
          }}
        >
          {activeSection?.label || '00 · Atelier'}
        </div>
        <div className="wayline-track">
          <div
            className="wayline-fill"
            style={{ height: `${Math.min(100, Math.max(4, scrollProgress * 100))}%` }}
          />
        </div>
      </aside>

      {/* Subtle Pointer Halo */}
      {cursor.visible && (
        <div
          className={`cursor-halo ${cursor.label ? 'has-label' : ''}`}
          aria-hidden="true"
          style={{
            left: `${cursor.x}px`,
            top: `${cursor.y}px`,
            borderColor: isDarkSection ? 'rgba(243, 182, 31, 0.72)' : 'rgba(184, 32, 38, 0.65)',
          }}
        >
          {cursor.label && (
            <span
              className="cursor-halo-text"
              style={{ color: isDarkSection ? '#f3b61f' : '#b82026' }}
            >
              {cursor.label}
            </span>
          )}
        </div>
      )}
    </>
  );
}
