import type { DevelopmentStatus } from '../types/klyro';

interface StatusIndicatorProps {
  status: DevelopmentStatus;
  showLaunchHint?: boolean;
  onDarkStage?: boolean;
}

const STATUS_STYLES: Record<
  DevelopmentStatus,
  { lightBadge: string; darkBadge: string; square: string }
> = {
  Available: {
    lightBadge: 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]',
    darkBadge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    square: 'bg-[#059669]',
  },
  'Coming Soon': {
    lightBadge: 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]',
    darkBadge: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    square: 'bg-[#D97706]',
  },
  'Under Development': {
    lightBadge: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
    darkBadge: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    square: 'bg-[#1D4ED8]',
  },
  'Concept Stage': {
    lightBadge: 'bg-[#F4F4F5] text-[#52525B] border-[#E2E2DF]',
    darkBadge: 'bg-zinc-800 text-zinc-300 border-zinc-700',
    square: 'bg-[#52525B]',
  },
  Discontinued: {
    lightBadge: 'bg-rose-50 text-rose-700 border-rose-200',
    darkBadge: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    square: 'bg-rose-600',
  },
};

export function StatusIndicator({
  status,
  showLaunchHint = false,
  onDarkStage = false,
}: StatusIndicatorProps) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES['Concept Stage'];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border font-mono text-[10px] uppercase tracking-[0.14em] font-medium whitespace-nowrap shrink-0 ${
        onDarkStage ? style.darkBadge : style.lightBadge
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-[1px] ${style.square}`} aria-hidden="true" />
      <span>
        {status}
        {showLaunchHint && status === 'Coming Soon' ? ' · JAN 1, 2027' : ''}
      </span>
    </span>
  );
}
