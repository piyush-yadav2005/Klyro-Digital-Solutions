import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { QrCode } from 'lucide-react';
import { ChartChip } from './Ambient';
import { TONES } from '../theme/tones';

interface Hero3DCenterpieceProps {
  onInspectNexus: () => void;
}

export function Hero3DCenterpiece({ onInspectNexus }: Hero3DCenterpieceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetTilt = useRef({ rx: 6, ry: -10 });
  const currentTilt = useRef({ rx: 6, ry: -10 });
  const [tilt, setTilt] = useState({ rx: 6, ry: -10 });

  // Damped spring pointer tracking for smooth industrial CAD feel
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let frameId = 0;
    const step = () => {
      const dx = targetTilt.current.rx - currentTilt.current.rx;
      const dy = targetTilt.current.ry - currentTilt.current.ry;
      currentTilt.current.rx += dx * 0.1;
      currentTilt.current.ry += dy * 0.1;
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

  // Precision CAD Canvas: Optical Sensor Ring, Orthogonal PCB Traces & Telemetry Pulse Nodes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 400;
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
        [cx - 170, cy - 85, cx - 105, cy - 85],
        [cx - 105, cy - 85, cx - 75, cy - 55],
        [cx + 170, cy - 95, cx + 115, cy - 95],
        [cx + 115, cy - 95, cx + 82, cy - 62],
        [cx - 165, cy + 92, cx - 110, cy + 92],
        [cx - 110, cy + 92, cx - 78, cy + 60],
        [cx + 175, cy + 88, cx + 112, cy + 88],
        [cx + 112, cy + 88, cx + 80, cy + 56],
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
        ctx.strokeStyle = 'rgba(82, 82, 91, 0.25)';
        ctx.stroke();

        // PCB endpoint pad
        ctx.beginPath();
        ctx.arc(x1, y1, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = toneHex;
        ctx.fill();

        // Traveling signal pulse along trace
        const progress = (tick * 0.4 + i * 0.22) % 1;
        const px = progress < 0.6 ? x1 + (x2 - x1) * (progress / 0.6) : x3 + (x4 - x3) * ((progress - 0.6) / 0.4);
        const py = progress < 0.6 ? y1 + (y2 - y1) * (progress / 0.6) : y3 + (y4 - y3) * ((progress - 0.6) / 0.4);
        ctx.beginPath();
        ctx.arc(px, py, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = toneHex;
        ctx.fill();
      }

      // Concentric CAD Calibration Rings
      [158, 134].forEach((r, idx) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(idx === 0 ? tick * 0.18 : -tick * 0.24);
        ctx.beginPath();
        ctx.setLineDash(idx === 0 ? [6, 8] : [2, 6]);
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 0 ? 'rgba(109, 40, 217, 0.28)' : 'rgba(2, 132, 199, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      });

      // CAD crosshairs at perimeter
      ctx.strokeStyle = 'rgba(17, 17, 19, 0.16)';
      ctx.lineWidth = 1;
      [
        [cx - 182, cy, cx - 166, cy],
        [cx + 166, cy, cx + 182, cy],
        [cx, cy - 182, cx, cy - 166],
        [cx, cy + 166, cx, cy + 182],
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
    targetTilt.current = { rx: 6, ry: -10 };
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[430px] sm:min-h-[470px] flex items-center justify-center select-none"
      style={{ perspective: '1200px' }}
    >
      {/* CAD Optical & PCB Trace Canvas */}
      <canvas
        ref={canvasRef}
        className="w-[380px] h-[380px] sm:w-[400px] sm:h-[400px] pointer-events-none relative z-0"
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

      {/* 3D Isometric Hardware Module Assembly */}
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
        className="absolute z-10 w-[86%] max-w-[360px] cursor-pointer"
      >
        {/* Backplate: Brushed Aluminum Chassis Base */}
        <div
          style={{ transform: 'translateZ(-16px)' }}
          className="absolute inset-x-3 -inset-y-2 rounded-3xl bg-gradient-to-br from-[#D4D4D8] via-[#E4E4E7] to-[#A1A1AA] border border-[#A1A1AA]/60 shadow-[0_28px_60px_-15px_rgba(17,17,19,0.22)]"
        />

        {/* Mid Layer: Anodized Graphite Hardware Frame */}
        <div className="relative rounded-2xl bg-[#141416] border border-[#27272A] p-5 text-[#FAFAFA] shadow-2xl overflow-hidden">
          <div aria-hidden="true" className="h-[2px] w-full spectrum-rule mb-4 -mx-5 px-5 opacity-90" />
          {/* Top Machined Telemetry Header */}
          <div
            style={{ transform: 'translateZ(14px)' }}
            className="flex items-center justify-between pb-3 border-b border-white/10"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#059669]" />
              <span className="font-mono text-[10px] tracking-[0.14em] text-zinc-300 uppercase">
                KLY-CORE // MOD-01
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#FCD34D] uppercase font-medium">
              LAUNCH 01 JAN 2027
            </span>
          </div>

          {/* Center Optical Sensor Lens Ring + QR Module */}
          <div
            style={{ transform: 'translateZ(28px)' }}
            className="py-5 flex items-center gap-4"
          >
            <div className="relative w-18 h-18 rounded-2xl bg-gradient-to-br from-[#E4E4E7] to-[#A1A1AA] p-[3px] shrink-0 shadow-lg">
              <div className="w-full h-full rounded-[13px] bg-[#FFFFFF] flex items-center justify-center relative">
                <QrCode className="w-11 h-11 text-[#111113]" strokeWidth={1.7} />
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#6D28D9] border-2 border-[#141416]" />
              </div>
            </div>
            <div className="space-y-1 min-w-0">
              <div className="font-mono text-[10px] tracking-[0.14em] text-[#38BDF8] uppercase">
                OPTICAL + EDGE NODE
              </div>
              <div className="font-display text-lg font-bold text-white truncate">
                KLYRO NEXUS
              </div>
              <div className="text-xs text-zinc-400 leading-snug">
                Machined aluminum entrance hardware & connected telemetry core.
              </div>
            </div>
          </div>

          {/* Bottom Elevated Spec Matrix */}
          <div
            style={{ transform: 'translateZ(20px)' }}
            className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10"
          >
            <div className="rounded-xl bg-[#1C1C20] border border-[#6D28D9]/40 p-2.5">
              <div className="font-mono text-[9px] tracking-[0.14em] text-zinc-400 uppercase">
                DECODE
              </div>
              <div className="font-mono text-sm font-semibold text-[#C4B5FD] tabular-nums mt-0.5">
                142 ms
              </div>
            </div>
            <div className="rounded-xl bg-[#1C1C20] border border-[#D97706]/40 p-2.5">
              <div className="font-mono text-[9px] tracking-[0.14em] text-zinc-400 uppercase">
                TRACKS
              </div>
              <div className="font-mono text-sm font-semibold text-[#FCD34D] tabular-nums mt-0.5">
                4 + 6
              </div>
            </div>
            <div className="rounded-xl bg-[#1C1C20] border border-[#059669]/40 p-2.5">
              <div className="font-mono text-[9px] tracking-[0.14em] text-zinc-400 uppercase">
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
