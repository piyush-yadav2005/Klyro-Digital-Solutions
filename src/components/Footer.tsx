import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { AuroraField, SpectrumRule } from './Ambient';
import { BELVO_HQ_INFO } from '../data/klyroContent';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [dispatchEmail, setDispatchEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState<string | null>(null);

  async function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!dispatchEmail.trim() || submitting) return;
    setSubscribeError(null);
    setSubmitting(true);
    try {
      const response = await fetch('/api/v1/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'Product Information',
          organization: 'Launch Dispatch Subscriber',
          contactName: 'Newsletter Subscriber',
          email: dispatchEmail.trim(),
          industry: 'Corporate Offices',
          productInterest: 'KLYRO NEXUS',
          message: 'Subscribed to KLYRO architectural hardware updates from footer.',
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setSubscribeError(data.error || 'Could not subscribe right now. Please check your email.');
        return;
      }
      setSubscribed(true);
      setDispatchEmail('');
    } catch {
      setSubscribeError('Network error while subscribing. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="relative overflow-hidden bg-[#141416] text-white">
      <SpectrumRule />
      <AuroraField variant="dark" className="opacity-55" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#27272A]">
          <div className="md:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="cursor-pointer"
              aria-label="KLYRO Home"
            >
              <BrandMark variant="light" />
            </button>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
              KLYRO — A Venture of{' '}
              <span className="font-medium text-white">Belvo Ventures Group (BVG)</span>. Engineered for multi-category smart hardware.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2 max-w-xs">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                Launch & Labs Updates
              </div>
              {subscribed ? (
                <div className="text-xs font-medium text-[#059669]">
                  Subscribed to KLYRO hardware updates.
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="email"
                      required
                      value={dispatchEmail}
                      onChange={(e) => setDispatchEmail(e.target.value)}
                      placeholder="you@organization.com"
                      aria-label="Email for KLYRO updates"
                      className="flex-1 min-w-0 px-3 py-2 text-xs rounded-xl border border-[#27272A] bg-[#1C1C20] text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      aria-label="Subscribe to updates"
                      className="w-9 h-9 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer disabled:opacity-60"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  {subscribeError && (
                    <div role="alert" className="text-[11px] text-rose-400">
                      {subscribeError}
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
              Platform
            </div>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/products')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/nexus')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  KLYRO NEXUS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/solutions')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Solutions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/industries')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Industries
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
              Venture
            </div>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About KLYRO
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/team')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Our Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/labs')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  KLYRO LABS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/upcoming')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  KLYRO FUTURE
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/admin')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Admin Dashboard
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
              Group HQ & Support
            </div>
            <div className="space-y-1.5 text-sm leading-relaxed">
              <div className="font-medium text-white">Belvo Ventures Group · Mumbai HQ</div>
              <address className="not-italic text-xs text-zinc-300 leading-relaxed">
                {BELVO_HQ_INFO.hqAddress}
              </address>
            </div>
            <div className="space-y-1.5 text-xs text-zinc-400 pt-1">
              <div className="font-mono text-zinc-300">
                <a
                  href={`mailto:${BELVO_HQ_INFO.enterpriseEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {BELVO_HQ_INFO.enterpriseEmail}
                </a>
              </div>
              <div className="font-mono text-zinc-300 tabular-nums">
                <a
                  href={`tel:${BELVO_HQ_INFO.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {BELVO_HQ_INFO.phone}
                </a>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('/support')}
                  className="text-zinc-200 hover:text-[#D97706] transition-colors cursor-pointer"
                >
                  Support & API Portal →
                </button>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="text-zinc-200 hover:text-[#D97706] transition-colors cursor-pointer"
                >
                  Enterprise Enquiries →
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-400">
          <p>© {new Date().getFullYear()} KLYRO Hardware Technologies. A Belvo Ventures Group (BVG) Venture.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
            Engineering Tomorrow · Connecting Today
          </p>
        </div>
      </div>
    </footer>
  );
}
