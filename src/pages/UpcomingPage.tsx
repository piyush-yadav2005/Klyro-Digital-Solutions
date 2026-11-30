import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { DevelopmentStatus, LabUpdate, Product } from '../types/klyro';
import { HardwareVisual } from '../components/HardwareVisual';
import { Tilt3DCard } from '../components/Tilt3DCard';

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-16">
      <div className="space-y-4 max-w-3xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
          KLYRO FUTURE · Upcoming Launches & Lifecycle
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
          Transparent hardware roadmap from concept to commercial release.
        </h1>
        <p className="text-base text-[#52525B] leading-relaxed">
          We publish the exact development stage of every planned KLYRO device—ensuring enterprises and institutions can plan pilots and multi-year hardware budgets with complete clarity.
        </p>
      </div>

      {/* Status Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {STATUS_FILTER_OPTIONS.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              statusFilter === status
                ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                : 'bg-[#FFFFFF] text-[#52525B] border-[#E2E2DF] hover:border-[#1D4ED8]/40 hover:text-[#111113]'
            }`}
          >
            {status === 'all' ? 'All Pipeline Stages' : status}
          </button>
        ))}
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
          {filteredProducts.map((product) => (
            <Tilt3DCard
              key={product.id}
              className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-5 hover:border-[#1D4ED8]/50"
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
                      <span className="font-medium text-[#1D4ED8]">{product.categoryName}</span>
                      <span className="font-mono tabular-nums">Target: {product.targetLaunch}</span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#111113]">
                      {product.name}
                    </h2>
                    <p className="text-sm text-[#52525B] leading-relaxed">{product.summary}</p>
                  </div>
                </div>

                <div className="px-1 pt-4 border-t border-[#E2E2DF] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(product.slug === 'klyro-nexus' ? '/nexus' : `/products/${product.slug}`)
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer"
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
          ))}
        </div>
      )}

      {/* Launch Announcements */}
      {launchAnnouncements.length > 0 && (
        <section className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-xl font-bold text-[#111113]">
            Recent Product Launch Announcements
          </h2>
          <div className="divide-y divide-[#E2E2DF]">
            {launchAnnouncements.map((item) => (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                <div className="text-xs font-mono text-[#D97706] tabular-nums">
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
  );
}
