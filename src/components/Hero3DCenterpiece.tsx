import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { QrCode } from 'lucide-react';
import { ChartChip } from './Ambient';
import { TONES } from '../theme/tones';

interface Hero3DCenterpieceProps {
  onInspectNexus: () => void;
}

const CORE_VERTICAL_NODES = [
  { label: 'QR', angleDeg: -145, color: TONES.violet.hex },
  { label: 'ID', angleDeg: -35, color: TONES.sky.hex },
  { label: 'BIO', angleDeg: 18, color: TONES.mint.hex },
  { label: 'GPS', angleDeg: 162, color: TONES.amber.hex },
  { label: 'IOT', angleDeg: 90, color: TONES.coral.hex },
  { label: 'NX', angleDeg: -90, color: TONES.magenta.hex },
] as const;

export function Hero3DCenterpiece({ onInspectNexus }: Hero3DCenterpieceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetTilt = useRef({ rx: 7, ry: -11 });
  const currentTilt = useRef({ rx: 7, ry: -11 });
  const [tilt, setTilt] = useState({ rx: 7, ry: -11 });

  // Damped spring pointer tracking for smooth industrial CAD feel
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let frameId = 0;
    const step = () => {
      const dx = targetTilt.current.rx - currentTilt.current.rx;
      const dy = targetTilt.current.ry - currentTilt.current.ry;
      currentTilt.current.rx += dx * 0.09;
      currentTilt.current.ry += dy * 0.09;
      if (Math.abs(dx) > 0.02 || Math.abs(dy) > 0.02) {
        setTilt({
          rx: Number(currentTilt.current.rx.toFixed(2)),
          ry: Number(currentTilt.current.ry.toFixed(2)),
        });
      }
      frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Precision CAD Canvas: Rotating Optical Sensor Rings, Calibration Ticks & Vertical Telemetry Pulses
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 440;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let tick = 0;
    let animId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      if (!prefersReduced) tick += 0.015;

      const cx = size / 2;
      const cy = size / 2;

      // Orthogonal PCB bus trace lines radiating from hardware core
      const traces: Array<[number, number, number, number]> = [
        [cx - 190, cy - 92, cx - 120, cy - 92],
        [cx - 120, cy - 92, cx - 84, cy - 56],
        [cx + 190, cy - 98, cx + 124, cy - 98],
        [cx + 124, cy - 98, cx + 88, cy - 62],
        [cx - 186, cy + 96, cx - 122, cy + 96],
        [cx - 122, cy + 96, cx - 86, cy + 60],
        [cx + 190, cy + 92, cx + 120, cy + 92],
        [cx + 120, cy + 92, cx + 84, cy + 56],
      ];

      const tracePalette = [TONES.violet.hex, TONES.amber.hex, TONES.mint.hex, TONES.sky.hex];

      ctx.lineWidth = 1;
      for (let i = 0; i < traces.length; i += 2) {
        const [x1, y1, x2, y2] = traces[i];
        const [x3, y3, x4, y4] = traces[i + 1];
        const toneHex = tracePalette[(i / 2) % tracePalette.length];
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x4, y4);
        ctx.strokeStyle = 'rgba(82, 82, 91, 0.24)';
        ctx.stroke();

        // PCB endpoint pad
        ctx.beginPath();
        ctx.arc(x1, y1, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = toneHex;
        ctx.fill();

        // Traveling signal pulse along trace
        const progress = (tick * 0.42 + i * 0.22) % 1;
        const px = progress < 0.6 ? x1 + (x2 - x1) * (progress / 0.6) : x3 + (x4 - x3) * ((progress - 0.6) / 0.4);
        const py = progress < 0.6 ? y1 + (y2 - y1) * (progress / 0.6) : y3 + (y4 - y3) * ((progress - 0.6) / 0.4);
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = toneHex;
        ctx.fill();
      }

      // Outer Optical Sensor Ring with Calibrated Radial Ticks
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tick * 0.14);
      ctx.beginPath();
      ctx.setLineDash([7, 9]);
      ctx.arc(0, 0, 184, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(109, 40, 217, 0.28)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
      for (let deg = 0; deg < 360; deg += 15) {
        const rad = (deg * Math.PI) / 180;
        const inner = deg % 45 === 0 ? 174 : 179;
        const outer = 184;
        ctx.beginPath();
        ctx.moveTo(Math.cos(rad) * inner, Math.sin(rad) * inner);
        ctx.lineTo(Math.cos(rad) * outer, Math.sin(rad) * outer);
        ctx.strokeStyle = deg % 45 === 0 ? 'rgba(17, 17, 19, 0.28)' : 'rgba(17, 17, 19, 0.12)';
        ctx.stroke();
      }
      ctx.restore();

      // Inner Counter-Rotating Aperture Track
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-tick * 0.22);
      ctx.beginPath();
      ctx.setLineDash([2, 6]);
      ctx.arc(0, 0, 152, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(2, 132, 199, 0.28)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // Vertical Node Orbit Satellites + Telemetry Beams to Center
      CORE_VERTICAL_NODES.forEach((node, idx) => {
        const rad = ((node.angleDeg + Math.sin(tick * 0.5 + idx) * 2) * Math.PI) / 180;
        const nx = cx + Math.cos(rad) * 184;
        const ny = cy + Math.sin(rad) * 184;

        // Animated pulse traveling along radius from node to hardware core
        const beamP = (tick * 0.55 + idx * 0.17) % 1;
        const bx = nx + (cx - nx) * beamP;
        const by = ny + (cy - ny) * beamP;
        ctx.beginPath();
        ctx.arc(bx, by, 2.1, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        // Node badge dot on orbital ring
        ctx.beginPath();
        ctx.arc(nx, ny, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = node.color;
        ctx.stroke();
      });

      // CAD alignment crosshairs at cardinal axes
      ctx.strokeStyle = 'rgba(17, 17, 19, 0.18)';
      ctx.lineWidth = 1;
      [
        [cx - 204, cy, cx - 188, cy],
        [cx + 188, cy, cx + 204, cy],
        [cx, cy - 204, cx, cy - 188],
        [cx, cy + 188, cx, cy + 204],
      ].forEach(([ax, ay, bx, by]) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      });

      if (!prefersReduced) animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    targetTilt.current = { rx: -py * 16, ry: px * 20 };
  }

  function handleMouseLeave() {
    targetTilt.current = { rx: 7, ry: -11 };
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[440px] sm:min-h-[480px] flex items-center justify-center select-none"
      style={{ perspective: '1200px' }}
    >
      {/* CAD Optical Sensor Rings & Vertical Telemetry Canvas */}
      <canvas
        ref={canvasRef}
        className="w-[390px] h-[390px] sm:w-[440px] sm:h-[440px] pointer-events-none relative z-0"
        aria-hidden="true"
      />

      {/* Floating Telemetry Mini ChartChips */}
      <div className="hidden sm:block absolute top-3 left-0 z-20 pointer-events-none">
        <ChartChip
          label="Optical Decode"
          value="142 ms"
          delta="Sub-200ms"
          tone="violet"
          mode="bars"
          data={[42, 38, 52, 48, 64, 58, 72]}
        />
      </div>

      <div className="hidden sm:block absolute bottom-3 right-0 z-20 pointer-events-none">
        <ChartChip
          label="Edge Telemetry Sync"
          value="99.98%"
          delta="PoE+ Live"
          tone="mint"
          mode="line"
          data={[62, 68, 65, 74, 79, 86, 94]}
        />
      </div>

      {/* Multi-Layered 3D Anodized Hardware Core Assembly */}
      <div
        onClick={onInspectNexus}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onInspectNexus();
        }}
        aria-label="Inspect KLYRO Modular Hardware Core and NEXUS Terminal"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
        className="absolute z-10 w-[86%] max-w-[368px] cursor-pointer"
      >
        {/* Depth Layer 1: Brushed Metallic Chamfered Backplate */}
        <div
          style={{ transform: 'translateZ(-22px)' }}
          className="absolute inset-x-3 -inset-y-2.5 rounded-3xl bg-gradient-to-br from-[#F4F4F5] via-[#D4D4D8] to-[#8F8F96] border border-white/80 shadow-[0_32px_64px_-16px_rgba(17,17,19,0.28)]"
        />

        {/* Depth Layer 2: Precision Chamfered Bevel Spacer */}
        <div
          style={{ transform: 'translateZ(-10px)' }}
          className="absolute inset-x-1 -inset-y-1 rounded-[22px] bg-gradient-to-b from-[#3F3F46] to-[#18181B] border border-white/15"
        />

        {/* Depth Layer 3: Anodized Graphite Hardware Core (#121215) */}
        <div className="relative rounded-2xl bg-[#121215] border border-[#27272A] p-5 text-[#FAFAFA] shadow-2xl overflow-hidden">
          <div aria-hidden="true" className="h-[2px] w-full spectrum-rule mb-4 -mx-5 px-5 opacity-95" />

          {/* Subtle Optical Glass Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]"
          />

          {/* Top Machined Telemetry Header */}
          <div
            style={{ transform: 'translateZ(14px)' }}
            className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#059669]" />
              <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-300 uppercase">
                KLY-CORE // MOD-01
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#FCD34D] uppercase font-medium">
              LAUNCH 01 JAN 2027
            </span>
          </div>

          {/* Center Optical Sensor Lens Ring + QR Core */}
          <div
            style={{ transform: 'translateZ(28px)' }}
            className="relative z-10 py-5 flex items-center gap-4"
          >
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#F4F4F5] via-[#D4D4D8] to-[#9CA3AF] p-[3px] shrink-0 shadow-lg overflow-hidden">
              <div className="w-full h-full rounded-[13px] bg-[#FFFFFF] flex items-center justify-center relative overflow-hidden">
                <QrCode className="w-12 h-12 text-[#111113]" strokeWidth={1.65} />
                {/* Animated Optical Scan Laser Plane */}
                <div
                  aria-hidden="true"
                  className="animate-scan-sweep-y absolute inset-x-1 top-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#0284C7] to-transparent shadow-[0_0_8px_#0284C7]"
                />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#6D28D9]" />
              </div>
            </div>
            <div className="space-y-1 min-w-0">
              <div className="font-mono text-[10px] tracking-[0.16em] text-[#38BDF8] uppercase">
                OPTICAL + EDGE NODE
              </div>
              <div className="font-display text-lg font-bold text-white tracking-[-0.02em] truncate">
                KLYRO NEXUS
              </div>
              <div className="text-xs text-zinc-400 leading-snug">
                Machined aluminum entrance hardware & connected telemetry core.
              </div>
            </div>
          </div>

          {/* Bottom Elevated Spec Matrix */}
          <div
            style={{ transform: 'translateZ(22px)' }}
            className="relative z-10 grid grid-cols-3 gap-2 pt-3 border-t border-white/10"
          >
            <div className="rounded-xl bg-[#18181C] border border-[#6D28D9]/45 p-2.5">
              <div className="font-mono text-[9px] tracking-[0.16em] text-zinc-400 uppercase">
                DECODE
              </div>
              <div className="font-mono text-sm font-semibold text-[#C4B5FD] tabular-nums mt-0.5">
                142 ms
              </div>
            </div>
            <div className="rounded-xl bg-[#18181C] border border-[#D97706]/45 p-2.5">
              <div className="font-mono text-[9px] tracking-[0.16em] text-zinc-400 uppercase">
                TRACKS
              </div>
              <div className="font-mono text-sm font-semibold text-[#FCD34D] tabular-nums mt-0.5">
                4 + 6
              </div>
            </div>
            <div className="rounded-xl bg-[#18181C] border border-[#059669]/45 p-2.5">
              <div className="font-mono text-[9px] tracking-[0.16em] text-zinc-400 uppercase">
                SECTORS
              </div>
              <div className="font-mono text-sm font-semibold text-[#6EE7B7] tabular-nums mt-0.5">
                07
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
