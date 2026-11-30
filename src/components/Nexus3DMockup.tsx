import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Bell, Building2, CheckCircle2, Clock, CreditCard, QrCode } from 'lucide-react';
import { Sparkline } from './Ambient';
import { TONES } from '../theme/tones';

interface Nexus3DMockupProps {
  onOpenNexusPage?: () => void;
  compact?: boolean;
}

type ScreenMode = 'checkin' | 'digital-id' | 'branch-hr';

const ANGLE_PRESETS = [
  { id: 'studio', label: 'Studio Tilt', rx: 4, ry: -6 },
  { id: 'front', label: 'Front CAD', rx: 0, ry: 0 },
  { id: 'profile', label: 'Edge Bevel', rx: 6, ry: 12 },
] as const;

export function Nexus3DMockup({ onOpenNexusPage, compact = false }: Nexus3DMockupProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const targetTilt = useRef({ rx: 4, ry: -6 });
  const currentTilt = useRef({ rx: 4, ry: -6 });
  const [tilt, setTilt] = useState({ rx: 4, ry: -6 });
  const [anglePreset, setAnglePreset] = useState<(typeof ANGLE_PRESETS)[number]['id']>('studio');
  const [screenMode, setScreenMode] = useState<ScreenMode>('checkin');
  const [branch, setBranch] = useState<'Mumbai HQ' | 'Bengaluru Tech' | 'Pune Campus'>('Mumbai HQ');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    let frameId = 0;
    const step = () => {
      const dx = targetTilt.current.rx - currentTilt.current.rx;
      const dy = targetTilt.current.ry - currentTilt.current.ry;
      currentTilt.current.rx += dx * 0.12;
      currentTilt.current.ry += dy * 0.12;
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

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    targetTilt.current = { rx: -py * 11, ry: px * 15 };
  }

  function handleMouseLeave() {
    const preset = ANGLE_PRESETS.find((p) => p.id === anglePreset) ?? ANGLE_PRESETS[0];
    targetTilt.current = { rx: preset.rx, ry: preset.ry };
  }

  function applyAnglePreset(id: (typeof ANGLE_PRESETS)[number]['id']) {
    setAnglePreset(id);
    const preset = ANGLE_PRESETS.find((p) => p.id === id) ?? ANGLE_PRESETS[0];
    targetTilt.current = { rx: preset.rx, ry: preset.ry };
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px' }}
      className={`relative w-full ${compact ? 'py-2' : 'py-4 sm:py-6'} flex flex-col items-center justify-center gap-4 select-none`}
    >
      {/* 3D Machined-Aluminum Wall/Entrance Terminal Enclosure */}
      <div
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full max-w-[548px] will-change-transform"
      >
        {/* Subtle Wall-Mount Architectural Backplate Shadow */}
        <div
          style={{ transform: 'translateZ(-22px)' }}
          className="absolute inset-4 rounded-[30px] bg-[#111113]/35 blur-2xl pointer-events-none"
        />

        {/* CNC Chamfered Rear Sub-Frame */}
        <div
          style={{ transform: 'translateZ(-10px)' }}
          className="absolute inset-1 rounded-[28px] bg-gradient-to-b from-[#71717A] to-[#27272A] border border-white/25 pointer-events-none"
        />

        {/* Chamfered Machined Brushed-Aluminum Outer Bezel */}
        <div className="relative rounded-[28px] p-[8px] bg-gradient-to-br from-[#F4F4F5] via-[#D4D4D8] to-[#8F8F96] shadow-[0_28px_64px_-14px_rgba(17,17,19,0.34)] border border-white/85">
          {/* Inner CNC Machined Step */}
          <div className="rounded-[21px] p-[2px] bg-[#27272A]">
            {/* Recessed Anodized Obsidian Glass Display (#121215) */}
            <div className="relative rounded-[19px] bg-[#121215] p-4 sm:p-5 border border-white/10 overflow-hidden">
              {/* Subtle Glass Specular Reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]"
              />

              {/* Animated Cyan / Cobalt Optical Scan Sweep */}
              <div
                aria-hidden="true"
                className="scanSweep animate-nexus-scan pointer-events-none absolute inset-x-0 top-0 h-16 z-0 will-change-transform"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(2,132,199,0) 0%, rgba(56,189,248,0.14) 52%, rgba(29,78,216,0.32) 96%, rgba(56,189,248,0.55) 100%)',
                }}
              />

              {/* Top Optical Camera & Sensor Lens Array */}
              <div
                className="relative z-10 flex items-center justify-between pb-3.5 border-b border-white/10"
                style={{ transform: 'translateZ(14px)' }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#059669]" />
                  <span className="font-display text-xs font-bold tracking-[0.22em] text-white">
                    KLYRO NEXUS
                  </span>
                </div>

                {/* Precision Optical Lens Array (IR + Optical + Ambient) */}
                <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181C] border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6D28D9]" />
                  <span className="w-3 h-3 rounded-full bg-[#09090B] border border-[#38BDF8]/70 flex items-center justify-center">
                    <span className="w-1 h-1 rounded-full bg-[#38BDF8]" />
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setBranch((prev) =>
                      prev === 'Mumbai HQ'
                        ? 'Bengaluru Tech'
                        : prev === 'Bengaluru Tech'
                          ? 'Pune Campus'
                          : 'Mumbai HQ',
                    )
                  }
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-200 hover:text-white cursor-pointer"
                >
                  <Building2 className="w-3 h-3 text-[#FBBF24]" />
                  <span>{branch}</span>
                </button>
              </div>

              {/* Interactive Screen Mode Switcher */}
              <div
                className="relative z-10 flex items-center gap-1.5 my-3.5 p-1 rounded-xl bg-[#18181C] border border-white/10"
                style={{ transform: 'translateZ(18px)' }}
              >
                {[
                  { id: 'checkin' as const, label: 'QR Scan Check-In', tone: TONES.violet },
                  { id: 'digital-id' as const, label: 'Digital ID Badge', tone: TONES.sky },
                  { id: 'branch-hr' as const, label: 'Overtime & Multi-Branch', tone: TONES.amber },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setScreenMode(tab.id)}
                    className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all whitespace-nowrap cursor-pointer ${
                      screenMode === tab.id
                        ? `${tab.tone.solid} shadow-sm`
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Live Screen Content */}
              <div
                className="relative z-10 rounded-2xl border border-white/10 bg-[#18181C]/95 p-4 sm:p-5 min-h-[196px] flex flex-col justify-between"
                style={{ transform: 'translateZ(26px)' }}
              >
                {screenMode === 'checkin' && (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="relative w-20 h-20 rounded-xl bg-white p-2 flex items-center justify-center shrink-0 shadow-md overflow-hidden">
                      <QrCode className="w-16 h-16 text-[#111113]" strokeWidth={1.65} />
                      <div
                        aria-hidden="true"
                        className="animate-scan-sweep-y absolute inset-x-1 top-1/2 h-[2px] bg-[#0284C7] shadow-[0_0_8px_#0284C7]"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[#6EE7B7]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>OPTICAL CHECK-IN VERIFIED · 142ms</span>
                      </div>
                      <div className="font-display text-base font-bold text-white">
                        Ananya Sharma · KLY-1042
                      </div>
                      <div className="text-xs text-zinc-400">
                        {branch} Main Entrance · 08:54 AM IST · Offline Encrypted Buffer Ready
                      </div>
                    </div>
                    <Sparkline
                      data={[40, 52, 48, 66, 72, 85, 92]}
                      tone="mint"
                      mode="bars"
                      width={74}
                      height={34}
                      className="hidden sm:block"
                    />
                  </div>
                )}

                {screenMode === 'digital-id' && (
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[#7DD3FC]">
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>CRYPTOGRAPHIC SMART CREDENTIAL</span>
                      </div>
                      <div className="font-display text-base font-bold text-white">
                        Vikram Nair · Embedded Systems
                      </div>
                      <div className="font-mono text-xs text-zinc-300 tabular-nums">
                        PASS ID: BVG-KLY-1087 · CLEARANCE: ALL GATES
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        Dynamic rotating QR token · Zero physical plastic cards
                      </div>
                    </div>
                    <div className="w-16 h-16 rounded-xl bg-white p-1.5 shrink-0 flex items-center justify-center">
                      <QrCode className="w-12 h-12 text-[#111113]" strokeWidth={1.6} />
                    </div>
                  </div>
                )}

                {screenMode === 'branch-hr' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono text-zinc-300 tracking-[0.12em] uppercase">
                        CENTRALISED HR TELEMETRY
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#FCD34D] font-mono">
                        <Bell className="w-3 h-3" />2 HR Alerts
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="rounded-xl bg-[#121215] border border-[#6D28D9]/40 p-2.5">
                        <div className="text-[10px] text-zinc-400">Active Branches</div>
                        <div className="flex items-end justify-between mt-0.5">
                          <div className="font-display text-lg font-bold text-[#C4B5FD] tabular-nums">03</div>
                          <Sparkline data={[2, 2, 3, 3, 3]} tone="violet" width={42} height={18} />
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#121215] border border-[#059669]/40 p-2.5">
                        <div className="text-[10px] text-zinc-400">On-Time Staff</div>
                        <div className="flex items-end justify-between mt-0.5">
                          <div className="font-display text-lg font-bold text-[#6EE7B7] tabular-nums">
                            148
                          </div>
                          <Sparkline data={[110, 124, 136, 142, 148]} tone="mint" mode="bars" width={42} height={18} />
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#121215] border border-[#D97706]/40 p-2.5">
                        <div className="text-[10px] text-zinc-400">Overtime Logged</div>
                        <div className="flex items-end justify-between mt-0.5">
                          <div className="font-mono text-base font-bold text-[#FCD34D] tabular-nums">
                            +14.5h
                          </div>
                          <Sparkline data={[4, 8, 6, 12, 14]} tone="amber" width={36} height={18} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Terminal Footer */}
                <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#FCD34D]">
                    <Clock className="w-3 h-3" />
                    TARGET LAUNCH: 1 JANUARY 2027
                  </span>
                  {onOpenNexusPage ? (
                    <button
                      type="button"
                      onClick={onOpenNexusPage}
                      className="font-mono text-white hover:text-[#7DD3FC] cursor-pointer"
                    >
                      Open Full Simulator →
                    </button>
                  ) : (
                    <span className="font-mono text-zinc-300">KLY-NX-01 · PoE+</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Enclosure Angle Selector */}
      <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/15 bg-[#18181C]/90 backdrop-blur-sm">
        {ANGLE_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyAnglePreset(preset.id)}
            className={`px-2.5 py-1 rounded-lg font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
              anglePreset === preset.id
                ? 'bg-white text-[#111113] font-semibold'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}
