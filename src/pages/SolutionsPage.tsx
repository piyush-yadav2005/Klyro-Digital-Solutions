import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { HardwareVisualVariant, Product, ProductCategory } from '../types/klyro';
import { HardwareVisual } from '../components/HardwareVisual';
import { Tilt3DCard } from '../components/Tilt3DCard';
import {
  AuroraField,
  GlideGraph,
  GridCurtain,
  Sparkline,
  SpectrumRule,
} from '../components/Ambient';
import {
  SPECTRUM_GRADIENT_LIGHT_TEXT,
  SPECTRUM_GRADIENT_TEXT,
  getCapabilityTone,
} from '../theme/tones';

interface SolutionsPageProps {
  categories: ProductCategory[];
  products: Product[];
  onNavigate: (path: string) => void;
}

const CATEGORY_VISUAL_MAP: Record<string, HardwareVisualVariant> = {
  'qr-based-technology': 'qr-gate',
  'digital-identity-solutions': 'digital-id',
  'biometric-technology': 'biometric-node',
  'gps-tracking-solutions': 'gps-tracker',
  'smart-workplace-devices': 'workplace-hub',
  'educational-hardware': 'classroom-display',
  'smart-security-devices': 'security-lock',
  'gps-mobility-hardware': 'mobility-beacon',
  'smart-consumer-electronics': 'consumer-frame',
  'industrial-iot-solutions': 'iot-sensor',
};

export function SolutionsPage({ categories, products, onNavigate }: SolutionsPageProps) {
  const [tierFilter, setTierFilter] = useState<'all' | 'initial' | 'future'>('all');
  const initialCategories = categories.filter((c) => c.tier === 'initial');
  const futureCategories = categories.filter((c) => c.tier === 'future');

  return (
    <div className="bg-[#F7F7F5] text-[#111113]">
      <section className="relative overflow-hidden studio-alabaster-glow py-16 sm:py-24">
        <AuroraField variant="hero" />
        <GridCurtain variant="light" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-3xl pt-3 border-t border-black/10">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B21B6] font-medium">
              Hardware Solutions Architecture
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113] text-balance">
              Four foundational solution tracks—engineered to expand across{' '}
              <span className={`font-editorial-serif font-normal ${SPECTRUM_GRADIENT_TEXT}`}>
                six future hardware verticals
              </span>.
            </h1>
            <p className="text-base text-[#52525B] leading-relaxed">
              KLYRO begins with QR-based technology, digital identity, biometrics, and GPS tracking solutions while building toward smart workplaces, educational hardware, smart security, mobility, consumer electronics, and industrial IoT.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-[#FFFFFF] rounded-xl border border-[#E2E2DF] self-start shrink-0">
            {[
              { id: 'all' as const, label: 'All Tracks' },
              { id: 'initial' as const, label: 'Initial 4' },
              { id: 'future' as const, label: 'Future 6' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTierFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  tierFilter === tab.id
                    ? 'bg-[#6D28D9] text-white'
                    : 'text-[#52525B] hover:text-[#111113]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>
      <SpectrumRule />

      {/* Part 1: Four Initial Solution Categories */}
      {(tierFilter === 'all' || tierFilter === 'initial') && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-24 space-y-8">
          <div className="space-y-2 pt-4 border-t border-black/10 max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B21B6] font-medium">
              01. Initial Solution Categories
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113]">
              Core hardware & software foundations
            </h2>
          </div>

          <div className="space-y-6">
            {initialCategories.map((cat, idx) => {
              const linkedProducts = products.filter((p) => p.categorySlug === cat.slug);
              const letter = String.fromCharCode(65 + idx);
              const tone = getCapabilityTone(cat.slug);
              const visualVariant = CATEGORY_VISUAL_MAP[cat.slug] ?? 'nexus-terminal';
              return (
                <Tilt3DCard
                  key={cat.id}
                  maxTilt={3}
                  className={`relative overflow-hidden rounded-2xl border ${tone.border} bg-[#FFFFFF] p-6 sm:p-8 ${tone.hoverBorder}`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${tone.railGradient}`}
                  />
                  <div className="pl-2 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-4">
                      <HardwareVisual
                        variant={visualVariant}
                        name={cat.name}
                        status={linkedProducts[0]?.status ?? 'Under Development'}
                        compact
                      />
                    </div>

                    <div className="lg:col-span-4 space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-xs font-mono uppercase tracking-[0.12em] ${tone.pastel}`}>
                          Category {letter} · Initial Focus
                        </span>
                        <Sparkline
                          data={[35 + idx * 5, 48, 56, 68, 82]}
                          tone={tone.id}
                          mode="bars"
                          width={56}
                          height={20}
                        />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#111113]">
                        {cat.name}
                      </h3>
                      <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                        {cat.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-4 space-y-4 pt-4 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-[#E2E2DF]">
                      <div className="text-xs font-semibold text-[#111113]">
                        Included Capabilities
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {cat.capabilities.map((cap) => (
                          <div
                            key={cap}
                            className={`rounded-xl border ${tone.border} ${tone.surface} px-3 py-2 text-xs sm:text-sm text-[#111113] flex items-center gap-2`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${tone.dot} shrink-0`} aria-hidden="true" />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                      {linkedProducts.length > 0 && (
                        <div className="pt-4 border-t border-[#E2E2DF] flex flex-wrap items-center gap-3">
                          <span className="text-xs text-[#52525B]">Aligned Devices:</span>
                          {linkedProducts.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() =>
                                onNavigate(p.slug === 'klyro-nexus' ? '/nexus' : `/products/${p.slug}`)
                              }
                              className={`inline-flex items-center gap-1 text-xs font-medium ${tone.ink} hover:underline cursor-pointer`}
                            >
                              <span>{p.name}</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </section>
      )}

      {/* Part 2: Six Future Product Expansion Categories inside Anodized Graphite Studio Stage (#121215) */}
      {(tierFilter === 'all' || tierFilter === 'future') && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 pb-24">
          <div className="relative overflow-hidden rounded-3xl bg-[#121215] anodized-stage border border-[#27272A] text-white p-7 sm:p-12 space-y-8">
            <AuroraField variant="dark" />
            <GridCurtain variant="dark" />
            <GlideGraph tone="spectrum" variant="dark" className="opacity-45" />

            <div className="relative z-10 space-y-2 max-w-2xl pt-4 border-t border-white/15">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FCD34D]">
                02. Future Product Expansion
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-white">
                Long-term hardware{' '}
                <span className={`font-editorial-serif font-normal ${SPECTRUM_GRADIENT_LIGHT_TEXT}`}>
                  exploration categories
                </span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                These categories represent active exploration and phased development tracks—communicated transparently so partners know what is planned next.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {futureCategories.map((cat, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const fTone = getCapabilityTone(cat.slug);
                const visualVariant = CATEGORY_VISUAL_MAP[cat.slug] ?? 'iot-sensor';
                return (
                  <Tilt3DCard
                    key={cat.id}
                    className="rounded-2xl border border-white/10 bg-[#18181C]/95 p-5 hover:border-white/25"
                  >
                    <div className="h-full flex flex-col justify-between space-y-5">
                      <div className="space-y-4">
                        <HardwareVisual
                          variant={visualVariant}
                          name={cat.name}
                          status="Concept Stage"
                          compact
                        />
                        <div className="space-y-2 px-1">
                          <div className={`text-[11px] font-mono uppercase tracking-[0.16em] ${fTone.darkInk}`}>
                            Track {letter} · Future Exploration
                          </div>
                          <h3 className="font-display text-lg font-bold text-white">
                            {cat.name}
                          </h3>
                          <p className="text-sm text-zinc-400 leading-relaxed">{cat.summary}</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10 space-y-1.5 px-1">
                        {cat.capabilities.map((cap) => (
                          <div key={cap} className="text-xs text-zinc-300 flex items-center gap-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${fTone.dot} shrink-0`} aria-hidden="true" />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Tilt3DCard>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
