import { useEffect, useRef } from 'react';

interface DepthGrid3DProps {
  tone?: 'alabaster' | 'graphite';
}

export function DepthGrid3D({ tone = 'alabaster' }: DepthGrid3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const isGraphite = tone === 'graphite';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let scrollOffset = window.scrollY || 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleScroll = () => {
      scrollOffset = window.scrollY || 0;
      if (prefersReduced) return;
      if (floorRef.current) {
        const y = Math.min(48, scrollOffset * 0.045);
        floorRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      }
      if (bloomRef.current) {
        const y = Math.min(36, scrollOffset * 0.03);
        bloomRef.current.style.transform = `translate3d(0, ${(-y).toFixed(1)}px, 0)`;
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Depth-layered CAD calibration nodes + micro-telemetry crosshairs
    const nodes = Array.from({ length: 28 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.35 + Math.random() * 0.85,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.06 - Math.random() * 0.14,
      isCrosshair: idx % 4 === 0,
      accentIdx: idx % 3,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const scrollParallax = prefersReduced ? 0 : (scrollOffset * 0.06) % 60;

      for (const n of nodes) {
        if (!prefersReduced) {
          n.x += n.vx * n.z;
          n.y += n.vy * n.z;
          if (n.y < -16) n.y = height + 16;
          if (n.x < -16) n.x = width + 16;
          if (n.x > width + 16) n.x = -16;
        }

        const drawY = ((n.y - scrollParallax * n.z) % (height + 32) + (height + 32)) % (height + 32) - 16;
        const rgb =
          n.accentIdx === 0
            ? '109, 40, 217'
            : n.accentIdx === 1
              ? '2, 132, 199'
              : isGraphite
                ? '161, 161, 170'
                : '82, 82, 91';
        const alpha = isGraphite ? 0.16 + n.z * 0.22 : 0.14 + n.z * 0.16;

        if (n.isCrosshair) {
          const arm = 3.5 + n.z * 2.5;
          ctx.strokeStyle = `rgba(${rgb}, ${alpha + 0.08})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x - arm, drawY);
          ctx.lineTo(n.x + arm, drawY);
          ctx.moveTo(n.x, drawY - arm);
          ctx.lineTo(n.x, drawY + arm);
          ctx.stroke();
        } else {
          const radius = 0.9 + n.z * 1.1;
          ctx.beginPath();
          ctx.arc(n.x, drawY, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animId);
    };
  }, [isGraphite]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Scroll-responsive soft radial studio light bloom */}
      <div
        ref={bloomRef}
        className="absolute -top-20 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full blur-[90px] will-change-transform"
        style={{
          background: isGraphite
            ? 'radial-gradient(circle, rgba(109,40,217,0.22) 0%, rgba(2,132,199,0.12) 45%, transparent 72%)'
            : 'radial-gradient(circle, rgba(109,40,217,0.09) 0%, rgba(2,132,199,0.07) 45%, transparent 72%)',
        }}
      />

      {/* Depth-layered CAD perspective coordinate plane */}
      <div
        ref={floorRef}
        className="absolute inset-x-[-20%] bottom-[-35%] h-[72%] opacity-85 will-change-transform [mask-image:radial-gradient(ellipse_74%_72%_at_50%_40%,#000_28%,transparent_86%)]"
      >
        <div
          className={`w-full h-full ${
            isGraphite ? 'perspective-floor-grid-graphite' : 'perspective-floor-grid-cad'
          }`}
        />
      </div>

      {/* Micro-telemetry crosshairs & depth particles canvas */}
      <canvas ref={canvasRef} className="w-full h-full opacity-85" />
    </div>
  );
}
