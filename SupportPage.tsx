import { useState, type FormEvent } from 'react';
import { Activity, BookOpen, CheckCircle2, Code2, LifeBuoy, ShieldCheck } from 'lucide-react';
import type { SupportTicket } from '../types/klyro';
import { ONBOARDING_GUIDES, SYSTEM_TELEMETRY_STATUS } from '../data/klyroContent';
import { Tilt3DCard } from '../components/Tilt3DCard';
import {
  AuroraField,
  GlideGraph,
  GridCurtain,
  Sparkline,
  SpectrumRule,
} from '../components/Ambient';
import { SPECTRUM_GRADIENT_TEXT, TONES, getTone } from '../theme/tones';

interface SupportPageProps {
  onTicketCreated: () => void;
}

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#6D28D9] focus:bg-white transition-colors';

export function SupportPage({ onTicketCreated }: SupportPageProps) {
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<SupportTicket['topic']>('Deployment Guidance');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdId, setCreatedId] = useState<string | null>(null);
  const [activeGuideId, setActiveGuideId] = useState(ONBOARDING_GUIDES[0].id);

  const activeGuide =
    ONBOARDING_GUIDES.find((g) => g.id === activeGuideId) ?? ONBOARDING_GUIDES[0];

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!organization.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please complete all support ticket fields.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/v1/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ organization, email, topic, subject, message }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Could not submit support request.');
        return;
      }
      setCreatedId(data.id);
      setOrganization('');
      setEmail('');
      setSubject('');
      setMessage('');
      onTicketCreated();
    } catch {
      setError('Network error while submitting ticket.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[#F7F7F5] text-[#111113]">
      <section className="relative overflow-hidden studio-alabaster-glow py-16 sm:py-24">
        <AuroraField variant="soft" />
        <GridCurtain variant="light" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="max-w-3xl space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B21B6] font-medium">
              Support, Documentation & System Status
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
              Hardware lifecycle care, onboarding guides, and{' '}
              <span className={SPECTRUM_GRADIENT_TEXT}>developer connectivity</span>.
            </h1>
            <p className="text-base text-[#52525B] leading-relaxed">
              Access step-by-step hardware onboarding guides, Annual Maintenance Contract (AMC) plans, warranty assistance, live platform system status, and REST API documentation.
            </p>
          </div>
        </div>
      </section>
      <SpectrumRule />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Tilt3DCard className={`rounded-2xl border ${TONES.mint.border} bg-[#FFFFFF] p-6 ${TONES.mint.hoverBorder}`}>
            <div className="space-y-2.5">
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${TONES.mint.pastel}`}>
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="font-display text-base font-semibold text-[#111113]">
                Warranty & AMC Plans
              </h2>
              <p className="text-sm text-[#52525B] leading-relaxed">
                Enterprise SLA coverage, advance hardware replacement options, and remote firmware lifecycle diagnostics.
              </p>
            </div>
          </Tilt3DCard>

          <Tilt3DCard className={`rounded-2xl border ${TONES.violet.border} bg-[#FFFFFF] p-6 ${TONES.violet.hoverBorder}`}>
            <div className="space-y-2.5">
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${TONES.violet.pastel}`}>
                <Code2 className="w-5 h-5" />
              </div>
              <h2 className="font-display text-base font-semibold text-[#111113]">
                Hardware-Software API
              </h2>
              <p className="text-sm text-[#52525B] leading-relaxed">
                RESTful endpoints and webhook triggers connecting KLYRO terminals with HRIS, ERP, and campus SIS platforms.
              </p>
            </div>
          </Tilt3DCard>

          <Tilt3DCard className={`rounded-2xl border ${TONES.sky.border} bg-[#FFFFFF] p-6 ${TONES.sky.hoverBorder}`}>
            <div className="space-y-2.5">
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${TONES.sky.pastel}`}>
                <LifeBuoy className="w-5 h-5" />
              </div>
              <h2 className="font-display text-base font-semibold text-[#111113]">
                Integration Engineering
              </h2>
              <p className="text-sm text-[#52525B] leading-relaxed">
                Site survey guidance for PoE+ cabling, turnstile relay wiring, and multi-branch telemetry provisioning.
              </p>
            </div>
          </Tilt3DCard>
        </div>

        {/* Hardware Onboarding Guides + Live System Status */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B21B6] font-medium">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Hardware Onboarding Hub</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#111113]">
                Deployment & Commissioning Guides
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {ONBOARDING_GUIDES.map((guide, idx) => {
                const gTone = getTone(idx);
                return (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => setActiveGuideId(guide.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                      activeGuideId === guide.id
                        ? gTone.solid
                        : `bg-[#F7F7F5] text-[#52525B] border-[#E2E2DF] ${gTone.hoverBorder} hover:text-[#111113]`
                    }`}
                  >
                    {guide.step}. {guide.title}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] p-5 space-y-4">
              <div className="space-y-1">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B21B6]">
                  Step {activeGuide.step}
                </div>
                <h4 className="font-display text-base font-bold text-[#111113]">
                  {activeGuide.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#52525B]">
                  {activeGuide.summary}
                </p>
              </div>
              <ul className="space-y-2 pt-2 border-t border-[#E2E2DF]">
                {activeGuide.checklist.map((item) => (
                  <li key={item} className="text-xs sm:text-sm text-[#111113] flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857] font-medium">
                <Activity className="w-3.5 h-3.5" />
                <span>System Telemetry Status</span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border border-[#A7F3D0] bg-[#ECFDF5] text-[10px] font-mono uppercase tracking-[0.12em] font-medium text-[#059669]">
                All Systems Operational
              </span>
            </div>

            <div className="divide-y divide-[#E2E2DF]">
              {SYSTEM_TELEMETRY_STATUS.map((svc, idx) => {
                const sTone = getTone(idx);
                return (
                  <div key={svc.service} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-[#111113]">
                        {svc.service}
                      </div>
                      <div className="text-xs text-[#52525B] font-mono">
                        {svc.region}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <Sparkline
                        data={[96, 98, 97, 99, 99, 100]}
                        tone={sTone.id}
                        width={46}
                        height={18}
                      />
                      <div className="text-right">
                        <div className={`text-xs font-medium ${sTone.ink}`}>
                          {svc.status}
                        </div>
                        <div className="text-[11px] font-mono text-[#52525B] tabular-nums">
                          {svc.uptime}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* API-Ready Connectivity Spec + Support Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="relative overflow-hidden lg:col-span-5 rounded-2xl border border-[#27272A] bg-[#141416] text-white p-6 sm:p-8 space-y-5">
            <AuroraField variant="dark" className="opacity-70" />
            <GlideGraph tone="sky" variant="dark" className="opacity-45" />
            <div className="relative z-10 space-y-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FCD34D]">
                API-Ready Architecture
              </div>
              <h3 className="font-display text-xl font-bold">
                Hardware-to-Cloud Endpoints
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Every KLYRO terminal communicates over structured JSON endpoints designed for deterministic ERP and HR synchronization.
              </p>
              <div className="space-y-3 pt-2 font-mono text-xs">
                <div className="rounded-xl bg-[#1C1C20]/90 border border-[#6D28D9]/40 p-3.5">
                  <div className="text-[#C4B5FD] font-semibold">
                    POST /api/v1/nexus/checkin
                  </div>
                  <div className="text-zinc-400 mt-1">
                    Ingests optical QR check-in/out & branch ID
                  </div>
                </div>
                <div className="rounded-xl bg-[#1C1C20]/90 border border-[#0284C7]/40 p-3.5">
                  <div className="text-[#7DD3FC] font-semibold">
                    GET /api/v1/products
                  </div>
                  <div className="text-zinc-400 mt-1">
                    Dynamic device catalogue & lifecycle metadata
                  </div>
                </div>
                <div className="rounded-xl bg-[#1C1C20]/90 border border-[#059669]/40 p-3.5">
                  <div className="text-[#6EE7B7] font-semibold">
                    POST /api/v1/support
                  </div>
                  <div className="text-zinc-400 mt-1">
                    Automated hardware RMA & integration ticketing
                  </div>
                </div>
              </div>
            </div>
          </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8">
          <h3 className="font-display text-xl font-bold text-[#111113] mb-4">
            Submit a Technical Support Request
          </h3>

          {createdId ? (
            <div className="space-y-4 py-4">
              <CheckCircle2 className="w-8 h-8 text-[#059669]" />
              <div className="text-base font-semibold text-[#111113]">
                Support Ticket Opened
              </div>
              <p className="text-sm text-[#52525B]">
                Ticket <span className="font-mono text-[#1D4ED8]">{createdId}</span> has been logged and is visible inside the KLYRO Operations Console.
              </p>
              <button
                type="button"
                onClick={() => setCreatedId(null)}
                className="px-4 py-2 text-xs font-medium text-[#1D4ED8] border border-[#BFDBFE] rounded-xl hover:bg-[#EFF6FF] cursor-pointer"
              >
                Open Another Ticket
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sup-org" className="block text-xs font-medium text-[#111113] mb-1">
                    Organization *
                  </label>
                  <input
                    id="sup-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Organization name"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="sup-email" className="block text-xs font-medium text-[#111113] mb-1">
                    Technical Contact Email *
                  </label>
                  <input
                    id="sup-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="it@organization.com"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sup-topic" className="block text-xs font-medium text-[#111113] mb-1">
                    Support Topic
                  </label>
                  <select
                    id="sup-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as SupportTicket['topic'])}
                    className={INPUT_CLASS}
                  >
                    <option value="Deployment Guidance">Deployment Guidance</option>
                    <option value="API Integration">API Integration</option>
                    <option value="Hardware Warranty">Hardware Warranty</option>
                    <option value="AMC & Maintenance">AMC & Maintenance</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="sup-subj" className="block text-xs font-medium text-[#111113] mb-1">
                    Subject *
                  </label>
                  <input
                    id="sup-subj"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Brief summary of request"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="sup-msg" className="block text-xs font-medium text-[#111113] mb-1">
                  Details *
                </label>
                <textarea
                  id="sup-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your hardware environment, integration schema, or support question..."
                  className={INPUT_CLASS}
                />
              </div>

              {error && (
                <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Submitting Ticket...' : 'Submit Support Request'}
              </button>
            </form>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
