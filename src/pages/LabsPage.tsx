import { useState } from 'react';
import { Cpu, FlaskConical, Layers, Radio, Wrench, Lightbulb } from 'lucide-react';
import type { LabUpdate } from '../types/klyro';
import { DepthGrid3D } from '../components/DepthGrid3D';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface LabsPageProps {
  updates: LabUpdate[];
}

const LAB_STREAMS = [
  {
    title: 'Hardware experiments',
    detail: 'Rapid CNC aluminum enclosure prototyping, optical glass coating tests, and thermal dissipation benchmarks.',
    icon: Wrench,
  },
  {
    title: 'Product concepts',
    detail: 'Industrial design studies translating institutional and consumer workflows into quiet physical instruments.',
    icon: Lightbulb,
  },
  {
    title: 'Technology research',
    detail: 'Low-latency optical QR decoding, cryptographic credential rotation, and edge biometric verification.',
    icon: FlaskConical,
  },
  {
    title: 'New device development',
    detail: 'Board-level embedded engineering taking flagship concepts like KLYRO NEXUS toward 2027 manufacturing readiness.',
    icon: Cpu,
  },
  {
    title: 'IoT exploration',
    detail: 'LoRaWAN, BLE Mesh, Thread, and cellular GNSS telemetry protocols for connected workplaces and factories.',
    icon: Radio,
  },
  {
    title: 'Future technology prototypes',
    detail: 'Early-stage working demonstrators across smart classrooms, automated security doors, and ambient consumer displays.',
    icon: Layers,
  },
];

export function LabsPage({ updates }: LabsPageProps) {
  const [selectedUpdateId, setSelectedUpdateId] = useState<string>(updates[0]?.id ?? '');
  const activeUpdate = updates.find((u) => u.id === selectedUpdateId) ?? updates[0];

  return (
    <div className="bg-[#F7F7F5] text-[#111113] py-10 sm:py-16 space-y-20">
      {/* Anodized Graphite Hardware R&D Stage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-[#141416] anodized-stage border border-[#27272A] text-white p-7 sm:p-12 lg:p-14 space-y-12">
          <div className="pointer-events-none opacity-45">
            <DepthGrid3D tone="graphite" />
          </div>

          <div className="relative z-10 space-y-4 max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D97706]">
              KLYRO LABS · Hardware R&D Division
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white text-balance">
              Continuous research into what hardware becomes next.
            </h1>
            <p className="text-base text-zinc-400 leading-relaxed max-w-2xl">
              KLYRO LABS operates as our dedicated engineering and prototyping division under Belvo Ventures Group—investigating edge AI sensors, IoT connectivity, and multi-category devices beyond our initial product line.
            </p>
          </div>

          <div className="relative z-10 space-y-6">
            <div className="space-y-1">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                01. Research Tracks
              </div>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-white">
                Active engineering mandates inside KLYRO LABS
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LAB_STREAMS.map((stream) => {
                const Icon = stream.icon;
                return (
                  <Tilt3DCard
                    key={stream.title}
                    className="rounded-2xl border border-[#27272A] bg-[#1C1C20] p-6 hover:border-[#1D4ED8]"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-[#141416] border border-[#27272A] flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#D97706]" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {stream.title}
                      </h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {stream.detail}
                      </p>
                    </div>
                  </Tilt3DCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Blog & Innovation Updates */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
            02. Engineering Journal
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#111113]">
            Blog & Innovation Updates
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            {updates.map((upd) => (
              <button
                key={upd.id}
                type="button"
                onClick={() => setSelectedUpdateId(upd.id)}
                className={`w-full text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                  activeUpdate?.id === upd.id
                    ? 'border-[#1D4ED8] bg-[#FFFFFF] shadow-sm'
                    : 'border-[#E2E2DF] bg-[#FFFFFF]/70 hover:bg-[#FFFFFF]'
                }`}
              >
                <div className="flex items-center gap-2 text-xs text-[#52525B]">
                  <span className="text-[#1D4ED8] font-medium">{upd.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{upd.publishedAt}</span>
                </div>
                <div className="font-display text-base font-semibold text-[#111113] mt-1">
                  {upd.title}
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            {activeUpdate ? (
              <article className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-10 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                  <span className="font-medium text-[#1D4ED8]">{activeUpdate.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeUpdate.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeUpdate.readTime}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#111113]">
                  {activeUpdate.title}
                </h3>
                <div className="text-xs text-[#52525B]">By {activeUpdate.author}</div>
                <p className="text-base text-[#111113] leading-relaxed pt-3 border-t border-[#E2E2DF]">
                  {activeUpdate.summary}
                </p>
                <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                  {activeUpdate.content}
                </p>
              </article>
            ) : (
              <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-8 text-sm text-[#52525B]">
                No updates published yet.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
