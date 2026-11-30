import { useState } from 'react';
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
        className={`${widthClass} py-3 px-4 rounded-2xl border text-center transition-all cursor-pointer ${
          isActive
            ? `${t.solid} shadow-sm`
            : darkBase
              ? 'bg-[#141416] text-white border-[#27272A] hover:border-[#6D28D9]'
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
            ? 'Ventures Group'
            : node.id === 'klyro'
              ? 'Hardware Brand'
              : node.id === 'nexus'
                ? 'Initial Device'
                : node.id === 'labs'
                  ? 'Hardware R&D'
                  : '6 Expansion Categories'}
        </div>
      </button>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left: Interactive Node Network Map */}
      <Tilt3DCard
        maxTilt={4}
        className="relative overflow-hidden lg:col-span-6 rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <GridCurtain variant="light" />
        <div className="relative z-10 h-full flex flex-col justify-between">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#52525B]">
            Ecosystem Topology · Select Node to Inspect
          </div>

          <div className="my-8 relative flex flex-col items-center gap-6">
            {/* Top Node: KLYRO */}
            {renderNodeButton('klyro', 'w-48')}

            {/* Middle Row: NEXUS - BVG - LABS */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 w-full items-center">
              {renderNodeButton('nexus')}
              {renderNodeButton('bvg', 'py-4', true)}
              {renderNodeButton('labs')}
            </div>

            {/* Bottom Node: FUTURE */}
            {renderNodeButton('future', 'w-52')}
          </div>

          <div className="text-[11px] font-mono text-[#52525B]">
            Structural hierarchy · Zero siloed hardware dependencies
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

            <div className="pt-4 border-t border-[#E2E2DF] space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#52525B]">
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

          <div className="pt-6 mt-6 border-t border-[#E2E2DF] flex items-center justify-between">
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
