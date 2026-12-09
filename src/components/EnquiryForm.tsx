import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { EnquiryType, Product } from '../types/klyro';
import { BELVO_HQ_INFO, INDUSTRIES_DATA } from '../data/klyroContent';

interface EnquiryFormProps {
  products: Product[];
  defaultProduct?: string;
  defaultType?: EnquiryType;
  onSuccess?: () => void;
}

const FIELD_CLASS =
  'w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white transition-colors';

const INTENT_OPTIONS: EnquiryType[] = [
  'Quotation',
  'Product Demo',
  'Institutional Contract',
  'Partnership',
];

export function EnquiryForm({
  products,
  defaultProduct = 'KLYRO NEXUS',
  defaultType = 'Quotation',
  onSuccess,
}: EnquiryFormProps) {
  const [type, setType] = useState<EnquiryType>(defaultType);
  const [organization, setOrganization] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState(INDUSTRIES_DATA[0].name);
  const [productInterest, setProductInterest] = useState(defaultProduct);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!organization.trim() || !contactName.trim() || !email.trim()) {
      setError('Please complete organization, contact name, and business email.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/v1/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          organization,
          contactName,
          email,
          phone,
          industry,
          productInterest,
          message,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Could not submit enquiry. Please check your entries.');
        return;
      }
      setSubmittedId(data.id);
      setOrganization('');
      setContactName('');
      setEmail('');
      setPhone('');
      setMessage('');
      onSuccess?.();
    } catch {
      setError('Network error while submitting your enquiry.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedId) {
    return (
      <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-8 space-y-4">
        <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] flex items-center justify-center">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <h3 className="font-display text-xl font-bold text-[#111113]">
          Enquiry Confirmed
        </h3>
        <p className="text-sm text-[#52525B] leading-relaxed">
          Thank you for connecting with KLYRO & Belvo Ventures Group. Your{' '}
          <span className="font-medium text-[#111113]">{type}</span> request has been assigned reference{' '}
          <span className="font-mono text-[#1D4ED8]">{submittedId}</span> and routed to our Mumbai HQ solutions desk (
          <span className="font-mono text-[#111113]">{BELVO_HQ_INFO.enterpriseEmail}</span> ·{' '}
          <span className="font-mono text-[#111113] tabular-nums">{BELVO_HQ_INFO.phone}</span>).
        </p>
        <button
          type="button"
          onClick={() => setSubmittedId(null)}
          className="px-4 py-2 text-xs font-medium text-[#1D4ED8] border border-[#BFDBFE] rounded-xl hover:bg-[#EFF6FF] transition-colors cursor-pointer"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8 space-y-5"
    >
      <div>
        <span
          id="enquiry-intent-label"
          className="block text-xs font-medium text-[#111113] mb-2"
        >
          Enquiry Intent
        </span>
        <div
          role="group"
          aria-labelledby="enquiry-intent-label"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2"
        >
          {INTENT_OPTIONS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={type === item}
              onClick={() => setType(item)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                type === item
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#F7F7F5] text-[#52525B] border-[#E2E2DF] hover:border-[#1D4ED8]/40 hover:text-[#111113]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-org" className="block text-xs font-medium text-[#111113] mb-1.5">
            Organization / Institution *
          </label>
          <input
            id="enq-org"
            type="text"
            required
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="e.g. Apex Manufacturing Ltd."
            className={FIELD_CLASS}
          />
        </div>
        <div>
          <label htmlFor="enq-name" className="block text-xs font-medium text-[#111113] mb-1.5">
            Contact Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Your full name"
            className={FIELD_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-email" className="block text-xs font-medium text-[#111113] mb-1.5">
            Business Email *
          </label>
          <input
            id="enq-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@organization.com"
            className={FIELD_CLASS}
          />
        </div>
        <div>
          <label htmlFor="enq-phone" className="block text-xs font-medium text-[#111113] mb-1.5">
            Phone Number
          </label>
          <input
            id="enq-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 8928466820"
            className={FIELD_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-industry" className="block text-xs font-medium text-[#111113] mb-1.5">
            Industry Sector
          </label>
          <select
            id="enq-industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className={FIELD_CLASS}
          >
            {INDUSTRIES_DATA.map((ind) => (
              <option key={ind.slug} value={ind.name}>
                {ind.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="enq-product" className="block text-xs font-medium text-[#111113] mb-1.5">
            Hardware / Solution Interest
          </label>
          <select
            id="enq-product"
            value={productInterest}
            onChange={(e) => setProductInterest(e.target.value)}
            className={FIELD_CLASS}
          >
            <option value="KLYRO NEXUS">KLYRO NEXUS (Target 1 Jan 2027)</option>
            {products
              .filter((p) => p.name !== 'KLYRO NEXUS')
              .map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} ({p.status})
                </option>
              ))}
            <option value="Multi-Category Enterprise Solution">Multi-Category Enterprise Solution</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enq-msg" className="block text-xs font-medium text-[#111113] mb-1.5">
          Deployment Scope & Requirements
        </label>
        <textarea
          id="enq-msg"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your number of branches, target timeline, or hardware integration needs."
          className={FIELD_CLASS}
        />
      </div>

      {error && (
        <div className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <div className="text-xs text-[#52525B] space-y-0.5">
          <div>Routed to Belvo Ventures Group · Mumbai HQ Desk</div>
          <div className="font-mono text-[11px] text-[#111113]">
            {BELVO_HQ_INFO.enterpriseEmail} · {BELVO_HQ_INFO.phone}
          </div>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Submit Enquiry'}
        </button>
      </div>
    </form>
  );
}
