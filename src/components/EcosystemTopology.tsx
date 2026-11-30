import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Tilt3DCard } from './Tilt3DCard';
import { GridCurtain, Sparkline } from './Ambient';
import { TONES, type ToneKey } from '../theme/tones';

interface TopologyNode {
  id: string;
  name: string;
  role: string;
  stage: string;
  tone: ToneKey;
  description: string;
  connections: string[];
  route: string;
}

const NODES: TopologyNode[] = [
  {
    id: 'bvg',
    name: 'Belvo Ventures Group',
    role: 'Core Venture Holding',
    stage: 'Parent Group · Institutional Capital',
    tone: 'violet',
    description:
      'Provides long-horizon capital, operational governance, and cross-industry enterprise distribution for KLYRO hardware initiatives.',
    connections: ['KLYRO Hardware', 'Enterprise Operations', 'Institutional Partners'],
    route: '/about',
  },
  {
    id: 'klyro',
    name: 'KLYRO',
    role: 'Parent Hardware Brand',
    stage: 'Active Multi-Category Platform',
    tone: 'sky',
    description:
      'Develops, integrates, and manufactures smart connected hardware across workplaces, education, security, mobility, consumer devices, and industrial IoT.',
    connections: ['KLYRO NEXUS', 'KLYRO LABS', 'KLYRO FUTURE'],
    route: '/products',
  },
  {
    id: 'nexus',
    name: 'KLYRO NEXUS',
    role: 'Flagship Entrance Hardware',
    stage: 'Under Development · Launch 1 Jan 2027',
    tone: 'amber',
    description:
      'Smart entrance tablet terminal unifying QR attendance, digital employee IDs, working hours telemetry, and centralised multi-branch governance.',
    connections: ['QR Technology', 'Digital Identity', 'Central HR Dashboard'],
    route: '/nexus',
  },
  {
    id: 'labs',
    name: 'KLYRO LABS',
    role: 'Innovation & Research',
    stage: 'Continuous Hardware R&D',
    tone: 'magenta',
    description:
      'Embedded engineering division building hardware experiments, edge biometric matching, GNSS telemetry modules, and IoT prototypes.',
    connections: ['Edge Biometrics', 'IoT Exploration', 'Device Prototypes'],
    route: '/labs',
  },
  {
    id: 'future',
    name: 'KLYRO FUTURE',
    role: 'Expansion Roadmap',
    stage: '6 Long-Term Hardware Verticals',
    tone: 'mint',
    description:
      'Structured release pipeline spanning Smart Workplace, Educational Hardware, Smart Security, Mobility, Consumer Electronics, and Industrial IoT.',
    connections: ['Concept Stage', 'Under Development', 'Coming Soon'],
    route: '/upcoming',
  },
];

interface EcosystemTopologyProps {
  onNavigate: (path: string) => void;
}

export function EcosystemTopology({ onNavigate }: EcosystemTopologyProps) {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>('klyro');
  const activeNode = NODES.find((n) => n.id === selectedId) ?? NODES[1];
  const activeTone = TONES[activeNode.tone];

  const renderNodeButton = (nodeId: string, widthClass = '', darkBase = false) => {
    const node = NODES.find((n) => n.id === nodeId)!;
    const t = TONES[node.tone];
    const isActive = selectedId === nodeId;
    return (
      <button
        type="button"
        onClick={() => setSelectedId(nodeId)}
        className={`relative z-10 ${widthClass} py-3 px-4 rounded-2xl border text-center transition-all cursor-pointer ${
          isActive
            ? `${t.solid} shadow-sm`
            : darkBase
              ? 'bg-[#121215] text-white border-[#27272A] hover:border-[#6D28D9]'
              : `${t.surface} text-[#111113] ${t.border} ${t.hoverBorder}`
        }`}
      >
        <div className="flex items-center justify-center gap-1.5">
          <span
            className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-white' : t.dot}`}
            aria-hidden="true"
          />
          <span className="font-display text-xs sm:text-sm font-bold tracking-tight">
            {node.id === 'bvg' ? 'BELVO' : node.id === 'future' ? 'KLYRO FUTURE' : node.name.replace('KLYRO ', '')}
          </span>
        </div>
        <div
          className={`text-[10px] mt-0.5 ${
            isActive ? 'text-white/90' : darkBase ? 'text-zinc-400' : 'text-[#52525B]'
          }`}
        >
          {node.id === 'bvg'
            ? 'Institutional Command'
            : node.id === 'klyro'
              ? 'KLYRO Cloud Mesh'
              : node.id === 'nexus'
                ? 'Edge Terminal'
                : node.id === 'labs'
                  ? 'R&D Prototypes'
                  : '6 Expansion Tracks'}
        </div>
      </button>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left: Animated SVG + CSS Hardware Architecture & Telemetry Packet Topology */}
      <Tilt3DCard
        maxTilt={4}
        className="relative overflow-hidden lg:col-span-6 rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <GridCurtain variant="light" />
        <div className="relative z-10 h-full flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="swiss-micro text-[#52525B]">
              Edge Hardware → KLYRO Cloud → Institutional Command
            </span>
          </div>

          <div className="my-8 relative flex flex-col items-center gap-7">
            {/* Animated SVG Telemetry Bus Lines & Flowing Packet Pulses */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 240"
              className="pointer-events-none absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
            >
              {/* Top KLYRO Cloud to Center BELVO Command */}
              <path
                d="M 200 42 L 200 112"
                fill="none"
                stroke={TONES.sky.hex}
                strokeWidth="1.5"
                strokeOpacity="0.45"
                strokeDasharray="6 6"
                className={prefersReduced ? '' : 'animate-topology-dash'}
              />
              {/* Bottom FUTURE to Center BELVO Command */}
              <path
                d="M 200 198 L 200 128"
                fill="none"
                stroke={TONES.mint.hex}
                strokeWidth="1.5"
                strokeOpacity="0.45"
                strokeDasharray="6 6"
                className={prefersReduced ? '' : 'animate-topology-dash'}
              />
              {/* Left NEXUS Edge to Center BELVO Command */}
              <path
                d="M 74 120 L 152 120"
                fill="none"
                stroke={TONES.amber.hex}
                strokeWidth="1.5"
                strokeOpacity="0.5"
                strokeDasharray="6 6"
                className={prefersReduced ? '' : 'animate-topology-dash'}
              />
              {/* Right LABS R&D to Center BELVO Command */}
              <path
                d="M 326 120 L 248 120"
                fill="none"
                stroke={TONES.magenta.hex}
                strokeWidth="1.5"
                strokeOpacity="0.5"
                strokeDasharray="6 6"
                className={prefersReduced ? '' : 'animate-topology-dash'}
              />
              {/* Cross-Mesh Links */}
              <path
                d="M 180 42 C 110 56, 86 80, 74 102"
                fill="none"
                stroke={TONES.violet.hex}
                strokeWidth="1.25"
                strokeOpacity="0.35"
                strokeDasharray="5 7"
                className={prefersReduced ? '' : 'animate-topology-dash'}
              />
              <path
                d="M 220 42 C 290 56, 314 80, 326 102"
                fill="none"
                stroke={TONES.coral.hex}
                strokeWidth="1.25"
                strokeOpacity="0.35"
                strokeDasharray="5 7"
                className={prefersReduced ? '' : 'animate-topology-dash'}
              />
            </svg>

            {/* Top Node: KLYRO */}
            {renderNodeButton('klyro', 'w-48')}

            {/* Middle Row: NEXUS - BELVO - LABS */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 w-full items-center">
              {renderNodeButton('nexus')}
              {renderNodeButton('bvg', 'py-4', true)}
              {renderNodeButton('labs')}
            </div>

            {/* Bottom Node: FUTURE */}
            {renderNodeButton('future', 'w-52')}
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[#52525B] pt-3 border-t border-black/10">
            <span>Structural hierarchy · Zero siloed hardware</span>
            <span className="text-[#059669]">API MESH ACTIVE</span>
          </div>
        </div>
      </Tilt3DCard>

      {/* Right: Live Node Inspector */}
      <Tilt3DCard
        maxTilt={4}
        className="lg:col-span-6 rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8 overflow-hidden"
      >
        <div className="h-full flex flex-col justify-between">
          <div className="space-y-4">
            <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${activeTone.railGradient}`} />
            <div className="flex items-center justify-between gap-4">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-md border font-mono text-[11px] uppercase tracking-[0.12em] font-medium ${activeTone.pastel}`}
              >
                {activeNode.role}
              </span>
              <span className="font-mono text-xs text-[#52525B]">{activeNode.stage}</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-3xl font-bold text-[#111113]">
                {activeNode.name}
              </h3>
              <Sparkline
                data={[28, 36, 44, 58, 72, 88]}
                tone={activeNode.tone}
                mode="bars"
                width={64}
                height={24}
              />
            </div>

            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              {activeNode.description}
            </p>

            <div className="pt-4 border-t border-black/10 space-y-2">
              <div className="swiss-micro text-[#52525B]">
                Connected Systems
              </div>
              <div className="flex flex-wrap gap-2">
                {activeNode.connections.map((conn, idx) => (
                  <span key={conn} className="text-xs font-medium text-[#111113]">
                    {idx > 0 && <span className="text-[#A1A1AA] mr-2">·</span>}
                    {conn}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-black/10 flex items-center justify-between">
            <span className="text-xs text-[#52525B]">Navigate directly to division</span>
            <button
              type="button"
              onClick={() => onNavigate(activeNode.route)}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${activeTone.ink} hover:opacity-80 cursor-pointer`}
            >
              <span>Open {activeNode.name}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </Tilt3DCard>
    </div>
  );
}
