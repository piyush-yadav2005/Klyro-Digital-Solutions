import { useEffect, useState, useRef, type MouseEvent } from 'react';
import { useReducedMotion } from 'framer-motion';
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
  'mobility-beacon': 'KLY-MOB-T2',
  'workplace-hub': 'KLY-RM-M1',
  'classroom-display': 'KLY-EDU-E1',
  'security-lock': 'KLY-SEC-X1',
  'consumer-frame': 'KLY-DSK-C1',
  'iot-sensor': 'KLY-IOT-M4',
};

const VARIANT_IMAGES: Record<HardwareVisualVariant, { src: string; alt: string }> = {
  'nexus-terminal': {
    src: '/src/assets/images/klyro_nexus_human_1796826168102.jpg',
    alt: 'Employee presenting mobile QR pass to the wall-mounted KLYRO NEXUS smart entrance terminal beside a glass office door',
  },
  'qr-gate': {
    src: '/src/assets/images/klyro_qr_gate_human_1796826169131.jpg',
    alt: 'Visitor scanning a mobile QR pass over the brushed stainless KLYRO Gate QR-200 speed-gate optical reader',
  },
  'digital-id': {
    src: '/src/assets/images/klyro_digital_id_single_1796826206007.jpg',
    alt: 'Person tapping an unbranded matte NFC credential card against a smartphone over a warm oak office desk',
  },
  'biometric-node': {
    src: '/src/assets/images/klyro_bioedge_human_1796826170759.jpg',
    alt: 'User touching the illuminated optical glass biometric sensor on a slim wall-mounted KLYRO BioEdge S1 corridor unit',
  },
  'gps-tracker': {
    src: '/src/assets/images/klyro_gps_tracker_human_1796826168252.jpg',
    alt: 'Technician mounting the compact finned matte-black KLYRO TransitTrack G4 GNSS unit onto an under-dash steel bracket',
  },
  'mobility-beacon': {
    src: '/src/assets/images/klyro_mobility_v2_1796828013979.jpg',
    alt: 'Installer plugging an automotive harness connector into a matte-black GNSS hub near a commercial shuttle cab pillar',
  },
  'workplace-hub': {
    src: '/src/assets/images/klyro_workplace_v2_1796828019257.jpg',
    alt: 'Employee tapping a slim glass wall room scheduler tablet with green status edge outside a frosted meeting room',
  },
  'classroom-display': {
    src: '/src/assets/images/klyro_classroom_v2_1796827988268.jpg',
    alt: 'Student holding a mobile QR code beside a matte wall-mounted classroom check-in terminal next to an oak lecture door',
  },
  'security-lock': {
    src: '/src/assets/images/klyro_security_v2_1796827989361.jpg',
    alt: 'Person gripping brushed steel handle while unlocking an obsidian biometric smart door lock on a walnut office door',
  },
  'consumer-frame': {
    src: '/src/assets/images/klyro_consumer_v2_1796828016524.jpg',
    alt: 'Hand turning the brushed aluminum rotary dial on an angled smart desk companion display next to a coffee mug',
  },
  'iot-sensor': {
    src: '/src/assets/images/klyro_iot_v2_1796828017483.jpg',
    alt: 'Technician plugging a blue Cat6 patch cable into an aluminum dual-antenna DIN-rail IoT gateway inside a steel control cabinet',
  },
};

export function HardwareVisual({
  variant,
  name = 'KLYRO',
  compact = false,
  modelCode,
  status,
}: HardwareVisualProps) {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoverTilt, setHoverTilt] = useState({ rx: 0, ry: 0 });
  const [sheen, setSheen] = useState({ x: 50, y: 50, opacity: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const heightClass = compact ? 'h-56' : 'h-72 sm:h-80';
  const sku = modelCode ?? DEFAULT_MODEL_CODES[variant] ?? 'KLY-HW-01';
  const imageMeta = VARIANT_IMAGES[variant];
  const showPhoto = Boolean(imageMeta) && !imgFailed;

  useEffect(() => {
    setImgFailed(false);
  }, [variant]);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setHoverTilt({
      rx: Number(((0.5 - py) * 10).toFixed(2)),
      ry: Number(((px - 0.5) * 12).toFixed(2)),
    });
    setSheen({ x: px * 100, y: py * 100, opacity: 1 });
  }

  function handleMouseLeave() {
    setHoverTilt({ rx: 0, ry: 0 });
    setSheen((prev) => ({ ...prev, opacity: 0 }));
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1100px' }}
      className={`group relative w-full ${heightClass} rounded-2xl bg-[#F7F7F5] ${
        showPhoto ? '' : 'cad-blueprint-grid'
      } border border-[#E2E2DF] p-4 flex flex-col justify-between overflow-hidden select-none`}
    >
      {/* Photorealistic Studio Hardware Render */}
      {showPhoto && imageMeta && (
        <>
          <img
            key={imageMeta.src}
            src={imageMeta.src}
            alt={imageMeta.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            style={
              prefersReduced
                ? undefined
                : {
                    transform: `rotateX(${(hoverTilt.rx * 0.25).toFixed(2)}deg) rotateY(${(
                      hoverTilt.ry * 0.25
                    ).toFixed(2)}deg) scale(${hoverTilt.rx !== 0 || hoverTilt.ry !== 0 ? 1.03 : 1})`,
                  }
            }
          />
          {/* Subtle top & bottom gradient scrims for guaranteed badge/caption contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#111113]/45 via-[#111113]/15 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111113]/80 via-[#111113]/35 to-transparent"
          />
        </>
      )}

      {/* Dynamic Glass Specular Sheen */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200 z-20"
          style={{
            opacity: sheen.opacity,
            background: `radial-gradient(320px circle at ${sheen.x}% ${sheen.y}%, rgba(255,255,255,0.38), rgba(29,78,216,0.06) 42%, transparent 72%)`,
          }}
        />
      )}

      {/* Top CAD Stage Header: JetBrains Mono SKU & Lifecycle Badge */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 rounded bg-white/95 backdrop-blur-sm border border-[#E2E2DF] text-[#111113] font-medium shadow-xs">
          {sku}
        </span>
        {status ? (
          <StatusIndicator status={status} />
        ) : (
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 rounded bg-white/90 backdrop-blur-sm border border-[#E2E2DF] text-[#52525B] shadow-xs">
            CAD // HW-STAGE
          </span>
        )}
      </div>

      {/* Center Interactive Fallback: Animated Isometric 3D Prototype if image fails */}
      {showPhoto ? (
        <div className="flex-1" aria-hidden="true" />
      ) : (
        <div
          className="relative z-10 flex-1 flex items-center justify-center my-2 transition-transform duration-200 ease-out will-change-transform"
          style={
            prefersReduced
              ? undefined
              : {
                  transform: `rotateX(${hoverTilt.rx}deg) rotateY(${hoverTilt.ry}deg)`,
                  transformStyle: 'preserve-3d',
                }
          }
        >
        {/* Smart Workplace / NEXUS / Classroom Display */}
        {(variant === 'nexus-terminal' || variant === 'workplace-hub' || variant === 'classroom-display') && (
          <div
            style={{
              transform: 'rotateX(11deg) rotateY(-14deg)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-52 h-32 rounded-2xl bg-gradient-to-br from-[#F4F4F5] via-[#D4D4D8] to-[#9CA3AF] p-[4px] shadow-[10px_18px_30px_rgba(17,17,19,0.2)] border border-white/85"
          >
            <div className="w-full h-full rounded-[12px] bg-[#121215] p-3 flex flex-col justify-between border border-[#27272A] relative overflow-hidden">
              {/* Animated Status LED Bar */}
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-1.5">
                  <span className="animate-led-breathe w-6 h-1.5 rounded-full bg-[#059669] shadow-[0_0_8px_#059669]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                </div>
                <span className="font-mono text-[8px] tracking-[0.16em] text-zinc-400 uppercase">
                  {variant === 'classroom-display'
                    ? 'CLASS HUB'
                    : variant === 'workplace-hub'
                      ? 'ROOM SLATE'
                      : 'NEXUS CORE'}
                </span>
              </div>

              <div className="flex items-center gap-2.5 relative z-10">
                <div className="relative w-10 h-10 rounded-lg bg-white p-1.5 grid grid-cols-3 gap-0.5 shrink-0 overflow-hidden">
                  <span className="bg-[#111113] rounded-[1px]" />
                  <span className="bg-transparent" />
                  <span className="bg-[#111113] rounded-[1px]" />
                  <span className="bg-[#111113] rounded-[1px]" />
                  <span className="bg-[#1D4ED8] rounded-[1px]" />
                  <span className="bg-[#111113] rounded-[1px]" />
                  <span className="bg-transparent" />
                  <span className="bg-[#111113] rounded-[1px]" />
                  <span className="bg-[#111113] rounded-[1px]" />
                  <div
                    aria-hidden="true"
                    className="animate-scan-sweep-y absolute inset-x-0.5 top-1/2 h-[1.5px] bg-[#0284C7]"
                  />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="h-1.5 w-full rounded-full bg-zinc-700" />
                  <div className="h-1.5 w-3/4 rounded-full bg-[#6D28D9]" />
                  <div className="h-1 w-1/2 rounded-full bg-zinc-700" />
                </div>
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono text-zinc-400 relative z-10">
                <span>PoE+ WALL MOUNT</span>
                <span className="text-[#FCD34D]">ACTIVE</span>
              </div>
            </div>
          </div>
        )}

        {/* QR-Based Tech: 3D Optical Scanner Prism with Animated Laser Scan Plane */}
        {variant === 'qr-gate' && (
          <div
            style={{
              transform: 'rotateX(12deg) rotateY(14deg)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-32 h-36 flex flex-col items-center justify-end"
          >
            <div className="w-30 h-21 rounded-xl bg-gradient-to-br from-[#FFFFFF] via-[#E4E4E7] to-[#9CA3AF] p-[3px] shadow-xl border border-white">
              <div className="w-full h-full rounded-[9px] bg-[#121215] flex flex-col items-center justify-center relative overflow-hidden">
                {/* Isometric Prism Chamber */}
                <div className="w-16 h-10 rounded border border-white/10 bg-[#18181C] flex items-center justify-center relative overflow-hidden">
                  <div className="animate-scan-sweep-y w-14 h-[2px] bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
                </div>
                <span className="font-mono text-[8px] tracking-[0.14em] text-zinc-400 mt-1.5">
                  OPTICAL PRISM
                </span>
              </div>
            </div>
            <div className="w-12 h-9 bg-gradient-to-b from-[#D4D4D8] to-[#9CA3AF] border-x border-[#9CA3AF]" />
            <div className="w-28 h-3 rounded-md bg-[#121215] shadow-lg border border-white/10" />
          </div>
        )}

        {/* Digital Identity: Floating Smart Credential Card with Animated NFC Concentric Wave Rings */}
        {variant === 'digital-id' && (
          <div
            style={{
              transform: 'rotateX(10deg) rotateY(-16deg)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-52 h-32 flex items-center justify-center"
          >
            {/* Concentric NFC Wave Rings Behind Card */}
            <div
              aria-hidden="true"
              className="animate-nfc-wave absolute w-24 h-24 rounded-full border border-[#0284C7]/60 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="animate-nfc-wave absolute w-24 h-24 rounded-full border border-[#6D28D9]/50 pointer-events-none"
              style={{ animationDelay: '1.3s' }}
            />

            <div
              style={{ transform: 'translateZ(-12px) translate(10px, 8px)' }}
              className="absolute inset-0 rounded-2xl bg-[#121215] border border-[#27272A]"
            />
            <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-[#FFFFFF]/95 via-[#F4F4F5]/95 to-[#E4E4E7]/95 backdrop-blur-sm border border-[#D4D4D8] p-4 flex flex-col justify-between shadow-xl">
              <div className="flex items-center justify-between">
                <span className="font-display text-[11px] font-bold tracking-[0.2em] text-[#111113]">
                  KLYRO ID
                </span>
                <div className="w-6 h-4 rounded-[3px] bg-gradient-to-br from-[#FCD34D] to-[#D97706] border border-[#B45309]/40" />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <div className="font-mono text-[9px] text-[#52525B]">NFC + QR PASS</div>
                  <div className="font-mono text-[11px] font-semibold text-[#111113] tabular-nums">
                    BVG-8842
                  </div>
                </div>
                <div className="w-8 h-8 rounded bg-[#111113] p-1 grid grid-cols-2 gap-0.5">
                  <span className="bg-white" />
                  <span className="bg-[#0284C7]" />
                  <span className="bg-[#6D28D9]" />
                  <span className="bg-white" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Biometric Tech: Multi-Ring Optical & Facial Recognition Sensor Aperture */}
        {variant === 'biometric-node' && (
          <div
            style={{
              transform: 'rotateX(8deg) rotateY(12deg)',
              transformStyle: 'preserve-3d',
            }}
            className="w-30 h-38 rounded-2xl bg-gradient-to-br from-[#E4E4E7] via-[#D4D4D8] to-[#9CA3AF] p-[4px] shadow-[10px_16px_28px_rgba(17,17,19,0.22)] border border-white"
          >
            <div className="w-full h-full rounded-[12px] bg-[#121215] p-3 flex flex-col items-center justify-between">
              <span className="font-mono text-[8px] tracking-[0.14em] text-zinc-400">BIO-EDGE</span>
              {/* Multi-Ring Rotating Calibration Aperture */}
              <div className="relative w-14 h-14 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="animate-aperture-spin absolute inset-0 rounded-full border border-dashed border-[#059669]/80"
                />
                <div
                  aria-hidden="true"
                  className="animate-aperture-spin-rev absolute inset-1.5 rounded-full border border-dotted border-[#38BDF8]/80"
                />
                <div className="w-7 h-7 rounded-full border border-[#6D28D9] bg-[#09090B] flex items-center justify-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
                </div>
              </div>
              <div className="w-12 h-5 rounded-md border border-zinc-700 bg-zinc-900 flex items-center justify-center">
                <span className="animate-led-breathe w-7 h-[2px] bg-[#059669]" />
              </div>
            </div>
          </div>
        )}

        {/* GPS & Tracking / Mobility Hardware: 3D Fleet Telemetry Beacon with Pulsing Orbital Radar Waves */}
        {(variant === 'gps-tracker' || variant === 'mobility-beacon') && (
          <div
            style={{
              transform: 'rotateX(14deg) rotateY(-12deg)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-44 h-28 rounded-xl bg-[#121215] border border-[#27272A] p-3.5 shadow-[10px_18px_28px_rgba(17,17,19,0.25)] flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="relative w-9 h-9 rounded-lg bg-[#E4E4E7] border border-white/70 flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="animate-nfc-wave absolute inset-0 rounded-full border border-[#D97706]/80 pointer-events-none"
                />
                <span
                  aria-hidden="true"
                  className="animate-nfc-wave absolute inset-0 rounded-full border border-[#059669]/60 pointer-events-none"
                  style={{ animationDelay: '1.2s' }}
                />
                <span className="relative z-10 w-2.5 h-2.5 rounded-full bg-[#059669]" />
              </div>
              <div className="space-y-1 text-right font-mono text-[8px] text-zinc-400">
                <div>GNSS + NAVIC</div>
                <div className="text-[#FCD34D]">ORBITAL SYNC</div>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-1 pt-2 border-t border-white/10">
              {Array.from({ length: 6 }).map((_, idx) => (
                <span key={idx} className="h-3 rounded-xs bg-[#27272A]" />
              ))}
            </div>
          </div>
        )}

        {/* Security Lock */}
        {variant === 'security-lock' && (
          <div
            style={{
              transform: 'rotateX(8deg) rotateY(-12deg)',
              transformStyle: 'preserve-3d',
            }}
            className="w-22 h-38 rounded-2xl bg-gradient-to-b from-[#27272A] to-[#121215] p-3 border border-[#3F3F46] shadow-2xl flex flex-col items-center justify-between"
          >
            <div className="grid grid-cols-3 gap-1 w-full pt-1">
              {Array.from({ length: 6 }).map((_, idx) => (
                <span key={idx} className="h-1.5 rounded-full bg-zinc-600" />
              ))}
            </div>
            <div className="w-full h-3 rounded-r-full bg-gradient-to-r from-[#D4D4D8] to-[#9CA3AF] translate-x-4 shadow" />
            <span className="animate-led-breathe w-6 h-1.5 rounded-full bg-[#6D28D9]" />
          </div>
        )}

        {/* Consumer Frame */}
        {variant === 'consumer-frame' && (
          <div
            style={{
              transform: 'rotateX(10deg) rotateY(10deg)',
              transformStyle: 'preserve-3d',
            }}
            className="w-44 h-28 rounded-2xl bg-gradient-to-br from-[#FFFFFF] via-[#F4F4F5] to-[#D4D4D8] p-3 border border-white shadow-xl flex items-center gap-3"
          >
            <div className="flex-1 h-full rounded-lg bg-[#121215] p-2.5 flex flex-col justify-between">
              <span className="font-mono text-[8px] text-zinc-400">DESK SLATE</span>
              <span className="font-mono text-sm font-semibold text-white tabular-nums">10:42</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D4D4D8] to-[#9CA3AF] border border-white shadow-inner flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D97706] -translate-y-2" />
            </div>
          </div>
        )}

        {/* Industrial & IoT: DIN-rail Edge Controller Module with Animated Circuit Trace Pulses */}
        {variant === 'iot-sensor' && (
          <div
            style={{
              transform: 'rotateX(10deg) rotateY(-12deg)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-40 h-28 rounded-xl bg-gradient-to-b from-[#E4E4E7] to-[#D4D4D8] border border-[#9CA3AF] p-3 shadow-xl flex flex-col justify-between"
          >
            <div className="absolute -top-6 right-4 w-2 h-6 rounded-t-full bg-[#121215]" />
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] font-semibold text-[#111113]">DIN-IOT</span>
              <span className="animate-led-breathe w-2.5 h-2.5 rounded-full bg-[#059669]" />
            </div>
            {/* Animated Circuit Trace Buses */}
            <div className="space-y-1.5">
              <div className="relative h-1.5 w-full bg-[#121215]/15 rounded overflow-hidden">
                <span className="animate-circuit-pulse absolute inset-y-0 left-0 w-10 rounded bg-[#059669]" />
              </div>
              <div className="relative h-1.5 w-full bg-[#121215]/15 rounded overflow-hidden">
                <span
                  className="animate-circuit-pulse absolute inset-y-0 left-0 w-10 rounded bg-[#0284C7]"
                  style={{ animationDelay: '0.9s' }}
                />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {Array.from({ length: 4 }).map((_, idx) => (
                <span key={idx} className="h-2.5 rounded-xs bg-[#121215]" />
              ))}
            </div>
          </div>
        )}
        </div>
      )}

      {/* Bottom CAD Spec Caption */}
      <div
        className={`relative z-10 flex items-center justify-between text-[10px] font-mono pt-2 border-t ${
          showPhoto
            ? 'text-zinc-200 border-white/20'
            : 'text-[#52525B] border-[#E2E2DF]/80'
        }`}
      >
        <span
          className={`truncate max-w-[68%] font-medium ${
            showPhoto ? 'text-white' : 'text-[#111113]'
          }`}
        >
          {name}
        </span>
        <span>REV 2.4</span>
      </div>
    </div>
  );
}
