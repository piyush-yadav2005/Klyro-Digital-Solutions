import { Download } from 'lucide-react';

const BATCH_1_PORTRAITS = [
  {
    name: 'Ed Giansante',
    role: 'Director',
    department: '01 · Leadership',
    src: '/src/assets/images/team_ed_giansante_real_1796801039788.jpg',
    filename: 'ed-giansante-klyro.jpg',
  },
  {
    name: 'Rachna Reddy',
    role: 'Product Developer',
    department: '04 · Product Development & Intelligence',
    src: '/src/assets/images/team_rachna_reddy_realphoto_1796824351368.jpg',
    filename: 'rachna-reddy-klyro.jpg',
  },
  {
    name: 'Sriyansh Bajpai',
    role: 'Software Development',
    department: '03 · Software Development',
    src: '/src/assets/images/team_sriyansh_bajpai_chest_1796822021838.jpg',
    filename: 'sriyansh-bajpai-klyro.jpg',
  },
  {
    name: 'Japesh Reddy',
    role: 'Product Developer & Data Analyst',
    department: '04 · Product Development & Intelligence',
    src: '/src/assets/images/team_japesh_reddy_real_1796750776713.jpg',
    filename: 'japesh-reddy-klyro.jpg',
  },
  {
    name: 'Pranitha Sai',
    role: 'Operating Officer',
    department: '02 · Operations',
    src: '/src/assets/images/team_pranitha_sai_real_1796750776278.jpg',
    filename: 'pranitha-sai-klyro.jpg',
  },
  {
    name: 'Piyush Yadav',
    role: 'Software Development',
    department: '03 · Software Development',
    src: '/src/assets/images/team_piyush_yadav_chest_1796822021253.jpg',
    filename: 'piyush-yadav-klyro.jpg',
  },
  {
    name: 'Sanjana Payyavula',
    role: 'Software Development',
    department: '03 · Software Development',
    src: '/src/assets/images/team_sanjana_payyavula_real_1796750190104.jpg',
    filename: 'sanjana-payyavula-klyro.jpg',
  },
  {
    name: 'Rakshitha Semala',
    role: 'Software Development',
    department: '03 · Software Development',
    src: '/src/assets/images/team_rakshitha_semala_real_1796750190477.jpg',
    filename: 'rakshitha-semala-klyro.jpg',
  },
  {
    name: 'Shaik Afshan',
    role: 'Product Intelligence & Data Analyst',
    department: '04 · Product Development & Intelligence',
    src: '/src/assets/images/team_shaik_afshan_real_1796750189062.jpg',
    filename: 'shaik-afshan-klyro.jpg',
  },
  {
    name: 'Akshansh Mishra',
    role: 'UI/UX Designer',
    department: '05 · Design',
    src: '/src/assets/images/team_akshansh_mishra_real_1796750033597.jpg',
    filename: 'akshansh-mishra-klyro.jpg',
  },
  {
    name: 'Supriya Kilari',
    role: 'Product Intelligence & Data Analyst',
    department: '04 · Product Development & Intelligence',
    src: '/src/assets/images/team_supriya_kilari_photo_1796821040222.jpg',
    filename: 'supriya-kilari-klyro.jpg',
  },
  {
    name: 'Andhavarapu Rohit',
    role: 'Product Developer & Data Analyst',
    department: '04 · Product Development & Intelligence',
    src: '/src/assets/images/team_andhavarapu_rohit_photo_1796821041461.jpg',
    filename: 'andhavarapu-rohit-klyro.jpg',
  },
  {
    name: 'Saksham Chandela',
    role: 'Software Development',
    department: '03 · Software Development',
    src: '/src/assets/images/team_saksham_chandela_chest_1796822022490.jpg',
    filename: 'saksham-chandela-klyro.jpg',
  },
];

export function TeamPreviewPage() {
  return (
    <div className="min-h-screen bg-[#090610] text-white py-14 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="space-y-2 border-b border-purple-500/20 pb-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A78BFA]">
            Portrait Review · 13 Members Ready
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
            Belvo-Style Purple T-Shirt Portraits
          </h1>
          <p className="text-sm text-zinc-400 max-w-2xl">
            Inspect each portrait both inside its circular card frame and as a full downloadable JPG across all 13 KLYRO team members.
          </p>
        </div>

        {/* Circular Belvo-Style Card Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BATCH_1_PORTRAITS.map((member) => (
            <div
              key={member.name}
              className="rounded-2xl border border-purple-500/25 bg-[#140D22] p-6 flex flex-col items-center text-center gap-4"
            >
              <div className="relative w-28 h-28 shrink-0">
                <div className="w-full h-full rounded-full bg-white overflow-hidden border border-white/10">
                  <img
                    src={member.src}
                    alt={`${member.name} portrait`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-[#7C3AED] border-2 border-[#140D22]"
                />
              </div>

              <div className="space-y-1 flex-1">
                <h2 className="font-display text-base font-bold text-white">{member.name}</h2>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A78BFA] leading-relaxed">
                  {member.role}
                </div>
              </div>

              <a
                href={member.src}
                download={member.filename}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-purple-500/30 bg-purple-950/50 hover:bg-purple-900/60 text-xs font-medium text-purple-200 transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download JPG</span>
              </a>
            </div>
          ))}
        </div>

        {/* Full-Size Original Square View */}
        <div className="space-y-4 pt-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
            Full Portrait Inspection
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BATCH_1_PORTRAITS.map((member) => (
              <div
                key={`full-${member.name}`}
                className="rounded-2xl border border-purple-500/20 bg-[#140D22] overflow-hidden"
              >
                <div className="bg-white aspect-square overflow-hidden">
                  <img
                    src={member.src}
                    alt={`${member.name} full studio portrait`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-white">{member.name}</div>
                    <div className="text-[11px] font-mono text-[#A78BFA]">{member.department}</div>
                  </div>
                  <a
                    href={member.src}
                    download={member.filename}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-semibold transition-colors shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Save</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
