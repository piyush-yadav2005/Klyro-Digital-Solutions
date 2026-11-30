import type { Product } from '../types/klyro';
import { BELVO_HQ_INFO } from '../data/klyroContent';
import { EnquiryForm } from '../components/EnquiryForm';
import { Building2, Mail, MapPin, Handshake } from 'lucide-react';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface ContactPageProps {
  products: Product[];
  onEnquirySubmitted: () => void;
}

export function ContactPage({ products, onEnquirySubmitted }: ContactPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-14">
      <div className="space-y-4 max-w-3xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
          Contact Us · Belvo Ventures Group Mumbai HQ
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
          Connect with KLYRO & Belvo Ventures Group.
        </h1>
        <p className="text-base text-[#52525B] leading-relaxed">
          Reach our enterprise and institutional teams for hardware quotations, live KLYRO NEXUS product demos, institutional contracts, or multi-branch deployments.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <Tilt3DCard className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-7">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <div>
                  <div className="font-display text-sm font-semibold text-[#111113]">
                    Venture Parent
                  </div>
                  <div className="text-sm text-[#52525B] mt-0.5">
                    {BELVO_HQ_INFO.brandName} — A Venture under {BELVO_HQ_INFO.parentCompany}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[#E2E2DF]">
                <MapPin className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <div>
                  <div className="font-display text-sm font-semibold text-[#111113]">
                    Belvo Ventures Group · Mumbai HQ
                  </div>
                  <div className="text-sm text-[#52525B] mt-0.5 leading-relaxed">
                    {BELVO_HQ_INFO.hqAddress}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[#E2E2DF]">
                <Mail className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <div>
                  <div className="font-display text-sm font-semibold text-[#111113]">
                    Direct Desks
                  </div>
                  <div className="text-[#52525B] mt-0.5 font-mono text-xs leading-relaxed">
                    Quotations & Demos: {BELVO_HQ_INFO.enterpriseEmail}
                    <br />
                    Partnerships & OEM: {BELVO_HQ_INFO.alliancesEmail}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-[#E2E2DF]">
                <Handshake className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <div>
                  <div className="font-display text-sm font-semibold text-[#111113]">
                    Commercial Models Supported
                  </div>
                  <div className="text-xs text-[#52525B] mt-1 leading-relaxed">
                    Direct hardware sales · Hardware & software bundles · Institutional contracts · Device subscriptions (HaaS) · Annual maintenance contracts · Customised enterprise solutions
                  </div>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm products={products} onSuccess={onEnquirySubmitted} />
        </div>
      </div>
    </div>
  );
}
