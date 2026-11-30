import type { DevelopmentStatus, HardwareVisualVariant } from '../types/klyro';
import { StatusIndicator } from './StatusIndicator';

interface HardwareVisualProps {
  variant: HardwareVisualVariant;
  name?: string;
  compact?: boolean;
  modelCode?: string;
  status?: DevelopmentStatus;
}

const DEFAULT_MODEL_CODES: Record<HardwareVisualVariant, string> = {
  'nexus-terminal': 'KLY-NX-01',
  'qr-gate': 'KLY-QR-200',
  'digital-id': 'KLY-ID-100',
  'biometric-node': 'KLY-BIO-S1',
  'gps-tracker': 'KLY-GPS-G4',
  'workplace-hub': 'KLY-RM-M1',
  'classroom-display': 'KLY-EDU-E1',
  'security-lock': 'KLY-SEC-X1',
  'consumer-frame': 'KLY-DSK-C1',
  'iot-sensor': 'KLY-IOT-M4',
};

export function HardwareVisual({
  variant,
  name = 'KLYRO',
  compact = false,
  modelCode,
  status,
}: HardwareVisualProps) {
  const heightClass = compact ? 'h-56' : 'h-72 sm:h-80';
  const sku = modelCode ?? DEFAULT_MODEL_CODES[variant] ?? 'KLY-HW-01';

  return (
    <div
      style={{ perspective: '1100px' }}
      className={`relative w-full ${heightClass} rounded-2xl bg-[#F7F7F5] cad-blueprint-grid border border-[#E2E2DF] p-4 flex flex-col justify-between overflow-hidden select-none`}
    >
      {/* Top CAD Stage Header: SKU Model Code & Optional Status */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 rounded bg-white border border-[#E2E2DF] text-[#111113] font-medium">
          {sku}
        </span>
        {status ? (
          <StatusIndicator status={status} />
        ) : (
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#52525B]">
            CAD // HW-STAGE
          </span>
        )}
      </div>

      {/* Center 3D Geometric Hardware Silhouette */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-2">
        {(variant === 'nexus-terminal' || variant === 'workplace-hub' || variant === 'classroom-display') && (
          <div
            style={{
              transform: 'rotateX(10deg) rotateY(-14deg)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-52 h-32 rounded-2xl bg-gradient-to-br from-[#E4E4E7] via-[#D4D4D8] to-[#A1A1AA] p-[4px] shadow-[10px_18px_30px_rgba(17,17,19,0.18)] border border-white/80"
          >
            <div className="w-full h-full rounded-[12px] bg-[#141416] p-3 flex flex-col justify-between border border-[#27272A]">
              <div className="flex items-center justify-between">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                <span className="font-mono text-[8px] tracking-[0.16em] text-zinc-400 uppercase">
                  {variant === 'classroom-display' ? 'CLASS HUB' : variant === 'workplace-hub' ? 'ROOM SLATE' : 'NEXUS CORE'}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-lg bg-white p-1.5 grid grid-cols-3 gap-0.5 shrink-0">
                  <span className="bg-[#111113] rounded-[1px]" />
                  <span className="bg-transparent" />
                  <span className="bg-[#111113] rounded-[1px]" />
                  <span className="bg-[#111113] rounded-[1px]" />
                  <span className="bg-[#1D4ED8] rounded-[1px]" />
                  <span className="bg-[#111113] rounded-[1px]" />
                  <span className="bg-transparent" />
                  <span className="bg-[#111113] rounded-[1px]" />
                  <span className="bg-[#111113] rounded-[1px]" />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="h-1.5 w-full rounded-full bg-zinc-700" />
                  <div className="h-1.5 w-3/4 rounded-full bg-[#1D4ED8]" />
                  <div className="h-1 w-1/2 rounded-full bg-zinc-700" />
                </div>
              </div>
              <div className="flex items-center justify-between text-[8px] font-mono text-zinc-500">
                <span>PoE+</span>
                <span className="text-[#D97706]">ACTIVE</span>
              </div>
            </div>
          </div>
        )}

        {variant === 'qr-gate' && (
          <div
            style={{
              transform: 'rotateX(12deg) rotateY(14deg)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-32 h-36 flex flex-col items-center justify-end"
          >
            {/* Angled Optical Scanner Prism Head */}
            <div className="w-28 h-20 rounded-xl bg-gradient-to-br from-[#FFFFFF] via-[#E4E4E7] to-[#A1A1AA] p-[3px] shadow-xl border border-white">
              <div className="w-full h-full rounded-[9px] bg-[#141416] flex flex-col items-center justify-center relative overflow-hidden">
                <div className="w-14 h-[2px] bg-[#1D4ED8] shadow-[0_0_8px_#1D4ED8]" />
                <span className="font-mono text-[8px] tracking-[0.14em] text-zinc-400 mt-2">
                  OPTICAL PRISM
                </span>
              </div>
            </div>
            {/* Pedestal Base */}
            <div className="w-14 h-10 bg-gradient-to-b from-[#D4D4D8] to-[#A1A1AA] border-x border-[#A1A1AA]" />
            <div className="w-28 h-3 rounded-md bg-[#141416] shadow-lg" />
          </div>
        )}

        {variant === 'digital-id' && (
          <div
            style={{
              transform: 'rotateX(10deg) rotateY(-16deg)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-52 h-32"
          >
            {/* Back Shadow Credential Card */}
            <div
              style={{ transform: 'translateZ(-12px) translate(10px, 8px)' }}
              className="absolute inset-0 rounded-2xl bg-[#141416] border border-[#27272A]"
            />
            {/* Front Brushed Titanium Smart Pass */}
            <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-[#FFFFFF] via-[#F4F4F5] to-[#E4E4E7] border border-[#D4D4D8] p-4 flex flex-col justify-between shadow-xl">
              <div className="flex items-center justify-between">
                <span className="font-display text-[11px] font-bold tracking-[0.2em] text-[#111113]">
                  KLYRO ID
                </span>
                {/* Gold/Brass Contact Chip */}
                <div className="w-6 h-4 rounded-[3px] bg-gradient-to-br from-[#FCD34D] to-[#D97706] border border-[#B45309]/40" />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <div className="font-mono text-[9px] text-[#52525B]">CREDENTIAL</div>
                  <div className="font-mono text-[11px] font-semibold text-[#111113] tabular-nums">
                    BVG-8842
                  </div>
                </div>
                <div className="w-8 h-8 rounded bg-[#111113] p-1 grid grid-cols-2 gap-0.5">
                  <span className="bg-white" />
                  <span className="bg-[#1D4ED8]" />
                  <span className="bg-[#1D4ED8]" />
                  <span className="bg-white" />
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'biometric-node' && (
          <div
            style={{
              transform: 'rotateX(8deg) rotateY(12deg)',
              transformStyle: 'preserve-3d',
            }}
            className="w-28 h-36 rounded-2xl bg-gradient-to-br from-[#E4E4E7] via-[#D4D4D8] to-[#A1A1AA] p-[4px] shadow-[10px_16px_28px_rgba(17,17,19,0.2)] border border-white"
          >
            <div className="w-full h-full rounded-[12px] bg-[#141416] p-3 flex flex-col items-center justify-between">
              <span className="font-mono text-[8px] tracking-[0.14em] text-zinc-400">BIO-EDGE</span>
              {/* Dual Optical Lens Ring */}
              <div className="w-12 h-12 rounded-full border-2 border-[#3F3F46] bg-[#09090B] flex items-center justify-center relative">
                <div className="w-6 h-6 rounded-full border border-[#1D4ED8] bg-[#141416] flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-[#1D4ED8]" />
                </div>
              </div>
              {/* Capacitive Fingerprint Pad */}
              <div className="w-12 h-5 rounded-md border border-zinc-700 bg-zinc-900 flex items-center justify-center">
                <span className="w-6 h-[2px] bg-[#059669]" />
              </div>
            </div>
          </div>
        )}

        {variant === 'gps-tracker' && (
          <div
            style={{
              transform: 'rotateX(14deg) rotateY(-12deg)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-44 h-28 rounded-xl bg-[#141416] border border-[#27272A] p-3.5 shadow-[10px_18px_28px_rgba(17,17,19,0.25)] flex flex-col justify-between"
          >
            {/* Ceramic GNSS Dome Antenna */}
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-lg bg-[#E4E4E7] border border-white/60 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#059669]" />
              </div>
              <div className="space-y-1 text-right font-mono text-[8px] text-zinc-400">
                <div>GNSS + NAVIC</div>
                <div className="text-[#D97706]">5S TELEMETRY</div>
              </div>
            </div>
            {/* Ribbed Aluminum Chassis Fins */}
            <div className="grid grid-cols-6 gap-1 pt-2 border-t border-white/10">
              {Array.from({ length: 6 }).map((_, idx) => (
                <span key={idx} className="h-3 rounded-xs bg-[#27272A]" />
              ))}
            </div>
          </div>
        )}

        {variant === 'security-lock' && (
          <div
            style={{
              transform: 'rotateX(8deg) rotateY(-12deg)',
              transformStyle: 'preserve-3d',
            }}
            className="w-20 h-38 rounded-2xl bg-gradient-to-b from-[#27272A] to-[#141416] p-3 border border-[#3F3F46] shadow-2xl flex flex-col items-center justify-between"
          >
            <div className="grid grid-cols-3 gap-1 w-full pt-1">
              {Array.from({ length: 6 }).map((_, idx) => (
                <span key={idx} className="h-1.5 rounded-full bg-zinc-600" />
              ))}
            </div>
            <div className="w-full h-3 rounded-r-full bg-gradient-to-r from-[#D4D4D8] to-[#A1A1AA] translate-x-4 shadow" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8]" />
          </div>
        )}

        {variant === 'consumer-frame' && (
          <div
            style={{
              transform: 'rotateX(10deg) rotateY(10deg)',
              transformStyle: 'preserve-3d',
            }}
            className="w-44 h-28 rounded-2xl bg-gradient-to-br from-[#FFFFFF] via-[#F4F4F5] to-[#D4D4D8] p-3 border border-white shadow-xl flex items-center gap-3"
          >
            <div className="flex-1 h-full rounded-lg bg-[#141416] p-2.5 flex flex-col justify-between">
              <span className="font-mono text-[8px] text-zinc-400">DESK SLATE</span>
              <span className="font-mono text-sm font-semibold text-white tabular-nums">10:42</span>
            </div>
            {/* Braun-inspired Tactile Rotary Dial */}
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D4D4D8] to-[#A1A1AA] border border-white shadow-inner flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D97706] -translate-y-2" />
            </div>
          </div>
        )}

        {variant === 'iot-sensor' && (
          <div
            style={{
              transform: 'rotateX(10deg) rotateY(-12deg)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-36 h-28 rounded-xl bg-gradient-to-b from-[#E4E4E7] to-[#D4D4D8] border border-[#A1A1AA] p-3 shadow-xl flex flex-col justify-between"
          >
            {/* LoRaWAN Stub Antenna */}
            <div className="absolute -top-6 right-4 w-2 h-6 rounded-t-full bg-[#141416]" />
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] font-semibold text-[#111113]">DIN-IOT</span>
              <span className="w-2 h-2 rounded-full bg-[#059669]" />
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-full bg-[#141416]/20 rounded" />
              <div className="h-1.5 w-full bg-[#141416]/20 rounded" />
            </div>
            <div className="grid grid-cols-4 gap-1">
              {Array.from({ length: 4 }).map((_, idx) => (
                <span key={idx} className="h-2.5 rounded-xs bg-[#141416]" />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom CAD Spec Caption */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#52525B] pt-2 border-t border-[#E2E2DF]/80">
        <span className="truncate max-w-[68%] text-[#111113] font-medium">{name}</span>
        <span>REV 2.4</span>
      </div>
    </div>
  );
}
