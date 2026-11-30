import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  CreditCard,
  FlaskConical,
  MapPin,
  Navigation,
  QrCode,
  Radio,
  ScanFace,
  ShieldCheck,
} from 'lucide-react';
import type { LabUpdate, Product, ProductCategory } from '../types/klyro';
import { BELVO_HQ_INFO, INDUSTRIES_DATA, WHY_KLYRO_PILLARS } from '../data/klyroContent';
import { StatusIndicator } from '../components/StatusIndicator';
import { EnquiryForm } from '../components/EnquiryForm';
import { DepthGrid3D } from '../components/DepthGrid3D';
import { Hero3DCenterpiece } from '../components/Hero3DCenterpiece';
import { Nexus3DMockup } from '../components/Nexus3DMockup';
import { HardwareVisual } from '../components/HardwareVisual';
import { Tilt3DCard } from '../components/Tilt3DCard';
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
      <section className="relative overflow-hidden studio-alabaster-glow pt-14 sm:pt-20 pb-16 border-b border-[#E2E2DF]">
        <DepthGrid3D tone="alabaster" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: KLYRO_EASE }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
                A Belvo Ventures Group Venture
              </div>

              <h1 className="font-display text-[clamp(2.5rem,5vw,4.1rem)] font-extrabold tracking-[-0.03em] text-[#111113] leading-[1.04] text-balance">
                Engineering Tomorrow.{' '}
                <span className="text-[#1D4ED8]">Connecting Today.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-xl">
                Intelligent hardware and connected technology solutions for businesses, institutions, industries, and everyday life.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/products')}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFFFFF] hover:bg-white/90 text-[#111113] text-sm font-medium border border-[#E2E2DF] hover:border-[#1D4ED8]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Discover KLYRO</span>
                  <ArrowRight className="w-4 h-4 text-[#52525B]" />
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
            className="mt-16 pt-6 border-t border-[#E2E2DF] flex flex-wrap items-center justify-between gap-6"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#52525B]">
              Engineered Inside Belvo Ventures Group (BVG)
            </span>
            <div className="flex flex-wrap items-center gap-6 sm:gap-10 font-display text-xs sm:text-sm font-semibold tracking-wider text-[#52525B]">
              <span className="text-[#111113]">BELVO VENTURES</span>
              <span>KLYRO NEXUS</span>
              <span>KLYRO LABS</span>
              <span>KLYRO FUTURE</span>
              <span className="text-[#1D4ED8]">7+ INDUSTRIES</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Explore Our Ecosystem */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 py-24 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
              02. Explore Our Ecosystem
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
              Four initial hardware pillars—built to expand into ten categories.
            </h2>
            <p className="text-base text-[#52525B] leading-relaxed">
              KLYRO is not just an attendance company. QR access, digital identity, biometrics, and GPS telemetry anchor an expanding multi-category hardware platform.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowFutureEcosystem((prev) => !prev)}
            className="px-4 py-2 rounded-xl border border-[#E2E2DF] bg-[#FFFFFF] hover:border-[#1D4ED8]/50 text-xs font-medium text-[#111113] whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto transition-colors"
          >
            {showFutureEcosystem ? 'Hide Future Verticals (6)' : 'Expand Future Verticals (6)'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <RevealStagger className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {initialCategories.map((cat) => {
              const active = cat.slug === selectedSurfaceSlug;
              const meta = SURFACE_META[cat.slug] ?? { code: 'K-SYS' };
              return (
                <RevealItem key={cat.id}>
                  <Tilt3DCard maxTilt={4} className="rounded-2xl">
                    <button
                      type="button"
                      onClick={() => setSelectedSurfaceSlug(cat.slug)}
                      className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                        active
                          ? 'bg-[#FFFFFF] border-[#1D4ED8] shadow-sm'
                          : 'bg-[#FFFFFF]/70 border-[#E2E2DF] hover:border-[#111113]/25 hover:bg-[#FFFFFF]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                              active
                                ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                                : 'bg-[#F7F7F5] border-[#E2E2DF] text-[#111113]'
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
                        <span className="font-mono text-[10px] text-[#52525B] shrink-0">
                          {meta.code}
                        </span>
                      </div>
                    </button>
                  </Tilt3DCard>
                </RevealItem>
              );
            })}
          </RevealStagger>

          {activeSurface && (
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
                    className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8"
                  >
                    <div className="space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E2DF]">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#52525B]">
                          {SURFACE_META[activeSurface.slug]?.code ?? 'K-SYS'} · Initial Hardware Pillar
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate('/solutions')}
                          className="text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer"
                        >
                          Full Solution Architecture →
                        </button>
                      </div>

                      <div className="space-y-3">
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
                          {activeSurface.name}
                        </h3>
                        <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                          {activeSurface.summary}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeSurface.capabilities.map((cap) => (
                          <div
                            key={cap}
                            className="rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] px-4 py-3 text-sm text-[#111113]"
                          >
                            · {cap}
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-[#52525B]">
                        <span>Shared API Mesh · Multi-Branch Sync · Enterprise Ready</span>
                        <button
                          type="button"
                          onClick={() => onNavigate('/products')}
                          className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer"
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
          )}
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
                className="text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer"
              >
                Explore All 10 Categories →
              </button>
            </div>
            <RevealStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {futureCategories.map((cat) => (
                <RevealItem key={cat.id}>
                  <Tilt3DCard
                    onClick={() => onNavigate('/solutions')}
                    className="h-full rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-5 hover:border-[#1D4ED8]/50 cursor-pointer"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1D4ED8]">
                      Future Vertical
                    </div>
                    <div className="font-display text-base font-bold text-[#111113] mt-1">
                      {cat.name}
                    </div>
                    <div className="text-xs text-[#52525B] mt-1.5 line-clamp-2">
                      {cat.capabilities.slice(0, 3).join(' · ')}
                    </div>
                  </Tilt3DCard>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        )}
      </RevealSection>

      {/* Section 3: Featured Product — KLYRO NEXUS (Anodized Graphite Studio Stage) */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="rounded-3xl bg-[#141416] anodized-stage border border-[#27272A] text-white p-7 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D97706] font-semibold">
                03. Featured Product
              </span>
              <StatusIndicator status="Coming Soon" showLaunchHint onDarkStage />
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white leading-tight">
              KLYRO NEXUS
            </h2>

            <p className="text-base text-zinc-400 leading-relaxed">
              Our flagship architectural entrance tablet engineered for offices, schools, colleges, and multi-branch institutions. Click inside the 3D terminal display to preview QR scan check-in, cryptographic digital ID badges, and live overtime telemetry.
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                'QR check-in & check-out',
                'Digital employee ID pass',
                'Working hours & overtime',
                'Multi-branch HR console',
              ].map((cap) => (
                <div
                  key={cap}
                  className="rounded-xl border border-[#27272A] bg-[#1C1C20] px-3.5 py-2.5 text-zinc-200 font-medium"
                >
                  · {cap}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/nexus')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Full KLYRO NEXUS Launch</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs text-[#F59E0B] tabular-nums">
                Target Launch: 1 January 2027
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Nexus3DMockup onOpenNexusPage={() => onNavigate('/nexus')} />
          </div>
        </div>
      </RevealSection>

      {/* Section 4: Solutions by Industry */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 pb-24 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
              04. Solutions by Industry
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
              Engineered for seven sectors from one connected hardware foundation.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/industries')}
            className="text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            View All 7 Industry Blueprints →
          </button>
        </div>

        {/* Interactive Industry Segmented Switcher */}
        <div className="flex flex-wrap gap-2">
          {INDUSTRIES_DATA.map((ind) => (
            <button
              key={ind.slug}
              type="button"
              onClick={() => setActiveIndustrySlug(ind.slug)}
              className={`px-4 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                activeIndustrySlug === ind.slug
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#FFFFFF] text-[#52525B] border-[#E2E2DF] hover:border-[#1D4ED8]/40 hover:text-[#111113]'
              }`}
            >
              {ind.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndustry.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: KLYRO_EASE }}
          >
            <Tilt3DCard
              maxTilt={3}
              className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8]">
                    Sector Blueprint · {activeIndustry.name}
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
                      <li key={item} className="text-sm text-[#52525B]">
                        · {item}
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
        </AnimatePresence>
      </RevealSection>

      {/* Section 5: Innovation & Research — KLYRO LABS (Anodized Graphite Studio Stage) */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-[#141416] anodized-stage border border-[#27272A] text-white p-7 sm:p-12 lg:p-14 space-y-12">
          <div className="pointer-events-none opacity-45">
            <DepthGrid3D tone="graphite" />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D97706]">
                05. Innovation & Research · KLYRO LABS
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white text-balance">
                Continuous R&D across edge AI sensors, optics, and IoT prototypes.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                KLYRO LABS serves as our embedded engineering division inside Belvo Ventures Group—prototyping custom PCB hardware, cryptographic authentication, and industrial telemetry meshes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/labs')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#27272A] bg-[#1C1C20] hover:border-white/30 text-xs font-mono uppercase tracking-[0.12em] text-white whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto transition-colors"
            >
              <span>Enter KLYRO LABS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: FlaskConical,
                track: 'Optical & Biometric R&D',
                title: 'Sub-150ms Edge Optical Verification',
                desc: 'Dedicated optical lenses and offline-first cryptographic buffering engineered for zero lobby latency.',
              },
              {
                icon: Cpu,
                track: 'Embedded Hardware',
                title: 'CNC Aluminum & Thermal Prototyping',
                desc: 'Industrial enclosure design balancing passive cooling, PoE+ power delivery, and architectural minimalism.',
              },
              {
                icon: Radio,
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
                  className="rounded-2xl border border-[#27272A] bg-[#1C1C20] p-6 hover:border-[#1D4ED8] cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#141416] border border-[#27272A] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#D97706]" />
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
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
              {updates.slice(0, 4).map((upd) => (
                <RevealItem key={upd.id}>
                  <Tilt3DCard
                    onClick={() => onNavigate('/labs')}
                    className="h-full rounded-2xl border border-[#27272A] bg-[#1C1C20] p-5 hover:border-white/25 cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D97706]">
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
              ))}
            </RevealStagger>
          )}
        </div>
      </RevealSection>

      {/* Section 6: Upcoming Launches — KLYRO FUTURE */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 pb-24 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
              06. Upcoming Launches · KLYRO FUTURE
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
              Transparent release pipeline—engineered toward 1 January 2027.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/upcoming')}
            className="text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            Open Full Roadmap Tracker →
          </button>
        </div>

        {/* 1 Jan 2027 Launch Countdown Strip */}
        <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D97706] font-semibold">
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
              { label: 'DAYS', val: countdown.days },
              { label: 'HRS', val: countdown.hours },
              { label: 'MIN', val: countdown.minutes },
              { label: 'SEC', val: countdown.seconds },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded-xl bg-[#F7F7F5] border border-[#E2E2DF] px-3 sm:px-4 py-2.5 text-center min-w-[64px]"
              >
                <div className="font-display text-lg sm:text-xl font-bold tabular-nums text-[#111113]">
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
          {pipelineProducts.map((prod) => (
            <RevealItem key={prod.id}>
              <Tilt3DCard
                onClick={() =>
                  onNavigate(prod.slug === 'klyro-nexus' ? '/nexus' : `/products/${prod.slug}`)
                }
                className="h-full rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-4 hover:border-[#1D4ED8]/50 cursor-pointer"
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
                        <span className="font-medium text-[#1D4ED8]">{prod.categoryName}</span>
                        <span className="font-mono tabular-nums">{prod.targetLaunch}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#111113]">
                        {prod.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed line-clamp-3">
                        {prod.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-2 pt-3 border-t border-[#E2E2DF] flex items-center justify-between text-xs font-medium text-[#111113]">
                    <span>Inspect Roadmap Entry</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  </div>
                </div>
              </Tilt3DCard>
            </RevealItem>
          ))}
        </RevealStagger>
      </RevealSection>

      {/* Section 7: Why KLYRO? */}
      <RevealSection className="border-t border-b border-[#E2E2DF] bg-[#FFFFFF] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="space-y-3 max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
              07. Why KLYRO?
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
              Five architectural pillars behind every connected device we ship.
            </h2>
            <p className="text-base text-[#52525B] leading-relaxed">
              Built under Belvo Ventures Group (BVG) to deliver lasting industrial design, seamless software APIs, and cross-industry scalability.
            </p>
          </div>

          <RevealStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_KLYRO_PILLARS.map((pillar, idx) => (
              <RevealItem key={pillar.index} className={idx === 0 ? 'lg:col-span-2' : ''}>
                <Tilt3DCard className="h-full rounded-2xl border border-[#E2E2DF] bg-[#F7F7F5] p-6 sm:p-7 hover:border-[#1D4ED8]/40">
                  <div className="h-full flex flex-col justify-between space-y-6">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums">
                        {pillar.index}.
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#52525B]">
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
            ))}
          </RevealStagger>
        </div>
      </RevealSection>

      {/* Section 8: FAQ & Contact / Business Enquiries */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 py-24 space-y-20">
        {/* Compact Questions Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <RevealBlock className="lg:col-span-4 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8]">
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
              className="text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer"
            >
              Visit Support & Documentation Hub →
            </button>
          </RevealBlock>

          <RevealStagger className="lg:col-span-8 divide-y divide-[#E2E2DF] border-t border-b border-[#E2E2DF]">
            {FAQ_ITEMS.map((item, idx) => (
              <RevealItem key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? -1 : idx)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-sm sm:text-base font-semibold text-[#111113]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#52525B] shrink-0 transition-transform ${
                      openFaqIndex === idx ? 'rotate-180 text-[#1D4ED8]' : ''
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
                      <p className="pb-4 text-sm text-[#52525B] leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>

        {/* Section 8 Main Conversion Split */}
        <RevealBlock className="rounded-3xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div id="contact-enquiries" className="lg:col-span-5 space-y-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8]">
              08. Contact & Business Enquiries
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111113] text-balance">
              Partner with Belvo Ventures Group on your hardware deployment.
            </h2>
            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              Request a hardware quotation, schedule a live KLYRO NEXUS product demo, or structure an institutional contract and OEM partnership.
            </p>
            <div className="rounded-2xl border border-[#E2E2DF] bg-[#F7F7F5] p-5 space-y-2.5 text-xs text-[#52525B]">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8]">
                Mumbai HQ & Commercial Models
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#1D4ED8] mt-0.5 shrink-0" />
                <span>{BELVO_HQ_INFO.hqAddress}</span>
              </div>
              <div>· Direct hardware sales & HaaS device subscriptions</div>
              <div>· Institutional contracts & Enterprise API integration</div>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#111113] pt-1">
              <ShieldCheck className="w-4 h-4 text-[#1D4ED8]" />
              <span>{BELVO_HQ_INFO.enterpriseEmail}</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm products={products} onSuccess={onEnquirySubmitted} />
          </div>
        </RevealBlock>
      </RevealSection>
    </div>
  );
}
