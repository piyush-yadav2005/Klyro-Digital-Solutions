import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Tilt3DCard } from './Tilt3DCard';

interface TopologyNode {
  id: string;
  name: string;
  role: string;
  stage: string;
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left: Interactive Node Network Map */}
      <Tilt3DCard
        maxTilt={4}
        className="lg:col-span-6 rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <div className="h-full flex flex-col justify-between relative">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#52525B]">
            Ecosystem Topology · Select Node to Inspect
          </div>

          <div className="my-8 relative flex flex-col items-center gap-6">
            {/* Top Node: KLYRO */}
            <button
              type="button"
              onClick={() => setSelectedId('klyro')}
              className={`w-44 py-3 px-4 rounded-2xl border text-center transition-all cursor-pointer ${
                selectedId === 'klyro'
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-sm'
                  : 'bg-[#F7F7F5] text-[#111113] border-[#E2E2DF] hover:border-[#1D4ED8]/50'
              }`}
            >
              <div className="font-display text-sm font-bold">KLYRO</div>
              <div
                className={`text-[11px] mt-0.5 ${
                  selectedId === 'klyro' ? 'text-blue-100' : 'text-[#52525B]'
                }`}
              >
                Hardware Brand
              </div>
            </button>

            {/* Middle Row: NEXUS - BVG - LABS */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 w-full items-center">
              <button
                type="button"
                onClick={() => setSelectedId('nexus')}
                className={`py-3 px-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  selectedId === 'nexus'
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-sm'
                    : 'bg-[#F7F7F5] text-[#111113] border-[#E2E2DF] hover:border-[#1D4ED8]/50'
                }`}
              >
                <div className="font-display text-xs font-bold">NEXUS</div>
                <div
                  className={`text-[10px] mt-0.5 ${
                    selectedId === 'nexus' ? 'text-blue-100' : 'text-[#52525B]'
                  }`}
                >
                  Initial Device
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedId('bvg')}
                className={`py-4 px-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  selectedId === 'bvg'
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-sm'
                    : 'bg-[#141416] text-white border-[#27272A] hover:border-[#1D4ED8]'
                }`}
              >
                <div className="font-display text-xs font-bold tracking-wider">BELVO</div>
                <div
                  className={`text-[10px] mt-0.5 ${
                    selectedId === 'bvg' ? 'text-blue-100' : 'text-zinc-400'
                  }`}
                >
                  Ventures Group
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedId('labs')}
                className={`py-3 px-3 rounded-2xl border text-center transition-all cursor-pointer ${
                  selectedId === 'labs'
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-sm'
                    : 'bg-[#F7F7F5] text-[#111113] border-[#E2E2DF] hover:border-[#1D4ED8]/50'
                }`}
              >
                <div className="font-display text-xs font-bold">LABS</div>
                <div
                  className={`text-[10px] mt-0.5 ${
                    selectedId === 'labs' ? 'text-blue-100' : 'text-[#52525B]'
                  }`}
                >
                  Hardware R&D
                </div>
              </button>
            </div>

            {/* Bottom Node: FUTURE */}
            <button
              type="button"
              onClick={() => setSelectedId('future')}
              className={`w-48 py-3 px-4 rounded-2xl border text-center transition-all cursor-pointer ${
                selectedId === 'future'
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-sm'
                  : 'bg-[#F7F7F5] text-[#111113] border-[#E2E2DF] hover:border-[#1D4ED8]/50'
              }`}
            >
              <div className="font-display text-sm font-bold">KLYRO FUTURE</div>
              <div
                className={`text-[10px] mt-0.5 ${
                  selectedId === 'future' ? 'text-blue-100' : 'text-[#52525B]'
                }`}
              >
                6 Expansion Categories
              </div>
            </button>
          </div>

          <div className="text-[11px] font-mono text-[#52525B]">
            Structural hierarchy · Zero siloed hardware dependencies
          </div>
        </div>
      </Tilt3DCard>

      {/* Right: Live Node Inspector */}
      <Tilt3DCard
        maxTilt={4}
        className="lg:col-span-6 rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8"
      >
        <div className="h-full flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
                {activeNode.role}
              </span>
              <span className="font-mono text-xs text-[#52525B]">{activeNode.stage}</span>
            </div>

            <h3 className="font-display text-3xl font-bold text-[#111113]">
              {activeNode.name}
            </h3>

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
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer"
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
