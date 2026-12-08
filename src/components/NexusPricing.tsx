import { Check, Cpu } from 'lucide-react';
import { getTone } from '../theme/tones';
import { DEMO_PLANS } from '../data/nexusDemoData';
import { RevealItem, RevealStagger } from './MotionPrimitives';

interface NexusPricingProps {
  onRequestQuote: () => void;
}

export function NexusPricing({ onRequestQuote }: NexusPricingProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#DDD6FE] bg-[#FFFFFF] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#111113] font-medium">
          <div className="w-7 h-7 rounded-lg border border-[#DDD6FE] bg-[#F3EEFF] text-[#5B21B6] flex items-center justify-center shrink-0">
            <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
          <span>
            Every package covers the complete <span className="font-semibold">KLYRO NEXUS system hardware</span> along with <span className="font-semibold">software installation</span>.
          </span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5B21B6]">
          4 Subscription Packages
        </span>
      </div>

      <RevealStagger className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {DEMO_PLANS.map((plan, idx) => {
          const tone = getTone(idx === 0 ? 1 : idx === 1 ? 2 : idx === 2 ? 4 : 0);
          return (
            <RevealItem
              key={plan.id}
              className={`rounded-2xl border bg-[#FFFFFF] p-6 flex flex-col gap-5 ${
                plan.highlighted
                  ? `${tone.border} shadow-[0_12px_40px_-18px_rgba(109,40,217,0.35)]`
                  : 'border-[#E2E2DF]'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2 py-0.5 rounded-md border font-mono text-[11px] font-medium ${tone.pastel}`}>
                    {plan.duration}
                  </span>
                  {plan.badge && (
                    <span className="px-2 py-0.5 rounded-md border border-[#DDD6FE] bg-[#6D28D9] text-white text-[11px] font-semibold">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#111113]">
                  {plan.name}
                </h3>
                <p className="text-xs text-[#52525B] leading-relaxed">{plan.audience}</p>
              </div>

              <div className="pb-4 border-b border-[#E2E2DF] space-y-1">
                <div className="font-display text-3xl font-bold tracking-[-0.03em] text-[#111113] tabular-nums">
                  {plan.price}
                </div>
                <div className="font-mono text-[11px] text-[#52525B]">{plan.cadence}</div>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#52525B] flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className={`w-4 h-4 mt-0.5 shrink-0 ${tone.ink}`} aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={onRequestQuote}
                className={`w-full py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  plan.highlighted
                    ? 'bg-[#6D28D9] hover:bg-[#5B21B6] text-white'
                    : 'border border-[#E2E2DF] text-[#111113] hover:bg-[#F7F7F5]'
                }`}
              >
                {plan.id === 'annual-12m' ? 'Select Annual Package' : 'Book Package Demo'}
              </button>
            </RevealItem>
          );
        })}
      </RevealStagger>

      <p className="text-xs font-mono text-[#52525B]">
        All prices are inclusive of the KLYRO attendance system along with software installation and initial dashboard configuration for the selected subscription period.
      </p>
    </div>
  );
}
