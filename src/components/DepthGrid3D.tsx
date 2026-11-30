import { useEffect, useRef } from 'react';

interface DepthGrid3DProps {
  tone?: 'alabaster' | 'graphite';
}

export function DepthGrid3D({ tone = 'alabaster' }: DepthGrid3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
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

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Subtle CAD calibration nodes (Precision Cobalt & Titanium Slate)
    const nodes = Array.from({ length: 24 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.35 + Math.random() * 0.75,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.08 - Math.random() * 0.14,
      isCobalt: idx % 3 === 0,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const n of nodes) {
        if (!prefersReduced) {
          n.x += n.vx * n.z;
          n.y += n.vy * n.z;
          if (n.y < -10) n.y = height + 10;
          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
        }
        const radius = 1 + n.z * 1.1;
        const rgb = n.isCobalt
          ? '29, 78, 216'
          : isGraphite
            ? '161, 161, 170'
            : '82, 82, 91';
        const alpha = isGraphite ? 0.18 + n.z * 0.2 : 0.12 + n.z * 0.14;

        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();
      }
      if (!prefersReduced) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [isGraphite]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-x-[-20%] bottom-[-35%] h-[72%] opacity-80 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,#000_25%,transparent_85%)]">
        <div
          className={`w-full h-full ${
            isGraphite ? 'perspective-floor-grid-graphite' : 'perspective-floor-grid-cad'
          }`}
        />
      </div>
      <canvas ref={canvasRef} className="w-full h-full opacity-80" />
    </div>
  );
}
