import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { DevelopmentStatus, LabUpdate, Product } from '../types/klyro';
import { HardwareVisual } from '../components/HardwareVisual';
import { Tilt3DCard } from '../components/Tilt3DCard';
import {
  AuroraField,
  ChartChip,
  GlideGraph,
  GridCurtain,
  Sparkline,
  SpectrumRule,
} from '../components/Ambient';
import {
  SPECTRUM_GRADIENT_TEXT,
  TONES,
  getCapabilityTone,
  getTone,
} from '../theme/tones';

interface UpcomingPageProps {
  products: Product[];
  updates: LabUpdate[];
  onNavigate: (path: string) => void;
}

const STATUS_FILTER_OPTIONS: Array<'all' | DevelopmentStatus> = [
  'all',
  'Concept Stage',
  'Under Development',
  'Coming Soon',
  'Available',
  'Discontinued',
];

export function UpcomingPage({ products, updates, onNavigate }: UpcomingPageProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | DevelopmentStatus>('all');

  const filteredProducts =
    statusFilter === 'all'
      ? products
      : products.filter((p) => p.status === statusFilter);

  const launchAnnouncements = updates.filter((u) => u.category === 'Launch Announcement');

  return (
    <div className="bg-[#F7F7F5] text-[#111113]">
      <section className="relative overflow-hidden studio-alabaster-glow py-16 sm:py-24">
        <AuroraField variant="cool" />
        <GridCurtain variant="light" />
        <GlideGraph tone="mint" variant="light" className="opacity-35" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857] font-medium">
              KLYRO FUTURE · Upcoming Launches & Lifecycle
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
              Transparent hardware roadmap from{' '}
              <span className={SPECTRUM_GRADIENT_TEXT}>concept to commercial release</span>.
            </h1>
            <p className="text-base text-[#52525B] leading-relaxed">
              We publish the exact development stage of every planned KLYRO device—ensuring enterprises and institutions can plan pilots and multi-year hardware budgets with complete clarity.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <ChartChip
              label="Active Devices"
              value={`${products.length}`}
              delta="Tracked"
              tone="mint"
              mode="bars"
              data={[2, 3, 4, 5, 6, products.length]}
            />
            <ChartChip
              label="NEXUS Target"
              value="01 Jan 2027"
              delta="Phase 1"
              tone="amber"
              data={[32, 46, 58, 74, 88, 96]}
            />
          </div>
        </div>
      </section>
      <SpectrumRule />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        {/* Status Filter Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_FILTER_OPTIONS.map((status, idx) => {
            const sTone = status === 'all' ? TONES.violet : getTone(idx);
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? sTone.solid
                    : `bg-[#FFFFFF] text-[#52525B] border-[#E2E2DF] ${sTone.hoverBorder} hover:text-[#111113]`
                }`}
              >
                {status === 'all' ? 'All Pipeline Stages' : status}
              </button>
            );
          })}
        </div>

        {/* Roadmap Cards with 3D Hardware Placeholder Stages */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-10 text-center space-y-2">
            <div className="font-display text-base font-semibold text-[#111113]">
              No products currently marked as {statusFilter}
            </div>
            <p className="text-sm text-[#52525B]">
              Select another lifecycle filter or manage product release stages from the Admin Dashboard.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProducts.map((product, idx) => {
              const pTone = getCapabilityTone(product.categorySlug);
              return (
                <Tilt3DCard
                  key={product.id}
                  className={`rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-5 ${pTone.hoverBorder}`}
                >
                  <div className="h-full flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <HardwareVisual
                        variant={product.visualVariant}
                        name={product.name}
                        status={product.status}
                        compact
                      />
                      <div className="px-1 space-y-2">
                        <div className="flex items-center justify-between gap-4 text-xs text-[#52525B]">
                          <span className={`font-medium ${pTone.ink}`}>{product.categoryName}</span>
                          <span className="font-mono tabular-nums">Target: {product.targetLaunch}</span>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <h2 className="font-display text-xl font-bold text-[#111113]">
                            {product.name}
                          </h2>
                          <Sparkline
                            data={[24 + idx * 4, 38, 49, 64, 78 + idx * 2]}
                            tone={pTone.id}
                            width={56}
                            height={20}
                          />
                        </div>
                        <p className="text-sm text-[#52525B] leading-relaxed">{product.summary}</p>
                      </div>
                    </div>

                    <div className="px-1 pt-4 border-t border-[#E2E2DF] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(product.slug === 'klyro-nexus' ? '/nexus' : `/products/${product.slug}`)
                        }
                        className={`inline-flex items-center gap-1.5 text-xs font-medium ${pTone.ink} hover:opacity-80 cursor-pointer`}
                      >
                        <span>Inspect Specifications</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('/contact')}
                        className="text-xs font-medium text-[#52525B] hover:text-[#111113] cursor-pointer"
                      >
                        Register Pilot Interest
                      </button>
                    </div>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        )}

        {/* Launch Announcements */}
        {launchAnnouncements.length > 0 && (
          <section className="relative overflow-hidden rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
            <div aria-hidden="true" className="absolute top-0 inset-x-0 h-[3px] spectrum-rule" />
            <h2 className="font-display text-xl font-bold text-[#111113]">
              Recent Product Launch Announcements
            </h2>
            <div className="divide-y divide-[#E2E2DF]">
              {launchAnnouncements.map((item) => (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <div className="text-xs font-mono text-[#B45309] tabular-nums">
                    {item.publishedAt} · {item.author}
                  </div>
                  <div className="font-display text-base font-semibold text-[#111113]">
                    {item.title}
                  </div>
                  <p className="text-sm text-[#52525B]">{item.summary}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
