import { ArrowRight } from 'lucide-react';
import {
  AuroraField,
  GridCurtain,
  SpectrumRule,
} from '../components/Ambient';
import {
  SPECTRUM_GRADIENT_LIGHT_TEXT,
  getTone,
} from '../theme/tones';

interface TeamPageProps {
  onNavigate: (path: string) => void;
}

interface TeamMember {
  name: string;
  role: string;
  initials: string;
  photo?: string;
  imgClassName?: string;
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
        name: 'Ed Giansante',
        role: 'Director',
        initials: 'EG',
        photo: '/src/assets/images/team_ed_giansante_real_1796801039788.jpg',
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
        photo: '/src/assets/images/team_saksham_chandela_chest_1796822022490.jpg',
        imgClassName: 'object-center scale-[1.08] origin-[50%_90%]',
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
        photo: '/src/assets/images/team_sriyansh_bajpai_chest_1796822021838.jpg',
        imgClassName: 'object-center scale-[1.05] origin-[50%_88%]',
      },
      {
        name: 'Piyush Yadav',
        role: 'Software Development',
        initials: 'PY',
        photo: '/src/assets/images/team_piyush_yadav_chest_1796822021253.jpg',
      },
      {
        name: 'Sanjana Payyavula',
        role: 'Software Development',
        initials: 'SP',
        photo: '/src/assets/images/team_sanjana_payyavula_real_1796750190104.jpg',
        imgClassName: 'object-top scale-[1.32] origin-[50%_12%]',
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
        name: 'Rachna Reddy',
        role: 'Product Developer',
        initials: 'RR',
        photo: '/src/assets/images/team_rachna_reddy_real_1796756963997.jpg',
      },
      {
        name: 'Supriya Kilari',
        role: 'Product Intelligence & Data Analyst',
        initials: 'SK',
        photo: '/src/assets/images/team_supriya_kilari_photo_1796821040222.jpg',
        imgClassName: 'object-center scale-[1.25] origin-[50%_92%]',
      },
      {
        name: 'Shaik Afshan',
        role: 'Product Intelligence & Data Analyst',
        initials: 'SA',
        photo: '/src/assets/images/team_shaik_afshan_real_1796750189062.jpg',
      },
      {
        name: 'Andhavarapu Rohit',
        role: 'Product Developer & Data Analyst',
        initials: 'AR',
        photo: '/src/assets/images/team_andhavarapu_rohit_photo_1796821041461.jpg',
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
      {/* Belvo.buzz Dark Canvas + KLYRO Website Spectrum Palette Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 58% at 50% 0%, rgba(109, 40, 217, 0.22), transparent 72%)',
          }}
        />
        <AuroraField variant="dark" />
        <GridCurtain variant="dark" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <div className="inline-flex items-center justify-center pt-3 border-t border-white/15 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C4B5FD] font-medium">
            Belvo Ventures Group · The KLYRO Collective
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.04em] leading-[0.98] text-white max-w-3xl mx-auto text-balance">
            Meet the minds building{' '}
            <span className={`font-editorial-serif font-normal ${SPECTRUM_GRADIENT_LIGHT_TEXT}`}>
              KLYRO
            </span>
            .
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            Leadership, operations, software engineering, product intelligence, and design working together inside Belvo Ventures Group.
          </p>
        </div>
      </section>
      <SpectrumRule />

      {/* Hierarchical Team Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-16">
        {TEAM_HIERARCHY.map((tier, tierIdx) => {
          const tone = getTone(tierIdx);
          const countLabel =
            tier.members.length === 1
              ? '1 MEMBER'
              : `${tier.members.length} MEMBERS`;

          return (
            <section
              key={tier.id}
              id={`team-${tier.id}`}
              className="space-y-7 scroll-mt-28"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-white/10">
                <div className="space-y-1.5">
                  <div className={`font-mono text-[11px] uppercase tracking-[0.16em] font-semibold ${tone.darkInk}`}>
                    {tier.index}
                  </div>
                  <h2 className="flex items-center gap-3 font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-white">
                    <span
                      aria-hidden="true"
                      className={`inline-block w-1 h-6 rounded-full ${tone.dot} shrink-0`}
                    />
                    <span>{tier.title}</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
                    {tier.subtitle}
                  </p>
                </div>

                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 tabular-nums whitespace-nowrap shrink-0">
                  {countLabel}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
                {tier.members.map((member) => (
                  <article
                    key={`${tier.id}-${member.name}`}
                    className="rounded-2xl border border-white/10 bg-[#140D22] hover:border-white/25 hover:bg-[#19102B] transition-all duration-200 p-6 flex flex-col items-center text-center gap-4 shadow-[0_12px_32px_-18px_rgba(124,58,237,0.35)]"
                  >
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0">
                      <div
                        className="w-full h-full rounded-full bg-white overflow-hidden flex items-center justify-center"
                        style={{
                          boxShadow: `0 0 0 2px ${tone.hex}88`,
                        }}
                      >
                        {member.photo ? (
                          <img
                            src={member.photo}
                            alt={`${member.name} — ${member.role}`}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover ${member.imgClassName ?? 'object-top'}`}
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full bg-white flex flex-col items-center justify-center select-none">
                            <span className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight ${tone.ink}`}>
                              {member.initials}
                            </span>
                          </div>
                        )}
                      </div>
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-1 right-1 w-4 h-4 rounded-full ${tone.dot} border-[3px] border-[#140D22]`}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-sm sm:text-base font-bold text-white leading-snug">
                        {member.name}
                      </h3>
                      <div className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] font-medium ${tone.darkInk} leading-relaxed`}>
                        {member.role}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        {/* Dark Conversion Strip Using KLYRO Website Accent Palette */}
        <section className="relative overflow-hidden rounded-3xl bg-[#140D22] border border-white/10 text-white p-7 sm:p-10">
          <AuroraField variant="dark" />
          <GridCurtain variant="dark" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C4B5FD]">
                Deploy With KLYRO
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.03em] text-white text-balance">
                Interested in{' '}
                <span className={`font-editorial-serif font-normal ${SPECTRUM_GRADIENT_LIGHT_TEXT}`}>
                  KLYRO NEXUS
                </span>{' '}
                or working with our engineering team?
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Explore our complete attendance packages including hardware and software installation, or send an enquiry directly to our Mumbai HQ desk.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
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
        </section>
      </div>
    </div>
  );
}
