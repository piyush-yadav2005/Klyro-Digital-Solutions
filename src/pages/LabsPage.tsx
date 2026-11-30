import { useState } from 'react';
import { Cpu, FlaskConical, Layers, Radio, Wrench, Lightbulb } from 'lucide-react';
import type { LabUpdate } from '../types/klyro';
import { DepthGrid3D } from '../components/DepthGrid3D';
import { Tilt3DCard } from '../components/Tilt3DCard';
import {
  AuroraField,
  GlideGraph,
  GridCurtain,
  Sparkline,
  SpectrumRule,
} from '../components/Ambient';
import { SPECTRUM_GRADIENT_LIGHT_TEXT, getTone } from '../theme/tones';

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
    <div className="bg-[#F7F7F5] text-[#111113] pb-16 space-y-20">
      {/* Anodized Graphite Hardware R&D Stage */}
      <div>
        <section className="relative overflow-hidden bg-[#121215] anodized-stage text-white py-14 sm:py-20">
          <AuroraField variant="dark" />
          <GridCurtain variant="dark" />
          <GlideGraph tone="spectrum" variant="dark" className="opacity-45" />
          <div className="pointer-events-none opacity-35">
            <DepthGrid3D tone="graphite" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="space-y-4 max-w-3xl pt-3 border-t border-white/15">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FCD34D]">
                KLYRO LABS · Hardware R&D Division
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.04em] leading-[0.96] text-white text-balance">
                Continuous research into{' '}
                <span className={`font-editorial-serif font-normal ${SPECTRUM_GRADIENT_LIGHT_TEXT}`}>
                  what hardware becomes next
                </span>.
              </h1>
              <p className="text-base text-zinc-300 leading-relaxed max-w-2xl">
                KLYRO LABS operates as our dedicated engineering and prototyping division under Belvo Ventures Group—investigating edge AI sensors, IoT connectivity, and multi-category devices beyond our initial product line.
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-1 pt-4 border-t border-white/10">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  01. Research Tracks
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-white">
                  Active engineering mandates inside KLYRO LABS
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {LAB_STREAMS.map((stream, idx) => {
                  const Icon = stream.icon;
                  const sTone = getTone(idx);
                  return (
                    <Tilt3DCard
                      key={stream.title}
                      className="rounded-2xl border border-white/10 bg-[#1C1C20]/95 p-6 hover:border-white/25"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${sTone.darkPastel}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <Sparkline
                            data={[30 + idx * 4, 42, 55, 64, 78 + idx * 2]}
                            tone={sTone.id}
                            mode="bars"
                            width={52}
                            height={20}
                          />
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
        <SpectrumRule />
      </div>

      {/* Blog & Innovation Updates */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 space-y-8">
        <div className="space-y-2 max-w-2xl pt-4 border-t border-black/10">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B21B6] font-medium">
            02. Engineering Journal
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113]">
            Blog &{' '}
            <span className="font-editorial-serif font-normal">Innovation Updates</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            {updates.map((upd, idx) => {
              const uTone = getTone(idx);
              const isActive = activeUpdate?.id === upd.id;
              return (
                <button
                  key={upd.id}
                  type="button"
                  onClick={() => setSelectedUpdateId(upd.id)}
                  className={`w-full text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                    isActive
                      ? `${uTone.border} bg-[#FFFFFF] shadow-sm`
                      : `border-[#E2E2DF] bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] ${uTone.hoverBorder}`
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-[#52525B]">
                    <span className={`font-medium ${uTone.ink}`}>{upd.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{upd.publishedAt}</span>
                  </div>
                  <div className="font-display text-base font-semibold text-[#111113] mt-1">
                    {upd.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            {activeUpdate ? (
              <article className="relative overflow-hidden rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-10 space-y-5">
                <div aria-hidden="true" className="absolute top-0 inset-x-0 h-[3px] spectrum-rule" />
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                  <span className="font-medium text-[#5B21B6]">{activeUpdate.category}</span>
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
