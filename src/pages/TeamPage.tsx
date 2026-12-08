import { ArrowRight } from 'lucide-react';
import { SpectrumRule } from '../components/Ambient';

interface TeamPageProps {
  onNavigate: (path: string) => void;
}

interface TeamMember {
  name: string;
  role: string;
  initials: string;
  photo?: string;
}

interface TeamTier {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  members: TeamMember[];
}

const TEAM_HIERARCHY: TeamTier[] = [
  {
    id: 'leadership',
    index: '01 · Leadership',
    title: 'Executive Leadership',
    subtitle: 'Strategic vision, group governance, and global venture direction.',
    members: [
      {
        name: 'Andrew Line',
        role: 'Director',
        initials: 'AL',
      },
    ],
  },
  {
    id: 'operations',
    index: '02 · Operations',
    title: 'Operations Management',
    subtitle: 'Cross-functional execution, deployment readiness, and venture operations.',
    members: [
      {
        name: 'Pranitha Sai',
        role: 'Operating Officer',
        initials: 'PS',
        photo: '/src/assets/images/team_pranitha_sai_real_1796750776278.jpg',
      },
    ],
  },
  {
    id: 'software-development',
    index: '03 · Software Development',
    title: 'Software Engineering',
    subtitle: 'Platform architecture, edge firmware sync, APIs, and workforce applications.',
    members: [
      {
        name: 'Saksham Chandela',
        role: 'Software Development',
        initials: 'SC',
      },
      {
        name: 'Rakshitha Semala',
        role: 'Software Development',
        initials: 'RS',
        photo: '/src/assets/images/team_rakshitha_semala_real_1796750190477.jpg',
      },
      {
        name: 'Sriyansh Bajpai',
        role: 'Software Development',
        initials: 'SB',
        photo: '/src/assets/images/team_sriyansh_bajpai_real_1796750775318.jpg',
      },
      {
        name: 'Piyush Yadav',
        role: 'Software Development',
        initials: 'PY',
        photo: '/src/assets/images/team_piyush_yadav_real_1796750188239.jpg',
      },
      {
        name: 'Sanjana Payyavula',
        role: 'Software Development',
        initials: 'SP',
        photo: '/src/assets/images/team_sanjana_payyavula_real_1796750190104.jpg',
      },
    ],
  },
  {
    id: 'product-intelligence',
    index: '04 · Product Development & Intelligence',
    title: 'Product Development & Intelligence',
    subtitle: 'Hardware-software product engineering, analytics, and operational intelligence.',
    members: [
      {
        name: 'Rachna',
        role: 'Product Developer',
        initials: 'R',
      },
      {
        name: 'Supriya',
        role: 'Product Intelligence & Data Analyst',
        initials: 'S',
      },
      {
        name: 'Shaik Afshan',
        role: 'Product Intelligence & Data Analyst',
        initials: 'SA',
        photo: '/src/assets/images/team_shaik_afshan_real_1796750189062.jpg',
      },
      {
        name: 'Rohit',
        role: 'Product Developer & Data Analyst',
        initials: 'R',
      },
      {
        name: 'Japesh Reddy',
        role: 'Product Developer & Data Analyst',
        initials: 'JR',
        photo: '/src/assets/images/team_japesh_reddy_real_1796750776713.jpg',
      },
    ],
  },
  {
    id: 'design',
    index: '05 · Design',
    title: 'UI/UX & Product Design',
    subtitle: 'Architectural hardware interfaces, kiosk workflows, and visual systems.',
    members: [
      {
        name: 'Akshansh Mishra',
        role: 'UI/UX Designer',
        initials: 'AM',
        photo: '/src/assets/images/team_akshansh_mishra_real_1796750033597.jpg',
      },
    ],
  },
];

export function TeamPage({ onNavigate }: TeamPageProps) {
  return (
    <div className="min-h-screen bg-[#090610] text-white">
      {/* Belvo-Aligned Obsidian-Violet Team Stage Header */}
      <section className="relative overflow-hidden border-b border-purple-500/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(124, 58, 237, 0.2), transparent 72%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-14 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A78BFA]">
            <span className="w-2 h-2 rounded-full bg-[#7C3AED]" aria-hidden="true" />
            <span>Belvo Ventures Group · KLYRO Team</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[0.98] text-white">
                Meet the minds building{' '}
                <span className="font-editorial-serif font-normal text-[#C4B5FD]">
                  KLYRO
                </span>
                .
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Leadership, operations, software engineering, product intelligence, and design working together inside Belvo Ventures Group.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {TEAM_HIERARCHY.map((tier) => (
                <a
                  key={tier.id}
                  href={`#team-${tier.id}`}
                  className="px-3 py-1.5 rounded-xl border border-purple-500/25 bg-[#140D22] hover:border-purple-400/50 text-xs font-mono text-[#C4B5FD] transition-colors whitespace-nowrap"
                >
                  {tier.index}
                </a>
              ))}
            </div>
          </div>
        </div>
        <SpectrumRule />
      </section>

      {/* Hierarchical Team Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        {TEAM_HIERARCHY.map((tier) => (
          <section
            key={tier.id}
            id={`team-${tier.id}`}
            className="space-y-6 scroll-mt-28"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-purple-500/20">
              <div className="space-y-1">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A78BFA] font-semibold">
                  {tier.index}
                </div>
                <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-white">
                  {tier.title}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
                {tier.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
              {tier.members.map((member) => (
                <article
                  key={`${tier.id}-${member.name}`}
                  className="rounded-2xl border border-[#7C3AED]/20 bg-[#140D22] hover:border-[#8B5CF6]/55 hover:bg-[#19102B] transition-all p-6 flex flex-col items-center text-center gap-4 shadow-[0_12px_32px_-18px_rgba(124,58,237,0.35)]"
                >
                  <div className="relative">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white overflow-hidden ring-2 ring-purple-500/20 flex items-center justify-center">
                      {member.photo ? (
                        <img
                          src={member.photo}
                          alt={`${member.name} — ${member.role}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full bg-white flex flex-col items-center justify-center select-none">
                          <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#5B21B6]">
                            {member.initials}
                          </span>
                        </div>
                      )}
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-[#7C3AED] border-[3px] border-[#140D22]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-sm sm:text-base font-bold text-white leading-snug">
                      {member.name}
                    </h3>
                    <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#A78BFA] leading-relaxed">
                      {member.role}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        {/* Bottom Conversion Strip */}
        <div className="rounded-2xl border border-purple-500/25 bg-[#140D22] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A78BFA]">
              Deploy With KLYRO
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Interested in KLYRO NEXUS or working with our engineering team?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              Explore our complete attendance packages including hardware and software installation, or send an enquiry directly to our Mumbai HQ desk.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-5 py-2.5 rounded-xl border border-purple-500/30 bg-[#1B1230] hover:bg-[#241840] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Enquire Now
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/nexus#pricing')}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
