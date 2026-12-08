import { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  CreditCard,
  Menu,
  Navigation,
  QrCode,
  ScanFace,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function navigate(path: string) {
    setMegaOpen(false);
    setMobileOpen(false);
    onNavigate(path);
  }

  const isActive = (prefix: string) =>
    prefix === '/' ? currentPath === '/' : currentPath.startsWith(prefix);

  return (
    <header ref={navRef} className="sticky top-0 z-40 w-full">
      {/* Dismissible Hardware Launch Strip */}
      {bannerVisible && (
        <div className="hidden sm:block bg-[#141416] text-zinc-200 border-b border-[#27272A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3 truncate">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D97706] font-semibold">
                KLYRO NEXUS
              </span>
              <span className="text-zinc-300 truncate">
                Smart workplace & institutional hardware terminal — targeting 1 January 2027 commercial launch.
              </span>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/nexus')}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-white hover:text-[#D97706] transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore NEXUS →
              </button>
              <button
                type="button"
                onClick={() => setBannerVisible(false)}
                aria-label="Dismiss announcement bar"
                className="text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Sticky Studio Bar */}
      <div className="w-full bg-[#F7F7F5]/85 backdrop-blur-xl border-b border-[#E2E2DF] text-[#111113]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Wordmark */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-lg py-1 whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="KLYRO Home"
          >
            <BrandMark variant="default" />
          </button>

          {/* Zone 2: Concise Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#52525B]">
            <button
              type="button"
              onClick={() => setMegaOpen(!megaOpen)}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#111113] cursor-pointer ${
                megaOpen || isActive('/solutions') || isActive('/nexus')
                  ? 'text-[#111113]'
                  : ''
              }`}
              aria-expanded={megaOpen}
            >
              <span>Platform</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#52525B] transition-transform ${
                  megaOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {[
              { path: '/products', label: 'Products' },
              { path: '/industries', label: 'Industries' },
              { path: '/labs', label: 'KLYRO LABS' },
              { path: '/team', label: 'Team' },
              { path: '/about', label: 'About' },
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                className={`whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#111113] cursor-pointer ${
                  isActive(item.path)
                    ? 'text-[#111113] underline underline-offset-8 decoration-[#1D4ED8] decoration-2'
                    : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Enquire + Get Started CTAs & Mobile Drawer Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="hidden md:inline-flex items-center justify-center px-3.5 py-2 text-xs font-medium text-[#111113] border border-[#E2E2DF] bg-[#FFFFFF] hover:border-[#1D4ED8]/50 hover:bg-[#F7F7F5] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Enquire Now
            </button>
            <button
              type="button"
              onClick={() => navigate('/nexus#pricing')}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E2E2DF] bg-white text-[#52525B] hover:text-[#111113] transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Platform Dropdown */}
        {megaOpen && (
          <div className="hidden lg:block border-t border-[#E2E2DF] bg-[#FFFFFF]/95 backdrop-blur-xl text-[#111113] shadow-xl">
            <div className="max-w-7xl mx-auto px-6 py-7 space-y-6">
              <div className="grid grid-cols-12 gap-6 items-stretch">
                <div className="col-span-8 space-y-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#52525B]">
                    Hardware Surfaces & Solutions
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {
                        route: '/nexus',
                        title: 'KLYRO NEXUS',
                        desc: 'Smart entrance terminal & QR attendance',
                        icon: QrCode,
                      },
                      {
                        route: '/solutions',
                        title: 'Digital Identity',
                        desc: 'Employee & student smart passes',
                        icon: CreditCard,
                      },
                      {
                        route: '/solutions',
                        title: 'Biometric Systems',
                        desc: 'Face & fingerprint access terminals',
                        icon: ScanFace,
                      },
                      {
                        route: '/solutions',
                        title: 'GPS & Mobility',
                        desc: 'School bus & fleet route telemetry',
                        icon: Navigation,
                      },
                    ].map((card) => {
                      const Icon = card.icon;
                      return (
                        <button
                          key={card.title}
                          type="button"
                          onClick={() => navigate(card.route)}
                          className="flex items-start gap-3 p-3.5 rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] hover:border-[#1D4ED8]/50 hover:bg-white text-left transition-colors cursor-pointer"
                        >
                          <div className="w-9 h-9 rounded-lg border border-[#E2E2DF] bg-white text-[#1D4ED8] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-display font-semibold text-[#111113]">
                              {card.title}
                            </div>
                            <div className="text-xs text-[#52525B] mt-0.5">{card.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Featured Anodized Graphite Studio Card */}
                <div className="col-span-4 rounded-2xl bg-[#141416] border border-[#27272A] text-white p-5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D97706]">
                      Target Launch · 01 Jan 2027
                    </div>
                    <div className="font-display text-base font-bold leading-snug">
                      One hardware architecture, ten expandable categories.
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Explore how KLYRO bridges entrance terminals, biometrics, GPS tracking, and IoT under Belvo Ventures Group.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/upcoming')}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-white hover:text-[#D97706] pt-4 cursor-pointer transition-colors"
                  >
                    <span>View Launch Roadmap</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Quick Sub-Links Strip */}
              <div className="pt-4 border-t border-[#E2E2DF] flex items-center justify-between text-xs text-[#52525B]">
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => navigate('/upcoming')}
                    className="hover:text-[#111113] cursor-pointer"
                  >
                    Upcoming Launches
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/industries')}
                    className="hover:text-[#111113] cursor-pointer"
                  >
                    Industries (7)
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/support')}
                    className="hover:text-[#111113] cursor-pointer"
                  >
                    Support & API
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="hover:text-[#111113] cursor-pointer"
                  >
                    Contact Us
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/admin')}
                  className="inline-flex items-center gap-1.5 font-medium text-[#111113] hover:text-[#1D4ED8] cursor-pointer transition-colors"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Admin Operations Console</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E2DF] bg-[#FFFFFF]/95 backdrop-blur-xl px-4 py-5 space-y-1.5 max-h-[82vh] overflow-y-auto shadow-2xl">
          {[
            { path: '/', label: 'Home' },
            { path: '/about', label: 'About KLYRO' },
            { path: '/team', label: 'Our Team' },
            { path: '/products', label: 'Products' },
            { path: '/solutions', label: 'Solutions' },
            { path: '/industries', label: 'Industries' },
            { path: '/nexus', label: 'KLYRO NEXUS' },
            { path: '/labs', label: 'Innovation & Research (KLYRO LABS)' },
            { path: '/upcoming', label: 'Upcoming Launches (KLYRO FUTURE)' },
            { path: '/support', label: 'Support & API' },
            { path: '/contact', label: 'Contact Us' },
            { path: '/admin', label: 'Admin Dashboard' },
          ].map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate(item.path)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                currentPath === item.path
                  ? 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]'
                  : 'text-[#52525B] hover:bg-[#F7F7F5] hover:text-[#111113]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 mt-2 border-t border-[#E2E2DF] grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full py-2.5 rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] text-xs font-semibold text-[#111113] cursor-pointer"
            >
              Enquire Now
            </button>
            <button
              type="button"
              onClick={() => navigate('/nexus#pricing')}
              className="w-full py-2.5 rounded-xl bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
            >
              Get Started →
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
