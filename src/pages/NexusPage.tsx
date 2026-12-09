import { useEffect, useState, type FormEvent } from 'react';
import {
  BarChart3,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Cpu,
  Fingerprint,
  IdCard,
  Layers,
  LayoutDashboard,
  QrCode,
  ScanFace,
  Shield,
  Timer,
  Wifi,
} from 'lucide-react';
import type { Product } from '../types/klyro';
import { Nexus3DMockup } from '../components/Nexus3DMockup';
import { NexusSimulator } from '../components/NexusSimulator';
import { NexusAdminDashboard } from '../components/NexusAdminDashboard';
import { NexusHowItWorks } from '../components/NexusHowItWorks';
import { NexusKioskScan } from '../components/NexusKioskScan';
import { NexusPricing } from '../components/NexusPricing';
import { RevealSection } from '../components/MotionPrimitives';
import { StatusIndicator } from '../components/StatusIndicator';
import { Tilt3DCard } from '../components/Tilt3DCard';
import {
  AuroraField,
  ChartChip,
  GlideGraph,
  GridCurtain,
  SpectrumRule,
} from '../components/Ambient';
import { SPECTRUM_GRADIENT_LIGHT_TEXT, getTone } from '../theme/tones';

interface NexusPageProps {
  nexusProduct?: Product;
  onDemoBooked: () => void;
}

const SECTION_LINKS = [
  { id: 'nexus-simulator', label: 'Live demo' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'features', label: 'Features' },
  { id: 'kiosk', label: 'Tablet kiosk' },
  { id: 'admin-dashboard', label: 'Admin dashboard' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'book-nexus-demo', label: 'Book a demo' },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white transition-colors';

const SYSTEM_CAPABILITIES = [
  {
    title: 'QR-Based Attendance',
    description: 'Employees can mark attendance quickly using dynamic, encrypted QR codes at any entrance.',
    badge: 'Fast & Contactless',
    icon: QrCode,
    image: '/src/assets/images/klyro_nexus_human_1796826168102.jpg',
    imageAlt: 'Employee scanning a QR pass on a smartphone at a wall-mounted KLYRO NEXUS entrance terminal',
  },
  {
    title: 'Digital Employee ID',
    description: 'Cryptographic digital identification issued directly to employee mobile devices and smart badges.',
    badge: 'Easy Identification',
    icon: IdCard,
    image: '/src/assets/images/klyro_digital_id_single_1796826206007.jpg',
    imageAlt: 'Person tapping an NFC employee credential card against a smartphone over an office desk',
  },
  {
    title: 'Check-in & Check-out Tracking',
    description: 'Maintain accurate, timestamped employee entry and exit records across every shift.',
    badge: 'Accurate Records',
    icon: Clock,
    image: '/src/assets/images/klyro_feat_checkin_log_1796741991426.jpg',
    imageAlt: 'Live workplace check-in and check-out entry and exit tracking interface',
  },
  {
    title: 'Real-Time HR Notifications',
    description: 'Instant alerts for employee attendance activities, late arrivals, and threshold exceptions.',
    badge: 'Stay Informed',
    icon: Bell,
    image: '/src/assets/images/klyro_feat_hr_notify_1796741993496.jpg',
    imageAlt: 'HR manager receiving real-time mobile and desktop attendance notifications',
  },
  {
    title: 'Overtime Tracking',
    description: 'Monitor and record additional working hours automatically for payroll and compliance accuracy.',
    badge: 'Track Extra Hours',
    icon: Timer,
    image: '/src/assets/images/klyro_feat_overtime_1796741993997.jpg',
    imageAlt: 'Overtime tracking hours summary showing regular and extra shift hours',
  },
  {
    title: 'Multi-Branch Management',
    description: 'Manage attendance rules, entrances, and employee records seamlessly across multiple locations.',
    badge: 'Centralised Control',
    icon: Building2,
    image: '/src/assets/images/klyro_feat_multibranch_1796741992006.jpg',
    imageAlt: 'Multi-branch attendance management overview across regional office locations',
  },
  {
    title: 'Centralised Dashboard',
    description: 'Access live attendance records, branch telemetry, and oversight controls from one unified platform.',
    badge: 'Real-Time Overview',
    icon: LayoutDashboard,
    image: '/src/assets/images/klyro_feat_central_dash_1796741992515.jpg',
    imageAlt: 'Centralised KLYRO attendance analytics dashboard on an executive laptop',
  },
  {
    title: 'Attendance Reports',
    description: 'Maintain accessible, export-ready attendance records and audit logs for HR and management.',
    badge: 'Data-Driven Decisions',
    icon: BarChart3,
    image: '/src/assets/images/klyro_feat_attendance_reports_1796741995070.jpg',
    imageAlt: 'Export-ready monthly attendance reports and analytics summary',
  },
];

export function NexusPage({ nexusProduct, onDemoBooked }: NexusPageProps) {
  const [organization, setOrganization] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('2026-12-15');
  const [branchCount, setBranchCount] = useState('1–3 Locations');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookedId, setBookedId] = useState<string | null>(null);

  // Support deep links such as /nexus#pricing once the page has rendered.
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (!id) return;
    const timer = window.setTimeout(() => scrollToSection(id), 150);
    return () => window.clearTimeout(timer);
  }, []);

  const specs = nexusProduct?.specs ?? [];

  async function handleDemoSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!organization.trim() || !contactName.trim() || !email.trim()) {
      setError('Please enter organization, contact name, and business email.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/v1/demos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          organization,
          contactName,
          email,
          preferredDate,
          branchCount,
          focusProduct: 'KLYRO NEXUS',
          notes,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Could not schedule demonstration.');
        return;
      }
      setBookedId(data.id);
      setOrganization('');
      setContactName('');
      setEmail('');
      setNotes('');
      onDemoBooked();
    } catch {
      setError('Network error while booking your demo.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[#F7F7F5] text-[#111113] space-y-20 pb-16">
      {/* Anodized Graphite Hardware Stage Hero */}
      <div>
        <section className="relative overflow-hidden bg-[#121215] anodized-stage text-white py-14 sm:py-20">
          <AuroraField variant="dark" />
          <GridCurtain variant="dark" />
          <GlideGraph tone="sky" variant="dark" className="opacity-45" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.16em] text-[#FCD34D]">
                <span>Initial Flagship Product</span>
                <StatusIndicator status="Coming Soon" showLaunchHint onDarkStage />
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] leading-[0.96]">
                <span className={SPECTRUM_GRADIENT_LIGHT_TEXT}>KLYRO NEXUS</span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                A smart workplace and institutional management terminal engineered for the entrances of corporate offices, schools, colleges, and multi-branch establishments.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <ChartChip
                  dark
                  label="Decode Latency"
                  value="142 ms"
                  delta="Edge Core"
                  tone="sky"
                  mode="bars"
                  data={[48, 44, 52, 60, 58, 72]}
                />
                <ChartChip
                  dark
                  label="Target Rollout"
                  value="01 Jan 2027"
                  delta="Pilot Open"
                  tone="amber"
                  data={[25, 38, 52, 64, 78, 92]}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <a
                  href="#pricing"
                  className="w-full sm:w-auto text-center px-6 py-3.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Get Started · View Plans
                </a>
                <a
                  href="#nexus-simulator"
                  className="w-full sm:w-auto text-center px-5 py-3.5 rounded-xl bg-[#1C1C20] hover:bg-[#27272A] text-white text-sm font-medium border border-white/15 transition-colors whitespace-nowrap shrink-0"
                >
                  Try Interactive Terminal
                </a>
                <a
                  href="#book-nexus-demo"
                  className="w-full sm:w-auto text-center px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-medium border border-white/15 transition-colors whitespace-nowrap shrink-0"
                >
                  Enquire Now
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-zinc-400">
                <div>
                  Target Launch:{' '}
                  <span className="text-[#FCD34D] font-semibold font-mono">
                    1 January 2027
                  </span>
                </div>
                <div>
                  Series:{' '}
                  <span className="text-white font-medium">
                    Entrance Hardware Platform
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Nexus3DMockup compact />
            </div>
          </div>
        </section>
        <SpectrumRule />
        <nav
          aria-label="KLYRO NEXUS page sections"
          className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 flex flex-wrap gap-2"
        >
          {SECTION_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-medium border border-[#E2E2DF] bg-[#FFFFFF] text-[#52525B] hover:text-[#111113] hover:border-[#6D28D9]/60 transition-colors whitespace-nowrap cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Interactive Product Demonstration Section */}
      <section id="nexus-simulator" className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6 scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl pt-4 border-t border-black/10">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1D4ED8] font-medium">
              01. Live Product Demonstration
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113]">
              Experience the KLYRO NEXUS{' '}
              <span className="font-editorial-serif font-normal">entrance workflow</span>.
            </h2>
            <p className="text-sm sm:text-base text-[#52525B]">
              Switch branches, simulate QR employee check-in and check-out events via the live backend API, inspect digital ID credentials, and view real-time HR monitoring.
            </p>
          </div>
          {nexusProduct && <StatusIndicator status={nexusProduct.status} />}
        </div>

        <NexusSimulator />
      </section>

      {/* How It Works */}
      <RevealSection id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 scroll-mt-28">
        <div className="space-y-2 max-w-2xl pt-4 border-t border-black/10">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0369A1] font-medium">
            02. How It Works
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113]">
            From QR scan to{' '}
            <span className="font-editorial-serif font-normal">attendance record</span> in four steps.
          </h2>
        </div>
        <NexusHowItWorks />
      </RevealSection>

      {/* System Capabilities Grid */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 scroll-mt-28">
        <div className="space-y-2 max-w-2xl pt-4 border-t border-black/10">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B21B6] font-medium">
            03. Core System Capabilities
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113]">
            Eight core operational systems inside{' '}
            <span className="font-editorial-serif font-normal">one architectural platform</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SYSTEM_CAPABILITIES.map((cap, idx) => {
            const cTone = getTone(idx);
            const Icon = cap.icon;
            return (
              <Tilt3DCard
                key={cap.title}
                className={`rounded-2xl border ${cTone.border} bg-[#FFFFFF] p-4 sm:p-5 ${cTone.hoverBorder}`}
              >
                <div className="h-full flex flex-col justify-between gap-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${cTone.pastel}`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-sm font-bold text-[#111113] leading-snug">
                        {cap.title}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-[#52525B] leading-relaxed">
                      {cap.description}
                    </p>
                    <div className="w-full h-28 rounded-xl overflow-hidden border border-[#E2E2DF] bg-[#F7F7F5]">
                      <img
                        src={cap.image}
                        alt={cap.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  </div>

                  <div
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-medium w-fit ${cTone.pastel}`}
                  >
                    <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{cap.badge}</span>
                  </div>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Expandable Access-Control & Biometric Integrations Callout */}
        <div className="relative overflow-hidden rounded-2xl border border-[#DDD6FE] bg-[#FFFFFF] p-6 sm:p-7 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#6D28D9] via-[#0284C7] to-[#059669]" />
          <div className="pl-2 space-y-2 max-w-xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B21B6] font-semibold">
              Optional Access-Control Integrations
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#111113]">
              Ready for fingerprint and face-recognition authentication
            </h3>
            <p className="text-sm text-[#52525B] leading-relaxed">
              Beyond QR-Based Attendance and Digital Employee IDs, KLYRO supports modular access-control integrations—allowing organizations to add optical fingerprint readers, 3D infrared face-recognition authentication, and physical door-relay or turnstile triggers on the same unified platform.
            </p>
          </div>
          <div className="pl-2 xl:pl-0 flex flex-wrap items-center gap-3 shrink-0">
            <div className="rounded-xl border border-[#DDD6FE] bg-[#F3EEFF] px-3.5 py-2.5 flex items-center gap-2.5">
              <Fingerprint className="w-4 h-4 text-[#5B21B6] shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#111113]">Fingerprint Auth</span>
            </div>
            <div className="rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] px-3.5 py-2.5 flex items-center gap-2.5">
              <ScanFace className="w-4 h-4 text-[#0369A1] shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#111113]">Face Recognition</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-28 h-24 sm:w-32 sm:h-24 shrink-0 rounded-xl overflow-hidden border border-[#E2E2DF] bg-[#F7F7F5]">
                <img
                  src="/src/assets/images/klyro_bioedge_human_1796826170759.jpg"
                  alt="User touching the optical biometric sensor on a wall-mounted KLYRO BioEdge terminal"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div className="w-28 h-24 sm:w-32 sm:h-24 shrink-0 rounded-xl overflow-hidden border border-[#E2E2DF] bg-[#F7F7F5]">
                <img
                  src="/src/assets/images/klyro_security_v2_1796827989361.jpg"
                  alt="Person unlocking an obsidian biometric smart door lock on an office door"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Deployment Conversion Strip */}
        <div className="rounded-2xl bg-[#121215] border border-[#27272A] text-white p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1">
            <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em]">
              Ready to deploy KLYRO at your workplace?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300">
              Packages start from ₹7,000 and include both the KLYRO system hardware and full software installation.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('book-nexus-demo')}
              className="px-5 py-2.5 rounded-xl border border-white/20 bg-[#1C1C20] hover:bg-[#27272A] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Enquire Now
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('pricing')}
              className="px-5 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Get Started →
            </button>
          </div>
        </div>
      </section>

      {/* Tablet Kiosk & QR Scanning Interface */}
      <RevealSection id="kiosk" className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 scroll-mt-28">
        <div className="space-y-2 max-w-2xl pt-4 border-t border-black/10">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C026D3] font-medium">
            04. Tablet Kiosk &amp; QR Scanning
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113]">
            One tablet at the door,{' '}
            <span className="font-editorial-serif font-normal">simple for every employee</span>.
          </h2>
        </div>
        <NexusKioskScan />
      </RevealSection>

      {/* Admin Dashboard Mockup */}
      <RevealSection id="admin-dashboard" className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 scroll-mt-28">
        <div className="space-y-2 max-w-2xl pt-4 border-t border-black/10">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#047857] font-medium">
            05. Admin Dashboard
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113]">
            Monitor, manage and report on{' '}
            <span className="font-editorial-serif font-normal">attendance in one place</span>.
          </h2>
          <p className="text-sm sm:text-base text-[#52525B]">
            Try the sample dashboard: filter by branch, search employees, check someone out and export the records.
          </p>
        </div>
        <NexusAdminDashboard />
      </RevealSection>

      {/* Pricing */}
      <RevealSection id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 scroll-mt-28">
        <div className="space-y-2 max-w-2xl pt-4 border-t border-black/10">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B45309] font-medium">
            06. Pricing
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.04em] leading-[0.96] text-[#111113]">
            Plans that grow from{' '}
            <span className="font-editorial-serif font-normal">one entrance to every branch</span>.
          </h2>
          <p className="text-sm sm:text-base text-[#52525B]">
            Choose a flexible subscription duration covering the KLYRO system hardware along with complete software installation.
          </p>
        </div>
        <NexusPricing
          onRequestQuote={() => scrollToSection('book-nexus-demo')}
          onEnquire={() => scrollToSection('book-nexus-demo')}
        />
      </RevealSection>

      {/* Hardware Architecture & Demo Booking */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-28">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0369A1] font-medium">
              07. Hardware Engineering
            </div>
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#111113]">
              Target Technical Specifications
            </h3>
          </div>

          <div className="divide-y divide-[#E2E2DF]">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span className="text-xs font-medium text-[#52525B]">{spec.label}</span>
                <span className="text-sm font-medium text-[#111113] sm:text-right font-mono tabular-nums">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#E2E2DF] text-xs text-[#52525B]">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#6D28D9]" />
              <span>Edge Compute</span>
            </div>
            <div className="flex items-center gap-2">
              <Wifi className="w-4 h-4 text-[#0284C7]" />
              <span>PoE+ & Wi-Fi 6</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#059669]" />
              <span>Encrypted Sync</span>
            </div>
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#D97706]" />
              <span>Cloud API Ready</span>
            </div>
          </div>
        </div>

        {/* Demo Booking Form */}
        <div
          id="book-nexus-demo"
          className="scroll-mt-28 relative overflow-hidden lg:col-span-5 rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8 space-y-5"
        >
          <AuroraField variant="warm" className="opacity-45" />
          <div className="relative z-10 flex items-center gap-2 text-xs font-medium text-[#B45309]">
            <Calendar className="w-4 h-4" />
            <span>Schedule Live Demo · Pilot Cohort</span>
          </div>
          <h3 className="relative z-10 font-display text-xl font-bold tracking-[-0.02em] text-[#111113]">
            Book a KLYRO NEXUS Demonstration
          </h3>

          {bookedId ? (
            <div className="space-y-4 py-4">
              <CheckCircle2 className="w-8 h-8 text-[#059669]" />
              <div className="text-base font-semibold text-[#111113]">
                Demonstration Request Confirmed
              </div>
              <p className="text-sm text-[#52525B]">
                Reference <span className="font-mono text-[#1D4ED8]">{bookedId}</span> has been scheduled for review. Our engineering team will share calendar details ahead of the 1 January 2027 rollout.
              </p>
              <button
                type="button"
                onClick={() => setBookedId(null)}
                className="px-4 py-2 text-xs font-medium text-[#1D4ED8] border border-[#BFDBFE] rounded-xl hover:bg-[#EFF6FF] cursor-pointer"
              >
                Book Another Session
              </button>
            </div>
          ) : (
            <form onSubmit={handleDemoSubmit} className="space-y-4">
              <div>
                <label htmlFor="demo-org" className="block text-xs font-medium text-[#111113] mb-1">
                  Organization / Institution *
                </label>
                <input
                  id="demo-org"
                  type="text"
                  required
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Organization name"
                  className={INPUT_CLASS}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="demo-name" className="block text-xs font-medium text-[#111113] mb-1">
                    Your Name *
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full name"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="demo-email" className="block text-xs font-medium text-[#111113] mb-1">
                    Email *
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@org.com"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="demo-date" className="block text-xs font-medium text-[#111113] mb-1">
                    Preferred Date
                  </label>
                  <input
                    id="demo-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="demo-branches" className="block text-xs font-medium text-[#111113] mb-1">
                    Branch Count
                  </label>
                  <select
                    id="demo-branches"
                    value={branchCount}
                    onChange={(e) => setBranchCount(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    <option value="1–3 Locations">1–3 Locations</option>
                    <option value="4–10 Locations">4–10 Locations</option>
                    <option value="10+ Enterprise Campuses">10+ Enterprise Campuses</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="demo-notes" className="block text-xs font-medium text-[#111113] mb-1">
                  Focus Areas
                </label>
                <textarea
                  id="demo-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="QR attendance, overtime rules, HRIS sync..."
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
                className="w-full py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Scheduling...' : 'Request Demonstration'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
