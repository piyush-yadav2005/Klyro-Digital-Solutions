import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/klyroContent';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { KLYRO_EASE } from '../components/MotionPrimitives';
import {
  AuroraField,
  GridCurtain,
  Sparkline,
  SpectrumRule,
} from '../components/Ambient';
import { SPECTRUM_GRADIENT_TEXT, getCapabilityTone } from '../theme/tones';

interface IndustriesPageProps {
  onNavigate: (path: string) => void;
}

export function IndustriesPage({ onNavigate }: IndustriesPageProps) {
  const [selectedSlug, setSelectedSlug] = useState(INDUSTRIES_DATA[0].slug);
  const activeIndustry =
    INDUSTRIES_DATA.find((item) => item.slug === selectedSlug) ?? INDUSTRIES_DATA[0];
  const activeTone = getCapabilityTone(activeIndustry.slug);

  return (
    <div className="bg-[#F7F7F5] text-[#111113]">
      <section className="relative overflow-hidden studio-alabaster-glow py-16 sm:py-24">
        <AuroraField variant="cool" />
        <GridCurtain variant="light" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="max-w-3xl space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0369A1] font-medium">
              Industries Served
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
              Connected hardware deployments tailored for{' '}
              <span className={SPECTRUM_GRADIENT_TEXT}>seven core sectors</span>.
            </h1>
            <p className="text-base text-[#52525B] leading-relaxed">
              From multi-branch corporate headquarters and school bus routes to industrial manufacturing floors and personal consumer desks, KLYRO designs resilient hardware for real-world environments.
            </p>
          </div>
        </div>
      </section>
      <SpectrumRule />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-16">
        {/* Interactive Industry Switcher */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            {INDUSTRIES_DATA.map((ind) => {
              const tone = getCapabilityTone(ind.slug);
              const isSelected = selectedSlug === ind.slug;
              return (
                <button
                  key={ind.slug}
                  type="button"
                  onClick={() => setSelectedSlug(ind.slug)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? tone.solid
                      : `bg-[#FFFFFF] text-[#52525B] border-[#E2E2DF] ${tone.hoverBorder} hover:text-[#111113]`
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : tone.dot}`}
                    aria-hidden="true"
                  />
                  <span>{ind.name}</span>
                </button>
              );
            })}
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
                className={`relative overflow-hidden rounded-2xl border ${activeTone.border} bg-[#FFFFFF] p-6 sm:p-10`}
              >
                <div
                  aria-hidden="true"
                  className={`h-1 w-full -mx-6 sm:-mx-10 -mt-6 sm:-mt-10 mb-6 bg-gradient-to-r ${activeTone.railGradient}`}
                />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md border font-mono text-[11px] uppercase tracking-[0.12em] ${activeTone.pastel}`}>
                        Interactive Blueprint · {activeIndustry.name}
                      </span>
                      <Sparkline
                        data={[38, 46, 54, 66, 78, 90]}
                        tone={activeTone.id}
                        width={64}
                        height={22}
                      />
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
                        <li key={item} className="text-sm text-[#52525B] flex items-start gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${activeTone.dot} mt-2 shrink-0`} aria-hidden="true" />
                          <span>{item}</span>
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
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-90 ${activeTone.solid}`}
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
            {INDUSTRIES_DATA.map((industry, idx) => {
              const cardTone = getCapabilityTone(industry.slug);
              return (
                <Tilt3DCard
                  key={industry.slug}
                  onClick={() => setSelectedSlug(industry.slug)}
                  className={`rounded-2xl border p-6 transition-colors cursor-pointer ${
                    selectedSlug === industry.slug
                      ? `${cardTone.border} bg-[#FFFFFF] shadow-sm`
                      : `border-[#E2E2DF] bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] ${cardTone.hoverBorder}`
                  }`}
                >
                  <div className="h-full flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className={`font-mono text-xs tabular-nums font-semibold ${cardTone.ink}`}>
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
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
