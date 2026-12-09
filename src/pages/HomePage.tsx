import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  CreditCard,
  Fingerprint,
  FlaskConical,
  MapPin,
  Navigation,
  QrCode,
  Radio,
  ScanFace,
  ShieldCheck,
} from 'lucide-react';
import type {
  HardwareVisualVariant,
  LabUpdate,
  Product,
  ProductCategory,
} from '../types/klyro';
import { BELVO_HQ_INFO, INDUSTRIES_DATA, WHY_KLYRO_PILLARS } from '../data/klyroContent';
import { StatusIndicator } from '../components/StatusIndicator';
import { EnquiryForm } from '../components/EnquiryForm';
import { DepthGrid3D } from '../components/DepthGrid3D';
import { Hero3DCenterpiece } from '../components/Hero3DCenterpiece';
import { Nexus3DMockup } from '../components/Nexus3DMockup';
import { HardwareVisual } from '../components/HardwareVisual';
import { NexusPricing } from '../components/NexusPricing';
import { Tilt3DCard } from '../components/Tilt3DCard';
import {
  AuroraField,
  ChartChip,
  GlideGraph,
  GridCurtain,
  SignalTicker,
  Sparkline,
  SpectrumRule,
  type SignalTickerItem,
} from '../components/Ambient';
import {
  SPECTRUM_GRADIENT_LIGHT_TEXT,
  SPECTRUM_GRADIENT_TEXT,
  TONE_ORDER,
  TONES,
  getCapabilityTone,
  getTone,
} from '../theme/tones';
import {
  KLYRO_EASE,
  RevealBlock,
  RevealItem,
  RevealSection,
  RevealStagger,
} from '../components/MotionPrimitives';

interface HomePageProps {
  products: Product[];
  categories: ProductCategory[];
  updates: LabUpdate[];
  onNavigate: (path: string) => void;
  onEnquirySubmitted: () => void;
}

const SURFACE_META: Record<string, { code: string }> = {
  'qr-based-technology': { code: 'K-QRT' },
  'digital-identity-solutions': { code: 'K-DID' },
  'biometric-technology': { code: 'K-BIO' },
  'gps-tracking-solutions': { code: 'K-GPS' },
};

const FUTURE_VISUAL_MAP: Record<string, HardwareVisualVariant> = {
  'smart-workplace-devices': 'workplace-hub',
  'educational-hardware': 'classroom-display',
  'smart-security-devices': 'security-lock',
  'gps-mobility-hardware': 'mobility-beacon',
  'smart-consumer-electronics': 'consumer-frame',
  'industrial-iot-solutions': 'iot-sensor',
};

const PLATFORM_TICKER_ITEMS: SignalTickerItem[] = [
  { label: 'Optical Decode', value: '142 ms', tone: 'violet' },
  { label: 'NEXUS Target', value: '01 Jan 2027', tone: 'amber' },
  { label: 'Edge Telemetry Sync', value: '99.98%', tone: 'mint' },
  { label: 'Sector Blueprints', value: '07 Industries', tone: 'sky' },
  { label: 'Hardware Horizon', value: '4 + 6 Categories', tone: 'coral' },
  { label: 'Belvo Ecosystem', value: 'API Mesh Ready', tone: 'magenta' },
];

const FAQ_ITEMS = [
  {
    q: 'What is KLYRO, and how does it relate to Belvo Ventures Group?',
    a: 'KLYRO is a diversified hardware technology venture under Belvo Ventures Group (BVG). We design, integrate, and prepare smart hardware systems for businesses, educational institutions, industries, and everyday consumers.',
  },
  {
    q: 'Is KLYRO solely an attendance management company?',
    a: 'No. Attendance management, biometric identification, GPS tracking, and smart access systems are our initial focus areas—not our ceiling. Our architecture expands into smart workplace devices, educational hardware, security locks, mobility, consumer electronics, and industrial IoT.',
  },
  {
    q: 'When is KLYRO NEXUS scheduled to launch?',
    a: 'KLYRO NEXUS—our flagship entrance terminal for corporate offices, schools, and colleges—is targeting a planned commercial launch on 1 January 2027.',
  },
  {
    q: 'Are all future product categories commercially available today?',
    a: 'No. Every product on our platform displays an honest development stage: Concept Stage, Under Development, Coming Soon, Available, or Discontinued, so partners never confuse early exploration with general availability.',
  },
  {
    q: 'Can KLYRO hardware integrate with our existing HRIS, ERP, or school software?',
    a: 'Yes. Every device communicates over an API-ready architecture supporting REST endpoints, webhooks, and enterprise hardware integration services.',
  },
];

function useCountdownTo2027() {
  const [timeLeft, setTimeLeft] = useState(() => {
    const target = new Date('2027-01-01T00:00:00Z').getTime();
    const diff = Math.max(0, target - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const target = new Date('2027-01-01T00:00:00Z').getTime();
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return timeLeft;
}

export function HomePage({
  products,
  categories,
  updates,
  onNavigate,
  onEnquirySubmitted,
}: HomePageProps) {
  const initialCategories = categories.filter((c) => c.tier === 'initial');
  const futureCategories = categories.filter((c) => c.tier === 'future');

  const [selectedSurfaceSlug, setSelectedSurfaceSlug] = useState(
    initialCategories[0]?.slug ?? 'qr-based-technology',
  );
  const [showFutureEcosystem, setShowFutureEcosystem] = useState(true);
  const [activeIndustrySlug, setActiveIndustrySlug] = useState(INDUSTRIES_DATA[0].slug);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [bvgLogoFailed, setBvgLogoFailed] = useState(false);

  const countdown = useCountdownTo2027();

  const activeSurface =
    initialCategories.find((c) => c.slug === selectedSurfaceSlug) ?? initialCategories[0];
  const activeIndustry =
    INDUSTRIES_DATA.find((i) => i.slug === activeIndustrySlug) ?? INDUSTRIES_DATA[0];
  const pipelineProducts = products.slice(0, 6);

  const surfaceIcon = (slug: string) => {
    switch (slug) {
      case 'qr-based-technology':
        return <QrCode className="w-4 h-4" />;
      case 'digital-identity-solutions':
        return <CreditCard className="w-4 h-4" />;
      case 'biometric-technology':
        return <ScanFace className="w-4 h-4" />;
      default:
        return <Navigation className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-[#F7F7F5] text-[#111113]">
      {/* Section 1: Architectural Alabaster Hero */}
      <section className="relative overflow-hidden studio-alabaster-glow pt-10 sm:pt-14 pb-12">
        <AuroraField variant="hero" />
        <GridCurtain variant="light" />
        <div className="pointer-events-none opacity-40">
          <DepthGrid3D tone="alabaster" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: KLYRO_EASE }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="pt-3 border-t border-black/10 flex items-center gap-3.5">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-[#090610] border border-[#27272A] shrink-0 flex items-center justify-center shadow-xs">
                  {bvgLogoFailed ? (
                    <span className="font-display text-xs font-extrabold tracking-[0.18em] text-white">
                      BVG
                    </span>
                  ) : (
                    <img
                      src="/assets/aistudio/image_756f9620.png"
                      alt="Belvo Ventures Group (BVG) logo"
                      referrerPolicy="no-referrer"
                      onError={() => setBvgLogoFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 space-y-0.5">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B21B6] font-semibold">
                    A Venture by Belvo Ventures Group (BVG)
                  </div>
                  <div className="text-xs text-[#52525B]">
                    Independent KLYRO hardware brand backed by BVG
                  </div>
                </div>
              </div>

              <h1 className="font-display text-[clamp(2.35rem,4.1vw,3.85rem)] font-extrabold tracking-[-0.04em] text-[#111113] leading-[0.98]">
                Engineering Tomorrow.
                <span className={`block w-fit mt-1.5 font-editorial-serif font-normal ${SPECTRUM_GRADIENT_TEXT}`}>
                  Connecting Today.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-xl">
                KLYRO is an independent hardware technology venture by Belvo Ventures Group (BVG)—building intelligent hardware and connected systems for businesses, institutions, industries, and everyday life.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('home-pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/products')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFFFFF] hover:bg-white/90 text-[#111113] text-sm font-medium border border-[#E2E2DF] hover:border-[#6D28D9]/45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4 text-[#52525B]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('contact-enquiries')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-[#1D4ED8] hover:bg-[#EFF6FF] text-sm font-semibold border border-[#BFDBFE] bg-white/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enquire Now</span>
                </button>
              </div>

              <div className="pt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#52525B]">
                Initial Focus: QR · Digital Identity · Biometrics · GPS · NEXUS Target: 01 Jan 2027
              </div>
            </motion.div>

            {/* Interactive 3D CAD Hardware Module */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.62, delay: 0.12, ease: KLYRO_EASE }}
              className="lg:col-span-6"
            >
              <Hero3DCenterpiece onInspectNexus={() => onNavigate('/nexus')} />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: KLYRO_EASE }}
            className="mt-10 pt-5 border-t border-[#E2E2DF] flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#52525B]">
              <span className="font-semibold text-[#111113]">Belvo Ventures Group (BVG)</span>
              <span aria-hidden="true">·</span>
              <span>Parent Venture for KLYRO Hardware</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-xs sm:text-sm font-semibold tracking-wider text-[#52525B]">
              <span className="text-[#111113]">KLYRO NEXUS</span>
              <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
              <span>KLYRO LABS</span>
              <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
              <span>KLYRO FUTURE</span>
              <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-1 text-[#5B21B6] hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap"
              >
                <span>About KLYRO &amp; BVG</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <SpectrumRule />
      <SignalTicker items={PLATFORM_TICKER_ITEMS} />

      {/* Section 2: Explore Our Ecosystem */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 py-24 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl pt-4 border-t border-black/10">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B21B6] font-medium">
              02. Explore Our Ecosystem
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113] text-balance">
              Four initial hardware pillars—built to expand{' '}
              <span className="font-editorial-serif font-normal">into ten categories</span>.
            </h2>
            <p className="text-base text-[#52525B] leading-relaxed">
              KLYRO is not just an attendance company. QR access, digital identity, biometrics, and GPS telemetry anchor an expanding multi-category hardware platform.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowFutureEcosystem((prev) => !prev)}
            className="px-4 py-2 rounded-xl border border-[#E2E2DF] bg-[#FFFFFF] hover:border-[#6D28D9]/50 text-xs font-medium text-[#111113] whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto transition-colors"
          >
            {showFutureEcosystem ? 'Hide Future Verticals (6)' : 'Expand Future Verticals (6)'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <RevealStagger className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {initialCategories.map((cat) => {
              const active = cat.slug === selectedSurfaceSlug;
              const meta = SURFACE_META[cat.slug] ?? { code: 'K-SYS' };
              const tone = getCapabilityTone(cat.slug);
              return (
                <RevealItem key={cat.id}>
                  <Tilt3DCard maxTilt={4} className="rounded-2xl">
                    <button
                      type="button"
                      onClick={() => setSelectedSurfaceSlug(cat.slug)}
                      className={`relative overflow-hidden w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                        active
                          ? `bg-[#FFFFFF] ${tone.border} shadow-sm`
                          : 'bg-[#FFFFFF]/80 border-[#E2E2DF] hover:border-[#111113]/25 hover:bg-[#FFFFFF]'
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${tone.railGradient} ${
                          active ? 'opacity-100' : 'opacity-40'
                        }`}
                      />
                      <div className="pl-2 flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                              active ? tone.solid : tone.pastel
                            }`}
                          >
                            {surfaceIcon(cat.slug)}
                          </div>
                          <div>
                            <div className="font-display text-sm font-semibold text-[#111113]">
                              {cat.name}
                            </div>
                            <div className="text-xs text-[#52525B] line-clamp-1 mt-0.5">
                              {cat.capabilities.slice(0, 2).join(' · ')}
                            </div>
                          </div>
                        </div>
                        <span className={`font-mono text-[10px] font-medium shrink-0 ${active ? tone.ink : 'text-[#52525B]'}`}>
                          {meta.code}
                        </span>
                      </div>
                    </button>
                  </Tilt3DCard>
                </RevealItem>
              );
            })}
          </RevealStagger>

          {activeSurface && (() => {
            const surfaceTone = getCapabilityTone(activeSurface.slug);
            return (
              <RevealBlock className="lg:col-span-7" delay={0.08}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSurface.slug}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: KLYRO_EASE }}
                  >
                    <Tilt3DCard
                      maxTilt={3}
                      className={`relative overflow-hidden rounded-2xl border ${surfaceTone.border} bg-[#FFFFFF] p-6 sm:p-8`}
                    >
                      <div
                        aria-hidden="true"
                        className={`h-1 w-full -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 mb-6 bg-gradient-to-r ${surfaceTone.railGradient}`}
                      />
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E2DF]">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md border font-mono text-[11px] uppercase tracking-[0.14em] ${surfaceTone.pastel}`}>
                            {SURFACE_META[activeSurface.slug]?.code ?? 'K-SYS'} · Initial Hardware Pillar
                          </span>
                          <button
                            type="button"
                            onClick={() => onNavigate('/solutions')}
                            className={`text-xs font-medium ${surfaceTone.ink} hover:opacity-80 cursor-pointer`}
                          >
                            Full Solution Architecture →
                          </button>
                        </div>

                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-3">
                            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
                              {activeSurface.name}
                            </h3>
                            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                              {activeSurface.summary}
                            </p>
                          </div>
                          <Sparkline
                            data={[34, 48, 44, 62, 74, 86]}
                            tone={surfaceTone.id}
                            mode="bars"
                            width={74}
                            height={28}
                            className="hidden sm:block mt-1"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {activeSurface.capabilities.map((cap) => (
                            <div
                              key={cap}
                              className={`rounded-xl border ${surfaceTone.border} ${surfaceTone.surface} px-4 py-3 text-sm text-[#111113] flex items-center gap-2`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${surfaceTone.dot} shrink-0`} aria-hidden="true" />
                              <span>{cap}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-[#52525B]">
                          <span>Shared API Mesh · Multi-Branch Sync · Enterprise Ready</span>
                          <button
                            type="button"
                            onClick={() => onNavigate('/products')}
                            className={`inline-flex items-center gap-1.5 font-semibold ${surfaceTone.ink} hover:opacity-80 cursor-pointer`}
                          >
                            <span>Filter Catalogue</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </motion.div>
                </AnimatePresence>
              </RevealBlock>
            );
          })()}
        </div>

        {/* Expandable Future Hardware Verticals Bento Grid */}
        {showFutureEcosystem && (
          <div className="pt-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#52525B]">
                Future Hardware Verticals (6 Expansion Categories)
              </span>
              <button
                type="button"
                onClick={() => onNavigate('/solutions')}
                className="text-xs font-medium text-[#5B21B6] hover:opacity-80 cursor-pointer"
              >
                Explore All 10 Categories →
              </button>
            </div>
            <RevealStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {futureCategories.map((cat) => {
                const tileTone = getCapabilityTone(cat.slug);
                const visualVariant = FUTURE_VISUAL_MAP[cat.slug] ?? 'iot-sensor';
                return (
                  <RevealItem key={cat.id}>
                    <Tilt3DCard
                      onClick={() => onNavigate('/solutions')}
                      className={`h-full rounded-2xl border ${tileTone.border} bg-[#FFFFFF] p-4 ${tileTone.hoverBorder} cursor-pointer overflow-hidden`}
                    >
                      <div className="space-y-3.5">
                        <HardwareVisual
                          variant={visualVariant}
                          name={cat.name}
                          status="Concept Stage"
                          compact
                        />
                        <div className="px-1.5 pb-1">
                          <div className={`font-mono text-[10px] uppercase tracking-[0.16em] ${tileTone.ink}`}>
                            Future Vertical
                          </div>
                          <div className="font-display text-base font-bold text-[#111113] mt-1">
                            {cat.name}
                          </div>
                          <div className="text-xs text-[#52525B] mt-1.5 line-clamp-2">
                            {cat.capabilities.slice(0, 3).join(' · ')}
                          </div>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </RevealItem>
                );
              })}
            </RevealStagger>
          </div>
        )}
      </RevealSection>

      {/* Section 3: Featured Product — KLYRO NEXUS (Anodized Graphite Studio Stage) */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 pb-24 space-y-12">
        <div className="relative overflow-hidden rounded-3xl bg-[#121215] anodized-stage border border-[#27272A] text-white p-7 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <AuroraField variant="dark" />
          <GridCurtain variant="dark" />
          <GlideGraph tone="violet" variant="dark" className="opacity-40" />

          <div className="relative z-10 lg:col-span-5 space-y-6">
            <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FCD34D] font-semibold">
                03. Featured Product
              </span>
              <StatusIndicator status="Coming Soon" showLaunchHint onDarkStage />
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[0.96]">
              <span className={SPECTRUM_GRADIENT_LIGHT_TEXT}>KLYRO NEXUS</span>
            </h2>

            <p className="text-base text-zinc-300 leading-relaxed">
              Our flagship architectural entrance tablet engineered for offices, schools, colleges, and multi-branch institutions. Click inside the 3D terminal display to preview QR scan check-in, cryptographic digital ID badges, and live overtime telemetry.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {[
                { cap: 'QR-Based Attendance', tone: TONES.violet },
                { cap: 'Digital Employee ID', tone: TONES.sky },
                { cap: 'Check-in & Check-out Tracking', tone: TONES.mint },
                { cap: 'Real-Time HR Notifications', tone: TONES.amber },
                { cap: 'Overtime Tracking', tone: TONES.coral },
                { cap: 'Multi-Branch Management', tone: TONES.violet },
                { cap: 'Centralised Dashboard', tone: TONES.sky },
                { cap: 'Attendance Reports', tone: TONES.mint },
              ].map((item) => (
                <div
                  key={item.cap}
                  className="rounded-xl border border-white/10 bg-[#1C1C20]/90 px-3.5 py-2 text-zinc-200 font-medium flex items-center gap-2"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${item.tone.dot} shrink-0`} aria-hidden="true" />
                  <span>{item.cap}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-white/15 bg-[#18181C]/90 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-zinc-300">
              <div className="flex items-center gap-1.5 text-[#7DD3FC] pt-0.5 shrink-0">
                <Fingerprint className="w-3.5 h-3.5" aria-hidden="true" />
                <ScanFace className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <p className="leading-relaxed">
                <span className="font-semibold text-white">Extensible Access Control:</span> Supports additional access-control integrations including{' '}
                <span className="text-[#7DD3FC]">fingerprint</span> and{' '}
                <span className="text-[#7DD3FC]">face-recognition authentication</span>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/nexus')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
              >
                <span>Get Started with NEXUS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('contact-enquiries')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#1C1C20] hover:bg-[#27272A] text-white text-sm font-medium border border-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Enquire Now</span>
              </button>
              <span className="font-mono text-xs text-[#FCD34D] tabular-nums">
                Target Launch: 1 January 2027
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#FCD34D]">
              {[
                { label: 'How it works', hash: 'how-it-works' },
                { label: 'Admin dashboard', hash: 'admin-dashboard' },
                { label: 'Pricing', hash: 'pricing' },
              ].map((link) => (
                <button
                  key={link.hash}
                  type="button"
                  onClick={() => onNavigate(`/nexus#${link.hash}`)}
                  className="hover:opacity-80 whitespace-nowrap cursor-pointer"
                >
                  {link.label} →
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 lg:col-span-7">
            <Nexus3DMockup onOpenNexusPage={() => onNavigate('/nexus')} />
          </div>
        </div>

        {/* Subscription Pricing Overview */}
        <div id="home-pricing" className="space-y-6 pt-2 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl pt-4 border-t border-black/10">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B45309] font-medium">
                KLYRO NEXUS Pricing
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113]">
                Packages covering{' '}
                <span className="font-editorial-serif font-normal">hardware &amp; software installation</span>.
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/nexus#pricing')}
              className="text-xs font-medium text-[#1D4ED8] hover:opacity-80 self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              Compare Full NEXUS Details →
            </button>
          </div>
          <NexusPricing
            onRequestQuote={() => onNavigate('/nexus#book-nexus-demo')}
            onEnquire={() =>
              document.getElementById('contact-enquiries')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
          />
        </div>
      </RevealSection>

      {/* Section 4: Solutions by Industry */}
      <RevealSection className="relative overflow-hidden py-6 pb-24">
        <AuroraField variant="soft" className="opacity-75" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl pt-4 border-t border-black/10">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0369A1] font-medium">
                04. Solutions by Industry
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113] text-balance">
                Engineered for{' '}
                <span className="font-editorial-serif font-normal">seven sectors</span> from one connected hardware foundation.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/industries')}
              className="text-xs font-semibold text-[#0369A1] hover:opacity-80 whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              View All 7 Industry Blueprints →
            </button>
          </div>

          {/* Interactive Industry Segmented Switcher */}
          <div className="flex flex-wrap gap-2">
            {INDUSTRIES_DATA.map((ind) => {
              const tone = getCapabilityTone(ind.slug);
              const isSelected = activeIndustrySlug === ind.slug;
              return (
                <button
                  key={ind.slug}
                  type="button"
                  onClick={() => setActiveIndustrySlug(ind.slug)}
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
            {(() => {
              const indTone = getCapabilityTone(activeIndustry.slug);
              return (
                <motion.div
                  key={activeIndustry.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: KLYRO_EASE }}
                >
                  <Tilt3DCard
                    maxTilt={3}
                    className={`relative overflow-hidden rounded-2xl border ${indTone.border} bg-[#FFFFFF] p-6 sm:p-8`}
                  >
                    <div
                      aria-hidden="true"
                      className={`h-1 w-full -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 mb-6 bg-gradient-to-r ${indTone.railGradient}`}
                    />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-6 space-y-4">
                        <div className="flex items-center justify-between gap-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md border font-mono text-[11px] uppercase tracking-[0.12em] ${indTone.pastel}`}>
                            Sector Blueprint · {activeIndustry.name}
                          </span>
                          <Sparkline
                            data={[42, 56, 52, 68, 79, 91]}
                            tone={indTone.id}
                            width={68}
                            height={24}
                          />
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
                          {activeIndustry.headline}
                        </h3>
                        <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                          {activeIndustry.summary}
                        </p>
                        <div className="pt-2 text-xs text-[#52525B]">
                          Operational Outcome:{' '}
                          <span className="font-medium text-[#111113]">
                            {activeIndustry.deploymentOutcome}
                          </span>
                        </div>
                      </div>

                      <div className="lg:col-span-6 space-y-5 pt-4 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-[#E2E2DF]">
                        <div className="text-xs font-semibold text-[#111113]">
                          Deployment Use Cases
                        </div>
                        <ul className="space-y-2">
                          {activeIndustry.challengesSolved.map((item) => (
                            <li key={item} className="text-sm text-[#52525B] flex items-start gap-2">
                              <span className={`w-1.5 h-1.5 rounded-full ${indTone.dot} mt-2 shrink-0`} aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-4 border-t border-[#E2E2DF] flex flex-wrap items-center gap-3 text-xs font-mono text-[#111113]">
                          {activeIndustry.recommendedHardware.map((hw, idx) => (
                            <span key={hw}>
                              {idx > 0 && <span className="text-[#A1A1AA] mr-3">·</span>}
                              {hw}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </RevealSection>

      {/* Section 5: Innovation & Research — KLYRO LABS (Anodized Graphite Studio Stage) */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-[#121215] anodized-stage border border-[#27272A] text-white p-7 sm:p-12 lg:p-14 space-y-12">
          <AuroraField variant="dark" />
          <GridCurtain variant="dark" />
          <GlideGraph tone="spectrum" variant="dark" className="opacity-45" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl pt-4 border-t border-white/15">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FCD34D]">
                05. Innovation & Research · KLYRO LABS
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[0.96] text-white text-balance">
                Continuous R&D across edge AI sensors,{' '}
                <span className="font-editorial-serif font-normal text-[#FCD34D]">optics, and IoT prototypes</span>.
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                KLYRO LABS serves as our embedded engineering division inside Belvo Ventures Group—prototyping custom PCB hardware, cryptographic authentication, and industrial telemetry meshes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/labs')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 bg-[#1C1C20] hover:border-[#A78BFA]/60 text-xs font-mono uppercase tracking-[0.12em] text-white whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto transition-colors"
            >
              <span>Enter KLYRO LABS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: FlaskConical,
                tone: TONES.violet,
                track: 'Optical & Biometric R&D',
                title: 'Sub-150ms Edge Optical Verification',
                desc: 'Dedicated optical lenses and offline-first cryptographic buffering engineered for zero lobby latency.',
              },
              {
                icon: Cpu,
                tone: TONES.amber,
                track: 'Embedded Hardware',
                title: 'CNC Aluminum & Thermal Prototyping',
                desc: 'Industrial enclosure design balancing passive cooling, PoE+ power delivery, and architectural minimalism.',
              },
              {
                icon: Radio,
                tone: TONES.mint,
                track: 'IoT & Telemetry Mesh',
                title: 'LoRaWAN, BLE Mesh & GNSS Telemetry',
                desc: 'Long-range factory asset monitoring and multi-constellation bus tracking wired directly to cloud APIs.',
              },
            ].map((lab) => {
              const Icon = lab.icon;
              return (
                <Tilt3DCard
                  key={lab.track}
                  onClick={() => onNavigate('/labs')}
                  className="rounded-2xl border border-white/10 bg-[#1C1C20]/95 p-6 hover:border-white/25 cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${lab.tone.darkPastel}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <Sparkline
                        data={[38, 44, 58, 52, 69, 84]}
                        tone={lab.tone.id}
                        mode="bars"
                        width={56}
                        height={22}
                      />
                    </div>
                    <div className={`font-mono text-[10px] uppercase tracking-[0.14em] ${lab.tone.darkInk}`}>
                      {lab.track}
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {lab.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {lab.desc}
                    </p>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>

          {updates.length > 0 && (
            <RevealStagger className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {updates.slice(0, 4).map((upd, idx) => {
                const updTone = getTone(idx);
                return (
                  <RevealItem key={upd.id}>
                    <Tilt3DCard
                      onClick={() => onNavigate('/labs')}
                      className="h-full rounded-2xl border border-white/10 bg-[#1C1C20]/90 p-5 hover:border-white/25 cursor-pointer"
                    >
                      <div className="space-y-1.5">
                        <div className={`font-mono text-[10px] uppercase tracking-[0.14em] ${updTone.darkInk}`}>
                          {upd.category}
                        </div>
                        <div className="font-display text-sm font-semibold text-white">
                          {upd.title}
                        </div>
                        <p className="text-xs text-zinc-400 line-clamp-2">
                          {upd.summary}
                        </p>
                      </div>
                    </Tilt3DCard>
                  </RevealItem>
                );
              })}
            </RevealStagger>
          )}
        </div>
      </RevealSection>

      {/* Section 6: Upcoming Launches — KLYRO FUTURE */}
      <RevealSection className="relative overflow-hidden pb-24">
        <AuroraField variant="cool" className="opacity-70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl pt-4 border-t border-black/10">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857] font-medium">
                06. Upcoming Launches · KLYRO FUTURE
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113] text-balance">
                Transparent release pipeline—engineered{' '}
                <span className="font-editorial-serif font-normal">toward 1 January 2027</span>.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/upcoming')}
              className="text-xs font-semibold text-[#047857] hover:opacity-80 whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              Open Full Roadmap Tracker →
            </button>
          </div>

          {/* 1 Jan 2027 Launch Countdown Strip */}
          <div className="relative overflow-hidden rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div aria-hidden="true" className="absolute top-0 inset-x-0 h-[3px] spectrum-rule" />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B45309] font-semibold">
                  Flagship Target · 1 January 2027
                </span>
                <StatusIndicator status="Coming Soon" />
              </div>
              <div className="font-display text-lg font-bold text-[#111113]">
                KLYRO NEXUS Commercial Rollout Horizon
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
              {[
                { label: 'DAYS', val: countdown.days, tone: TONES.violet },
                { label: 'HRS', val: countdown.hours, tone: TONES.amber },
                { label: 'MIN', val: countdown.minutes, tone: TONES.mint },
                { label: 'SEC', val: countdown.seconds, tone: TONES.sky },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className={`rounded-xl ${unit.tone.surface} border ${unit.tone.border} px-3 sm:px-4 py-2.5 text-center min-w-[64px]`}
                >
                  <div className={`font-display text-lg sm:text-xl font-bold tabular-nums ${unit.tone.ink}`}>
                    {String(unit.val).padStart(2, '0')}
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.14em] text-[#52525B]">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pipeline Bento Grid with 3D Hardware Placeholder Stages */}
          <RevealStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pipelineProducts.map((prod, idx) => {
              const cardTone = getCapabilityTone(prod.categorySlug);
              return (
                <RevealItem key={prod.id}>
                  <Tilt3DCard
                    onClick={() =>
                      onNavigate(prod.slug === 'klyro-nexus' ? '/nexus' : `/products/${prod.slug}`)
                    }
                    className={`h-full rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-4 ${cardTone.hoverBorder} cursor-pointer overflow-hidden`}
                  >
                    <div className="h-full flex flex-col justify-between space-y-4">
                      <div className="space-y-4">
                        <HardwareVisual
                          variant={prod.visualVariant}
                          name={prod.name}
                          status={prod.status}
                          compact
                        />
                        <div className="px-2 space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs text-[#52525B]">
                            <span className={`font-medium ${cardTone.ink}`}>{prod.categoryName}</span>
                            <span className="font-mono tabular-nums">{prod.targetLaunch}</span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <h3 className="font-display text-lg font-bold text-[#111113]">
                              {prod.name}
                            </h3>
                            <Sparkline
                              data={[22 + idx * 4, 34, 48, 62, 74 + idx * 2]}
                              tone={cardTone.id}
                              width={52}
                              height={18}
                            />
                          </div>
                          <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed line-clamp-3">
                            {prod.summary}
                          </p>
                        </div>
                      </div>
                      <div className="px-2 pt-3 border-t border-[#E2E2DF] flex items-center justify-between text-xs font-medium text-[#111113]">
                        <span>Inspect Roadmap Entry</span>
                        <ArrowRight className={`w-3.5 h-3.5 ${cardTone.ink}`} />
                      </div>
                    </div>
                  </Tilt3DCard>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </RevealSection>

      {/* Section 7: Why KLYRO? */}
      <RevealSection className="relative overflow-hidden border-t border-b border-[#E2E2DF] bg-[#FFFFFF] py-24">
        <AuroraField variant="warm" className="opacity-65" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl pt-4 border-t border-black/10">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#BE123C] font-medium">
                07. Why KLYRO?
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113] text-balance">
                Five architectural pillars behind{' '}
                <span className="font-editorial-serif font-normal">every connected device</span> we ship.
              </h2>
              <p className="text-base text-[#52525B] leading-relaxed">
                Built under Belvo Ventures Group (BVG) to deliver lasting industrial design, seamless software APIs, and cross-industry scalability.
              </p>
            </div>
            <ChartChip
              label="Platform Readiness"
              value="5 Pillars"
              delta="BVG Backed"
              tone="coral"
              mode="bars"
              data={[55, 68, 72, 84, 92, 98]}
              className="self-start md:self-auto"
            />
          </div>

          <RevealStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_KLYRO_PILLARS.map((pillar, idx) => {
              const pTone = TONES[TONE_ORDER[idx % TONE_ORDER.length]];
              return (
                <RevealItem key={pillar.index} className={idx === 0 ? 'lg:col-span-2' : ''}>
                  <Tilt3DCard className={`relative overflow-hidden h-full rounded-2xl border ${pTone.border} bg-[#F7F7F5] p-6 sm:p-7 ${pTone.hoverBorder}`}>
                    {idx === 0 && <GlideGraph tone={pTone.id} variant="light" className="opacity-55" />}
                    <div className="relative z-10 h-full flex flex-col justify-between space-y-6">
                      <div className="flex items-center justify-between gap-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg border font-mono text-xs font-semibold tabular-nums ${pTone.pastel}`}>
                          {pillar.index}.
                        </span>
                        <span className={`font-mono text-[10px] uppercase tracking-[0.14em] ${pTone.ink}`}>
                          {'telemetryCode' in pillar ? pillar.telemetryCode : `Pillar 0${idx + 1}`}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-display text-xl font-bold text-[#111113]">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-[#52525B] leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </Tilt3DCard>
                </RevealItem>
              );
            })}
          </RevealStagger>

          {/* Belvo Ventures Group (BVG) Institutional Venture Endorsement Band */}
          <div className="relative overflow-hidden rounded-2xl bg-[#121215] border border-[#27272A] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div aria-hidden="true" className="absolute top-0 inset-x-0 h-[2px] spectrum-rule" />
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-[#090610] border border-white/15 shrink-0 flex items-center justify-center">
                {bvgLogoFailed ? (
                  <span className="font-display text-lg font-extrabold tracking-[0.18em] text-white">
                    BVG
                  </span>
                ) : (
                  <img
                    src="/assets/aistudio/image_756f9620.png"
                    alt="Belvo Ventures Group (BVG) brand emblem"
                    referrerPolicy="no-referrer"
                    onError={() => setBvgLogoFailed(true)}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="space-y-2 max-w-2xl">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C4B5FD]">
                  Parent Organization · Belvo Ventures Group (BVG)
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white">
                  KLYRO is a venture by Belvo Ventures Group (BVG).
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  KLYRO operates with an independent product identity and architectural design system, supported by Belvo Ventures Group&apos;s venture infrastructure, Mumbai HQ operations, and multi-sector enterprise network.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-[#111113] hover:bg-zinc-100 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Explore KLYRO &amp; BVG</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </RevealSection>

      {/* Section 8: FAQ & Contact / Business Enquiries */}
      <RevealSection className="relative overflow-hidden py-24">
        <AuroraField variant="warm" className="opacity-55" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
          {/* Compact Questions Band */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <RevealBlock className="lg:col-span-4 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B21B6]">
                Questions
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#111113]">
                Architecture & rollout clarity.
              </h2>
              <p className="text-sm text-[#52525B] leading-relaxed">
                Need onboarding manuals, warranty plans, or enterprise API specs?
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/support')}
                className="text-xs font-medium text-[#5B21B6] hover:opacity-80 cursor-pointer"
              >
                Visit Support & Documentation Hub →
              </button>
            </RevealBlock>

            <RevealStagger className="lg:col-span-8 divide-y divide-[#E2E2DF] border-t border-b border-[#E2E2DF]">
              {FAQ_ITEMS.map((item, idx) => {
                const faqTone = getTone(idx);
                return (
                  <RevealItem key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(openFaqIndex === idx ? -1 : idx)}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-3 font-display text-sm sm:text-base font-semibold text-[#111113]">
                        <span className={`w-1.5 h-1.5 rounded-full ${faqTone.dot} shrink-0`} aria-hidden="true" />
                        <span>{item.q}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#52525B] shrink-0 transition-transform ${
                          openFaqIndex === idx ? `rotate-180 ${faqTone.ink}` : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {openFaqIndex === idx && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: KLYRO_EASE }}
                        >
                          <p className="pb-4 pl-4 text-sm text-[#52525B] leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </RevealItem>
                );
              })}
            </RevealStagger>
          </div>

          {/* Section 8 Main Conversion Split */}
          <RevealBlock className="relative overflow-hidden rounded-3xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div aria-hidden="true" className="absolute top-0 inset-x-0 h-[3px] spectrum-rule" />
            <div id="contact-enquiries" className="lg:col-span-5 space-y-5 pt-4 border-t border-black/10">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B21B6]">
                08. Contact & Business Enquiries
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113] text-balance">
                Partner with Belvo Ventures Group on{' '}
                <span className="font-editorial-serif font-normal">your hardware deployment</span>.
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                Request a hardware quotation, schedule a live KLYRO NEXUS product demo, or structure an institutional contract and OEM partnership.
              </p>
              <div className="rounded-2xl border border-[#E2E2DF] bg-[#F7F7F5] p-5 space-y-2.5 text-xs text-[#52525B]">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B45309]">
                  Mumbai HQ & Commercial Models
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#E11D48] mt-0.5 shrink-0" />
                  <span>{BELVO_HQ_INFO.hqAddress}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6D28D9]" aria-hidden="true" />
                  <span>Direct hardware sales & HaaS device subscriptions</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" aria-hidden="true" />
                  <span>Institutional contracts & Enterprise API integration</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-[#111113] pt-1">
                <a
                  href={`mailto:${BELVO_HQ_INFO.enterpriseEmail}`}
                  className="inline-flex items-center gap-2 hover:text-[#1D4ED8] transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-[#059669]" />
                  <span>{BELVO_HQ_INFO.enterpriseEmail}</span>
                </a>
                <a
                  href={`tel:${BELVO_HQ_INFO.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 text-[#52525B] hover:text-[#111113] transition-colors tabular-nums"
                >
                  <span>{BELVO_HQ_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm products={products} onSuccess={onEnquirySubmitted} />
            </div>
          </RevealBlock>
        </div>
      </RevealSection>
    </div>
  );
}
