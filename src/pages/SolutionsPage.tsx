import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Product, ProductCategory } from '../types/klyro';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface SolutionsPageProps {
  categories: ProductCategory[];
  products: Product[];
  onNavigate: (path: string) => void;
}

export function SolutionsPage({ categories, products, onNavigate }: SolutionsPageProps) {
  const [tierFilter, setTierFilter] = useState<'all' | 'initial' | 'future'>('all');
  const initialCategories = categories.filter((c) => c.tier === 'initial');
  const futureCategories = categories.filter((c) => c.tier === 'future');

  return (
    <div className="bg-[#F7F7F5] text-[#111113]">
      <section className="studio-alabaster-glow border-b border-[#E2E2DF] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
              Hardware Solutions Architecture
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
              Four foundational solution tracks—engineered to expand across six future hardware verticals.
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
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-[#52525B] hover:text-[#111113]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Part 1: Four Initial Solution Categories */}
      {(tierFilter === 'all' || tierFilter === 'initial') && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-24 space-y-8">
          <div className="space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
              01. Initial Solution Categories
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
              Core hardware & software foundations
            </h2>
          </div>

          <div className="space-y-6">
            {initialCategories.map((cat, idx) => {
              const linkedProducts = products.filter((p) => p.categorySlug === cat.slug);
              const letter = String.fromCharCode(65 + idx);
              return (
                <Tilt3DCard
                  key={cat.id}
                  maxTilt={3}
                  className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8 hover:border-[#1D4ED8]/50"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-6 space-y-3">
                      <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#1D4ED8]">
                        Category {letter} · Initial Focus
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#111113]">
                        {cat.name}
                      </h3>
                      <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                        {cat.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-6 space-y-4 pt-4 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-[#E2E2DF]">
                      <div className="text-xs font-semibold text-[#111113]">
                        Included Capabilities
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {cat.capabilities.map((cap) => (
                          <div key={cap} className="text-sm text-[#52525B]">
                            · {cap}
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
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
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

      {/* Part 2: Six Future Product Expansion Categories inside Anodized Graphite Studio Stage */}
      {(tierFilter === 'all' || tierFilter === 'future') && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
          <div className="rounded-3xl bg-[#141416] anodized-stage border border-[#27272A] text-white p-7 sm:p-12 space-y-8">
            <div className="space-y-2 max-w-2xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D97706]">
                02. Future Product Expansion
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Long-term hardware exploration categories
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                These categories represent active exploration and phased development tracks—communicated transparently so partners know what is planned next.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {futureCategories.map((cat, idx) => {
                const letter = String.fromCharCode(65 + idx);
                return (
                  <Tilt3DCard
                    key={cat.id}
                    className="rounded-2xl border border-[#27272A] bg-[#1C1C20] p-6 hover:border-[#1D4ED8]"
                  >
                    <div className="h-full flex flex-col justify-between space-y-5">
                      <div className="space-y-3">
                        <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#D97706]">
                          Track {letter} · Future Exploration
                        </div>
                        <h3 className="font-display text-lg font-bold text-white">
                          {cat.name}
                        </h3>
                        <p className="text-sm text-zinc-400 leading-relaxed">{cat.summary}</p>
                      </div>

                      <div className="pt-4 border-t border-[#27272A] space-y-1.5">
                        {cat.capabilities.map((cap) => (
                          <div key={cap} className="text-xs text-zinc-300">
                            · {cap}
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
