import { useEffect, useId, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { CHART_PALETTE_HEX, TONES, type ToneKey } from '../theme/tones';

export type AuroraVariant = 'hero' | 'warm' | 'cool' | 'dark' | 'soft';

interface AuroraFieldProps {
  variant?: AuroraVariant;
  className?: string;
}

const AURORA_CONFIG: Record<
  AuroraVariant,
  {
    a: { color: string; opacity: number; pos: string; size: string };
    b: { color: string; opacity: number; pos: string; size: string };
    c: { color: string; opacity: number; pos: string; size: string };
  }
> = {
  hero: {
    a: { color: TONES.violet.hex, opacity: 0.14, pos: '-top-24 -right-16', size: 'w-[440px] h-[440px]' },
    b: { color: TONES.sky.hex, opacity: 0.13, pos: 'top-16 -left-24', size: 'w-[400px] h-[400px]' },
    c: { color: TONES.amber.hex, opacity: 0.1, pos: '-bottom-24 left-1/3', size: 'w-[360px] h-[360px]' },
  },
  warm: {
    a: { color: TONES.coral.hex, opacity: 0.12, pos: '-top-20 right-12', size: 'w-[380px] h-[380px]' },
    b: { color: TONES.amber.hex, opacity: 0.13, pos: '-bottom-24 -left-16', size: 'w-[420px] h-[420px]' },
    c: { color: TONES.magenta.hex, opacity: 0.08, pos: 'top-1/3 left-1/2', size: 'w-[320px] h-[320px]' },
  },
  cool: {
    a: { color: TONES.sky.hex, opacity: 0.14, pos: '-top-24 left-8', size: 'w-[420px] h-[420px]' },
    b: { color: TONES.mint.hex, opacity: 0.12, pos: 'top-1/4 -right-20', size: 'w-[380px] h-[380px]' },
    c: { color: TONES.violet.hex, opacity: 0.1, pos: '-bottom-24 left-1/4', size: 'w-[360px] h-[360px]' },
  },
  dark: {
    a: { color: TONES.violet.hex, opacity: 0.24, pos: '-top-28 right-8', size: 'w-[480px] h-[480px]' },
    b: { color: TONES.sky.hex, opacity: 0.18, pos: 'top-1/3 -left-24', size: 'w-[420px] h-[420px]' },
    c: { color: TONES.amber.hex, opacity: 0.14, pos: '-bottom-24 right-1/3', size: 'w-[380px] h-[380px]' },
  },
  soft: {
    a: { color: TONES.mint.hex, opacity: 0.09, pos: '-top-20 -right-16', size: 'w-[360px] h-[360px]' },
    b: { color: TONES.violet.hex, opacity: 0.08, pos: '-bottom-24 left-12', size: 'w-[360px] h-[360px]' },
    c: { color: TONES.sky.hex, opacity: 0.08, pos: 'top-1/4 left-1/3', size: 'w-[320px] h-[320px]' },
  },
};

export function AuroraField({ variant = 'soft', className = '' }: AuroraFieldProps) {
  const prefersReduced = useReducedMotion();
  const cfg = AURORA_CONFIG[variant];
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced) return;
    let raf = 0;
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const delta = Math.max(-28, Math.min(28, (viewportCenter - rect.top) * 0.03));
      el.style.transform = `translate3d(0, ${delta.toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [prefersReduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden will-change-transform ${className}`}
    >
      <div
        className={`absolute rounded-full blur-[96px] will-change-transform ${cfg.a.pos} ${cfg.a.size} ${
          prefersReduced ? '' : 'animate-aurora-a'
        }`}
        style={{
          background: `radial-gradient(circle, ${cfg.a.color} 0%, transparent 72%)`,
          opacity: cfg.a.opacity,
        }}
      />
      <div
        className={`absolute rounded-full blur-[104px] will-change-transform ${cfg.b.pos} ${cfg.b.size} ${
          prefersReduced ? '' : 'animate-aurora-b'
        }`}
        style={{
          background: `radial-gradient(circle, ${cfg.b.color} 0%, transparent 72%)`,
          opacity: cfg.b.opacity,
        }}
      />
      <div
        className={`absolute rounded-full blur-[92px] will-change-transform ${cfg.c.pos} ${cfg.c.size} ${
          prefersReduced ? '' : 'animate-aurora-c'
        }`}
        style={{
          background: `radial-gradient(circle, ${cfg.c.color} 0%, transparent 72%)`,
          opacity: cfg.c.opacity,
        }}
      />
    </div>
  );
}

interface GridCurtainProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function GridCurtain({ variant = 'light', className = '' }: GridCurtainProps) {
  const prefersReduced = useReducedMotion();
  const stroke = variant === 'dark' ? 'rgba(255, 255, 255, 0.055)' : 'rgba(17, 17, 19, 0.045)';
  const tickColor = variant === 'dark' ? 'rgba(255, 255, 255, 0.16)' : 'rgba(17, 17, 19, 0.16)';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        maskImage:
          'radial-gradient(ellipse 86% 78% at 50% 42%, rgba(0,0,0,0.95) 18%, rgba(0,0,0,0) 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 86% 78% at 50% 42%, rgba(0,0,0,0.95) 18%, rgba(0,0,0,0) 100%)',
      }}
    >
      <div
        className={`absolute -inset-12 will-change-transform ${
          prefersReduced ? '' : 'animate-grid-curtain'
        }`}
        style={{
          backgroundImage: `linear-gradient(to right, ${stroke} 1px, transparent 1px), linear-gradient(to bottom, ${stroke} 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      {/* Architectural CAD Coordinate Crosshairs */}
      <div
        className="absolute top-6 left-6 w-3 h-3"
        style={{
          borderTop: `1px solid ${tickColor}`,
          borderLeft: `1px solid ${tickColor}`,
        }}
      />
      <div
        className="absolute top-6 right-6 w-3 h-3"
        style={{
          borderTop: `1px solid ${tickColor}`,
          borderRight: `1px solid ${tickColor}`,
        }}
      />
      <div
        className="absolute bottom-6 left-6 w-3 h-3"
        style={{
          borderBottom: `1px solid ${tickColor}`,
          borderLeft: `1px solid ${tickColor}`,
        }}
      />
      <div
        className="absolute bottom-6 right-6 w-3 h-3"
        style={{
          borderBottom: `1px solid ${tickColor}`,
          borderRight: `1px solid ${tickColor}`,
        }}
      />
    </div>
  );
}

interface GlideGraphProps {
  tone?: ToneKey | 'spectrum';
  variant?: 'light' | 'dark';
  className?: string;
}

const GLIDE_POINTS = [
  [0, 148],
  [85, 134],
  [175, 140],
  [265, 108],
  [360, 118],
  [455, 84],
  [550, 92],
  [645, 58],
  [740, 68],
  [840, 36],
  [940, 44],
  [1040, 22],
] as const;

const GLIDE_BAR_HEIGHTS = [24, 34, 28, 46, 38, 56, 44, 68, 52, 74, 60, 82, 66, 88];

function buildSmoothPath(points: readonly (readonly [number, number])[]) {
  if (points.length === 0) return '';
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  return d;
}

export function GlideGraph({ tone = 'spectrum', variant = 'light', className = '' }: GlideGraphProps) {
  const prefersReduced = useReducedMotion();
  const uid = useId().replace(/:/g, '');
  const linePath = buildSmoothPath(GLIDE_POINTS);
  const areaPath = `${linePath} L 1040 180 L 0 180 Z`;

  const strokeColor = tone === 'spectrum' ? `url(#glide-stroke-${uid})` : TONES[tone].chartStroke;
  const fillUrl = `url(#glide-fill-${uid})`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Breathing Telemetry Bars */}
      <div className="absolute inset-x-0 bottom-0 h-28 flex items-end justify-between gap-2 px-6 opacity-50">
        {GLIDE_BAR_HEIGHTS.map((h, i) => {
          const barTone = TONES[Object.keys(TONES)[i % 6] as ToneKey];
          const color = tone === 'spectrum' ? barTone.hex : TONES[tone].hex;
          return (
            <div
              key={i}
              className={`flex-1 rounded-t-md will-change-transform ${
                prefersReduced ? '' : 'animate-glide-bar'
              }`}
              style={{
                height: `${h}%`,
                backgroundColor: color,
                opacity: variant === 'dark' ? 0.22 : 0.14,
                animationDelay: `${i * 0.28}s`,
              }}
            />
          );
        })}
      </div>

      {/* Gradient Area & Travelling Trace SVG */}
      <svg
        viewBox="0 0 1040 180"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-full h-44 sm:h-52"
      >
        <defs>
          <linearGradient id={`glide-stroke-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={TONES.violet.hex} />
            <stop offset="25%" stopColor={TONES.magenta.hex} />
            <stop offset="50%" stopColor={TONES.coral.hex} />
            <stop offset="75%" stopColor={TONES.amber.hex} />
            <stop offset="100%" stopColor={TONES.sky.hex} />
          </linearGradient>
          <linearGradient id={`glide-fill-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop
              offset="0%"
              stopColor={tone === 'spectrum' ? TONES.violet.hex : TONES[tone].hex}
              stopOpacity={variant === 'dark' ? 0.26 : 0.16}
            />
            <stop
              offset="100%"
              stopColor={tone === 'spectrum' ? TONES.sky.hex : TONES[tone].hex}
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        <path d={areaPath} fill={fillUrl} />
        <path
          d={linePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth={2}
          strokeOpacity={variant === 'dark' ? 0.65 : 0.52}
        />
      </svg>

      {/* Compositor-only Travelling Chart-Trace Beam */}
      {!prefersReduced && (
        <div
          className="animate-glide-trace will-change-transform absolute inset-y-0 left-0 w-1/3"
          style={{
            background:
              variant === 'dark'
                ? 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.09) 50%, transparent 100%)'
                : 'linear-gradient(90deg, transparent 0%, rgba(109,40,217,0.08) 50%, transparent 100%)',
          }}
        />
      )}
    </div>
  );
}

interface SparklineProps {
  data: number[];
  tone?: ToneKey;
  mode?: 'line' | 'bars';
  width?: number;
  height?: number;
  className?: string;
}

export function Sparkline({
  data,
  tone = 'violet',
  mode = 'line',
  width = 88,
  height = 28,
  className = '',
}: SparklineProps) {
  const uid = useId().replace(/:/g, '');
  const token = TONES[tone];
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  if (mode === 'bars') {
    const gap = 3;
    const barW = Math.max(3, (width - gap * (data.length - 1)) / data.length);
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        {data.map((val, idx) => {
          const norm = (val - min) / range;
          const barH = Math.max(4, Math.round(norm * (height - 4) + 4));
          const x = idx * (barW + gap);
          const y = height - barH;
          const fill = idx === data.length - 1 ? token.hex : CHART_PALETTE_HEX[idx % CHART_PALETTE_HEX.length];
          return (
            <rect
              key={idx}
              x={x}
              y={y}
              width={barW}
              height={barH}
              rx={2}
              fill={fill}
              fillOpacity={idx === data.length - 1 ? 0.95 : 0.45}
            />
          );
        })}
      </svg>
    );
  }

  const pts = data.map((val, idx) => {
    const x = (idx / Math.max(1, data.length - 1)) * (width - 4) + 2;
    const y = height - 4 - ((val - min) / range) * (height - 8);
    return [Number(x.toFixed(1)), Number(y.toFixed(1))] as const;
  });

  const lineD = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');
  const areaD = `${lineD} L ${pts[pts.length - 1][0]} ${height} L ${pts[0][0]} ${height} Z`;
  const last = pts[pts.length - 1];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={`spark-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={token.hex} stopOpacity={0.28} />
          <stop offset="100%" stopColor={token.hex} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#spark-${uid})`} />
      <path d={lineD} fill="none" stroke={token.chartStroke} strokeWidth={1.75} strokeLinecap="round" />
      <circle cx={last[0]} cy={last[1]} r={2.4} fill={token.hex} />
    </svg>
  );
}

interface ChartChipProps {
  label: string;
  value: string;
  delta?: string;
  tone?: ToneKey;
  data?: number[];
  mode?: 'line' | 'bars';
  dark?: boolean;
  className?: string;
}

export function ChartChip({
  label,
  value,
  delta,
  tone = 'violet',
  data = [38, 44, 41, 56, 62, 59, 74, 82],
  mode = 'line',
  dark = false,
  className = '',
}: ChartChipProps) {
  const token = TONES[tone];

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 shadow-sm backdrop-blur-md ${
        dark
          ? 'bg-[#18181C]/90 border-white/10 text-white'
          : 'bg-[#FFFFFF]/92 border-[#E2E2DF] text-[#111113]'
      } ${className}`}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${token.dot}`} aria-hidden="true" />
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.12em] whitespace-nowrap ${
              dark ? 'text-zinc-400' : 'text-[#52525B]'
            }`}
          >
            {label}
          </span>
        </div>
        <div className="flex items-baseline gap-2 mt-0.5">
          <span className="font-display text-sm font-bold tabular-nums">{value}</span>
          {delta && (
            <span
              className={`font-mono text-[10px] font-medium tabular-nums ${
                dark ? token.darkInk : token.ink
              }`}
            >
              {delta}
            </span>
          )}
        </div>
      </div>

      <Sparkline data={data} tone={tone} mode={mode} width={68} height={26} />
    </div>
  );
}

export interface SignalTickerItem {
  label: string;
  value: string;
  tone: ToneKey;
}

interface SignalTickerProps {
  items: SignalTickerItem[];
  className?: string;
}

export function SignalTicker({ items, className = '' }: SignalTickerProps) {
  const prefersReduced = useReducedMotion();

  const renderBadge = (item: SignalTickerItem, key: string) => {
    const token = TONES[item.tone];
    return (
      <div
        key={key}
        className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl border bg-[#FFFFFF] ${token.border} shrink-0`}
      >
        <span className={`w-2 h-2 rounded-full ${token.dot} shrink-0`} aria-hidden="true" />
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#52525B] whitespace-nowrap">
          {item.label}
        </span>
        <span className={`font-mono text-xs font-semibold tabular-nums whitespace-nowrap ${token.ink}`}>
          {item.value}
        </span>
      </div>
    );
  };

  if (prefersReduced) {
    return (
      <div className={`py-4 border-b border-[#E2E2DF] bg-[#FFFFFF]/80 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center gap-2.5">
          {items.map((item, idx) => renderBadge(item, `static-${idx}`))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`signal-marquee-group relative overflow-hidden py-3.5 border-b border-[#E2E2DF] bg-[#FFFFFF]/85 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-[#F7F7F5] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-[#F7F7F5] to-transparent"
      />
      <div className="animate-signal-marquee flex w-max gap-3 px-3 will-change-transform">
        <div className="flex items-center gap-3">
          {items.map((item, idx) => renderBadge(item, `a-${idx}`))}
        </div>
        <div className="flex items-center gap-3" aria-hidden="true">
          {items.map((item, idx) => renderBadge(item, `b-${idx}`))}
        </div>
      </div>
    </div>
  );
}

export function SpectrumRule({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`h-[2px] w-full spectrum-rule ${className}`} />;
}
