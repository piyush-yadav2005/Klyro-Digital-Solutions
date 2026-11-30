import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/klyroContent';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { KLYRO_EASE } from '../components/MotionPrimitives';

interface IndustriesPageProps {
  onNavigate: (path: string) => void;
}

export function IndustriesPage({ onNavigate }: IndustriesPageProps) {
  const [selectedSlug, setSelectedSlug] = useState(INDUSTRIES_DATA[0].slug);
  const activeIndustry =
    INDUSTRIES_DATA.find((item) => item.slug === selectedSlug) ?? INDUSTRIES_DATA[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-16">
      <div className="space-y-4 max-w-3xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
          Industries Served
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
          Connected hardware deployments tailored for seven core sectors.
        </h1>
        <p className="text-base text-[#52525B] leading-relaxed">
          From multi-branch corporate headquarters and school bus routes to industrial manufacturing floors and personal consumer desks, KLYRO designs resilient hardware for real-world environments.
        </p>
      </div>

      {/* Interactive Industry Switcher */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          {INDUSTRIES_DATA.map((ind) => (
            <button
              key={ind.slug}
              type="button"
              onClick={() => setSelectedSlug(ind.slug)}
              className={`px-4 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                selectedSlug === ind.slug
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#FFFFFF] text-[#52525B] border-[#E2E2DF] hover:border-[#1D4ED8]/50 hover:text-[#111113]'
              }`}
            >
              {ind.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndustry.slug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: KLYRO_EASE }}
          >
            <Tilt3DCard
              maxTilt={3}
              className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8]">
                    Interactive Blueprint · {activeIndustry.name}
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
                    {activeIndustry.headline}
                  </h2>
                  <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                    {activeIndustry.summary}
                  </p>
                  <div className="pt-2 text-xs text-[#52525B]">
                    Expected Outcome:{' '}
                    <span className="text-[#111113] font-medium">
                      {activeIndustry.deploymentOutcome}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-5 pt-4 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-[#E2E2DF]">
                  <div className="text-xs font-semibold text-[#111113]">
                    Deployment Capabilities
                  </div>
                  <ul className="space-y-2.5">
                    {activeIndustry.challengesSolved.map((item) => (
                      <li key={item} className="text-sm text-[#52525B]">
                        · {item}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-[#E2E2DF] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-3 text-xs font-mono text-[#111113]">
                      {activeIndustry.recommendedHardware.map((hw, idx) => (
                        <span key={hw}>
                          {idx > 0 && <span className="text-[#A1A1AA] mr-3">·</span>}
                          {hw}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      <span>Discuss {activeIndustry.name} Deployment</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Complete 7-Sector Matrix */}
      <section className="space-y-6 pt-4 border-t border-[#E2E2DF]">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#52525B]">
          All 7 Sector Deployment Profiles
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES_DATA.map((industry, idx) => (
            <Tilt3DCard
              key={industry.slug}
              onClick={() => setSelectedSlug(industry.slug)}
              className={`rounded-2xl border p-6 transition-colors cursor-pointer ${
                selectedSlug === industry.slug
                  ? 'border-[#1D4ED8] bg-[#FFFFFF]'
                  : 'border-[#E2E2DF] bg-[#FFFFFF]/70 hover:bg-[#FFFFFF]'
              }`}
            >
              <div className="h-full flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}. {industry.name}
                  </div>
                  <h3 className="font-display text-base font-bold text-[#111113]">
                    {industry.headline}
                  </h3>
                  <p className="text-xs text-[#52525B] line-clamp-3 leading-relaxed">
                    {industry.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E2E2DF] text-[11px] font-mono text-[#52525B]">
                  {industry.recommendedHardware.slice(0, 2).join(' · ')}
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </section>
    </div>
  );
}
