import { ArrowRight } from 'lucide-react';
import {
  BRAND_PILLARS,
  BUSINESS_MODELS,
  SITEMAP_BLUEPRINT,
} from '../data/klyroContent';
import { EcosystemTopology } from '../components/EcosystemTopology';
import { Tilt3DCard } from '../components/Tilt3DCard';
import {
  AuroraField,
  ChartChip,
  GlideGraph,
  GridCurtain,
  SpectrumRule,
} from '../components/Ambient';
import {
  SPECTRUM_GRADIENT_LIGHT_TEXT,
  SPECTRUM_GRADIENT_TEXT,
  getTone,
} from '../theme/tones';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#F7F7F5] text-[#111113]">
      {/* Architectural Header Split */}
      <section className="relative overflow-hidden studio-alabaster-glow py-16 sm:py-24">
        <AuroraField variant="hero" />
        <GridCurtain variant="light" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="pt-3 border-t border-black/10 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B21B6] font-medium">
              About KLYRO · Belvo Ventures Group (BVG)
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-[#111113] leading-[0.96] text-balance">
              Built inside Belvo Ventures Group to engineer{' '}
              <span className={`font-editorial-serif font-normal ${SPECTRUM_GRADIENT_TEXT}`}>
                connected hardware
              </span>{' '}
              for tomorrow.
            </h1>
            <p className="text-base text-[#52525B] leading-relaxed">
              KLYRO is a hardware technology venture under{' '}
              <span className="font-medium text-[#111113]">Belvo Ventures Group (BVG)</span>. Our objective is to develop, provide, integrate, and eventually manufacture smart hardware products that solve real-world problems for businesses, educational institutions, industries, and consumers.
            </p>
            <p className="text-base text-[#111113] font-medium leading-relaxed">
              KLYRO is NOT just an attendance management company. Attendance management, biometric identification, GPS tracking, and smart access systems are our initial focus areas—forming the foundation for a multi-category hardware ecosystem.
            </p>
          </div>

          <div className="lg:col-span-5">
            <Tilt3DCard className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 flex flex-col items-center">
              <div className="flex flex-col items-center w-full">
                <div className="w-full max-w-[280px] aspect-square rounded-xl overflow-hidden bg-white p-2 border border-[#E2E2DF]">
                  <img
                    src="/assets/aistudio/12adece0-1485-4b76-b2ea-e03c0cc4586a_060d0a02.jpeg"
                    alt="Official KLYRO geometric brand identity emblem"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-105 rounded-lg"
                  />
                </div>
                <div className="pt-5 text-center">
                  <div className="text-sm font-display font-semibold text-[#111113]">
                    KLYRO Brand Identity
                  </div>
                  <div className="text-xs text-[#52525B] mt-0.5">
                    Hardware Technology Venture · Belvo Ventures Group
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>
      <SpectrumRule />

      {/* Interactive Ecosystem Topology */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-24 space-y-8">
        <div className="space-y-2 max-w-2xl pt-4 border-t border-black/10">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B21B6] font-medium">
            01. Group & Platform Topology
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113]">
            How Belvo Ventures Group, KLYRO, NEXUS, LABS, and FUTURE connect.
          </h2>
        </div>

        <EcosystemTopology onNavigate={onNavigate} />
      </section>

      {/* Brand Positioning Hierarchy inside Anodized Graphite Studio Stage (#121215) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-[#121215] anodized-stage border border-[#27272A] text-white p-7 sm:p-12 space-y-8">
          <AuroraField variant="dark" />
          <GridCurtain variant="dark" />
          <GlideGraph tone="spectrum" variant="dark" className="opacity-45" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl pt-4 border-t border-white/15">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FCD34D]">
                02. Brand Architecture
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-white">
                Four distinct pillars under{' '}
                <span className={`font-editorial-serif font-normal ${SPECTRUM_GRADIENT_LIGHT_TEXT}`}>
                  one hardware identity
                </span>.
              </h2>
            </div>
            <ChartChip
              dark
              label="Vertical Horizon"
              value="4 + 6"
              delta="Unified BVG"
              tone="violet"
              mode="bars"
              data={[2, 4, 4, 6, 8, 10]}
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {BRAND_PILLARS.map((pillar, idx) => {
              const pTone = getTone(idx);
              return (
                <Tilt3DCard
                  key={pillar.name}
                  className="rounded-2xl border border-white/10 bg-[#1C1C20]/95 p-6 sm:p-7 hover:border-white/25"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span className={`font-medium ${pTone.darkInk}`}>{pillar.role}</span>
                      <span className="font-mono">{pillar.parent}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{pillar.name}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{pillar.description}</p>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Future Business Model */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24 space-y-8">
        <div className="space-y-2 max-w-2xl pt-4 border-t border-black/10">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0369A1] font-medium">
            03. Commercial Architecture
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113]">
            Flexible engagement models built for{' '}
            <span className="font-editorial-serif font-normal">enterprises and institutions</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUSINESS_MODELS.map((model, idx) => {
            const mTone = getTone(idx);
            return (
              <Tilt3DCard
                key={model.title}
                className={`rounded-2xl border ${mTone.border} bg-[#FFFFFF] p-6 ${mTone.hoverBorder}`}
              >
                <div className="space-y-2">
                  <div className={`inline-flex items-center px-2 py-0.5 rounded-md border font-mono text-xs tabular-nums font-semibold ${mTone.pastel}`}>
                    {String(idx + 1).padStart(2, '0')}.
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#111113]">
                    {model.title}
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">{model.detail}</p>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </section>

      {/* Complete Sitemap & Platform Architecture */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
                04. Sitemap & Architecture
              </div>
              <h2 className="font-display text-2xl font-bold text-[#111113]">
                Scalable multi-page digital architecture
              </h2>
              <p className="text-sm text-[#52525B] max-w-2xl">
                Built to expand seamlessly across workplace, educational, security, mobility, consumer, and industrial IoT hardware without requiring a redesign.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/admin')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open Admin CMS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E2DF] text-xs font-semibold text-[#52525B]">
                  <th className="py-3 pr-4">Page</th>
                  <th className="py-3 pr-4">SEO Route</th>
                  <th className="py-3">Functional Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E2DF] text-sm">
                {SITEMAP_BLUEPRINT.filter((row) => row.route !== '/products/:slug').map((row) => (
                  <tr key={row.route} className="hover:bg-[#F7F7F5]">
                    <td className="py-3 pr-4 font-medium text-[#111113] whitespace-nowrap">
                      {row.route.includes(':') ? (
                        row.label
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate(row.route)}
                          className="text-[#1D4ED8] hover:underline cursor-pointer"
                        >
                          {row.label}
                        </button>
                      )}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-[#52525B] whitespace-nowrap">
                      {row.route}
                    </td>
                    <td className="py-3 text-[#52525B]">{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
