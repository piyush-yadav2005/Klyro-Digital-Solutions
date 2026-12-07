import { Check } from 'lucide-react';
import { getTone } from '../theme/tones';
import { DEMO_PLANS } from '../data/nexusDemoData';
import { RevealItem, RevealStagger } from './MotionPrimitives';

interface NexusPricingProps {
  onRequestQuote: () => void;
}

export function NexusPricing({ onRequestQuote }: NexusPricingProps) {
  return (
    <div className="space-y-5">
      <RevealStagger className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {DEMO_PLANS.map((plan, idx) => {
          const tone = getTone(idx === 0 ? 3 : idx === 1 ? 0 : 4);
          return (
            <RevealItem
              key={plan.id}
              className={`rounded-2xl border bg-[#FFFFFF] p-6 flex flex-col gap-5 ${
                plan.highlighted ? `${tone.border} shadow-[0_12px_40px_-18px_rgba(109,40,217,0.35)]` : 'border-[#E2E2DF]'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#111113]">{plan.name}</h3>
                  {plan.highlighted && (
                    <span className={`px-2 py-0.5 rounded-md border text-[11px] font-medium ${tone.pastel}`}>
                      Most flexible
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#52525B]">{plan.audience}</p>
              </div>

              <div>
                <div className="font-display text-3xl font-bold tracking-[-0.03em] text-[#111113] tabular-nums">{plan.price}</div>
                <div className="font-mono text-[11px] text-[#52525B]">{plan.cadence}</div>
              </div>

              <ul className="space-y-2.5 text-sm text-[#52525B] flex-1">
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
                    ? 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white'
                    : 'border border-[#E2E2DF] text-[#111113] hover:bg-[#F7F7F5]'
                }`}
              >
                {plan.id === 'enterprise' ? 'Talk to our team' : 'Request a demo'}
              </button>
            </RevealItem>
          );
        })}
      </RevealStagger>
      <p className="text-xs font-mono text-[#52525B]">
        Placeholder pricing for prototype review only. Final KLYRO NEXUS pricing has not been announced.
      </p>
    </div>
  );
}
