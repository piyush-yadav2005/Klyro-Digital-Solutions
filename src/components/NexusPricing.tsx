import { ArrowRight, Check, Cpu, Download, MessageSquare } from 'lucide-react';
import { getTone } from '../theme/tones';
import { DEMO_PLANS } from '../data/nexusDemoData';
import { RevealItem, RevealStagger } from './MotionPrimitives';

interface NexusPricingProps {
  onRequestQuote: () => void;
  onEnquire?: () => void;
}

export function NexusPricing({ onRequestQuote, onEnquire }: NexusPricingProps) {
  const handleEnquire = onEnquire ?? onRequestQuote;

  return (
    <div className="space-y-6">
      {/* System Hardware & Software Installation Highlight Banner */}
      <div className="rounded-2xl border border-[#DDD6FE] bg-[#FFFFFF] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm text-[#111113]">
          <div className="w-9 h-9 rounded-xl border border-[#DDD6FE] bg-[#F3EEFF] text-[#5B21B6] flex items-center justify-center shrink-0">
            <Download className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="space-y-0.5">
            <div className="font-display font-bold text-sm text-[#111113]">
              Complete System &amp; Software Installation Included
            </div>
            <p className="text-xs text-[#52525B]">
              Every KLYRO package covers the attendance hardware terminal along with complete software installation, branch configuration, and dashboard onboarding.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#E2E2DF] bg-[#F7F7F5] text-[11px] font-medium text-[#111113]">
            <Cpu className="w-3.5 h-3.5 text-[#5B21B6]" aria-hidden="true" />
            <span>System Included</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#A7F3D0] bg-[#ECFDF5] text-[11px] font-medium text-[#047857]">
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Software Installation Included</span>
          </span>
        </div>
      </div>

      {/* Responsive 4-Tier Package Grid */}
      <RevealStagger className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {DEMO_PLANS.map((plan, idx) => {
          const tone = getTone(idx === 0 ? 1 : idx === 1 ? 2 : idx === 2 ? 4 : 0);
          return (
            <RevealItem
              key={plan.id}
              className={`rounded-2xl border bg-[#FFFFFF] p-5 sm:p-6 flex flex-col gap-5 ${
                plan.highlighted
                  ? `${tone.border} shadow-[0_12px_40px_-18px_rgba(109,40,217,0.35)]`
                  : 'border-[#E2E2DF]'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-0.5 rounded-md border font-mono text-[11px] font-medium ${tone.pastel}`}>
                    {plan.duration}
                  </span>
                  {plan.badge && (
                    <span className="px-2.5 py-0.5 rounded-md border border-[#DDD6FE] bg-[#6D28D9] text-white text-[11px] font-semibold">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#111113]">
                  {plan.name}
                </h3>
                <p className="text-xs text-[#52525B] leading-relaxed">{plan.audience}</p>
              </div>

              <div className="pb-4 border-b border-[#E2E2DF] space-y-2">
                <div className="font-display text-3xl sm:text-[2rem] font-bold tracking-[-0.03em] text-[#111113] tabular-nums">
                  {plan.price}
                </div>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-medium text-[#047857]">
                  <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>System + Software Installation</span>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#52525B] flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className={`w-4 h-4 mt-0.5 shrink-0 ${tone.ink}`} aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 space-y-2">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    plan.highlighted
                      ? 'bg-[#6D28D9] hover:bg-[#5B21B6] text-white'
                      : 'bg-[#111113] hover:bg-[#27272A] text-white'
                  }`}
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleEnquire}
                  className="w-full py-2 px-4 rounded-xl border border-[#E2E2DF] hover:border-[#6D28D9]/50 hover:bg-[#F7F7F5] text-xs font-medium text-[#52525B] hover:text-[#111113] transition-colors cursor-pointer"
                >
                  Enquire About {plan.name}
                </button>
              </div>
            </RevealItem>
          );
        })}
      </RevealStagger>

      {/* Bottom Enquiry & Custom Deployment Bar */}
      <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="text-sm font-semibold text-[#111113]">
            Need help choosing a subscription or multi-branch installation plan?
          </div>
          <p className="text-xs text-[#52525B]">
            All packages include the KLYRO hardware system along with software installation and dashboard configuration.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleEnquire}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] hover:bg-white text-xs font-semibold text-[#111113] transition-colors cursor-pointer whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
            <span>Enquire Now</span>
          </button>
          <button
            type="button"
            onClick={onRequestQuote}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
