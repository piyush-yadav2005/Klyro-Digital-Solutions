import type { Product } from '../types/klyro';
import { BELVO_HQ_INFO } from '../data/klyroContent';
import { EnquiryForm } from '../components/EnquiryForm';
import { Building2, Mail, MapPin, Handshake } from 'lucide-react';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { AuroraField, GridCurtain, SpectrumRule } from '../components/Ambient';
import { SPECTRUM_GRADIENT_TEXT, TONES } from '../theme/tones';

interface ContactPageProps {
  products: Product[];
  onEnquirySubmitted: () => void;
}

export function ContactPage({ products, onEnquirySubmitted }: ContactPageProps) {
  return (
    <div className="bg-[#F7F7F5] text-[#111113]">
      <section className="relative overflow-hidden studio-alabaster-glow py-16 sm:py-24">
        <AuroraField variant="warm" />
        <GridCurtain variant="light" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="max-w-3xl space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#BE123C] font-medium">
              Contact Us · Belvo Ventures Group Mumbai HQ
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
              Connect with{' '}
              <span className={SPECTRUM_GRADIENT_TEXT}>KLYRO & Belvo Ventures Group</span>.
            </h1>
            <p className="text-base text-[#52525B] leading-relaxed">
              Reach our enterprise and institutional teams for hardware quotations, live KLYRO NEXUS product demos, institutional contracts, or multi-branch deployments.
            </p>
          </div>
        </div>
      </section>
      <SpectrumRule />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <Tilt3DCard className="relative overflow-hidden rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-7">
              <div aria-hidden="true" className="absolute top-0 inset-x-0 h-[3px] spectrum-rule" />
              <div className="space-y-5 pt-1">
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${TONES.violet.pastel}`}>
                    <Building2 className="w-4 h-4" />
                  </div>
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
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${TONES.coral.pastel}`}>
                    <MapPin className="w-4 h-4" />
                  </div>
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
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${TONES.sky.pastel}`}>
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-semibold text-[#111113]">
                      Direct Desks
                    </div>
                    <div className="text-[#52525B] mt-1 font-mono text-xs leading-relaxed space-y-1">
                      <div>
                        Email:{' '}
                        <a
                          href={`mailto:${BELVO_HQ_INFO.enterpriseEmail}`}
                          className="text-[#111113] hover:text-[#1D4ED8] transition-colors"
                        >
                          {BELVO_HQ_INFO.enterpriseEmail}
                        </a>
                      </div>
                      <div>
                        Phone:{' '}
                        <a
                          href={`tel:${BELVO_HQ_INFO.phone.replace(/\s+/g, '')}`}
                          className="text-[#111113] hover:text-[#1D4ED8] transition-colors tabular-nums"
                        >
                          {BELVO_HQ_INFO.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-[#E2E2DF]">
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${TONES.mint.pastel}`}>
                    <Handshake className="w-4 h-4" />
                  </div>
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
    </div>
  );
}
