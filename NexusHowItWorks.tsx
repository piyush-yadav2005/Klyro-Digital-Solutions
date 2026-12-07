import { LayoutDashboard, QrCode, Smartphone, Tablet, type LucideIcon } from 'lucide-react';
import { getTone } from '../theme/tones';
import { RevealItem, RevealStagger } from './MotionPrimitives';

interface Step {
  title: string;
  body: string;
  Icon: LucideIcon;
}

const STEPS: Step[] = [
  {
    title: 'Get a Digital Employee ID',
    body: 'Each employee receives a personal QR-based ID pass on their phone or as a printed card.',
    Icon: Smartphone,
  },
  {
    title: 'Scan at the entrance tablet',
    body: 'Employees show the QR code to the NEXUS kiosk to check in when they arrive and check out when they leave.',
    Icon: QrCode,
  },
  {
    title: 'Records sync centrally',
    body: 'Every check-in and check-out is stored with its time and branch in one central attendance record.',
    Icon: Tablet,
  },
  {
    title: 'Admins monitor and report',
    body: 'HR teams review who is present, manage records and export daily attendance from the admin dashboard.',
    Icon: LayoutDashboard,
  },
];

export function NexusHowItWorks() {
  return (
    <RevealStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {STEPS.map((step, idx) => {
        const tone = getTone(idx);
        const { Icon } = step;
        return (
          <RevealItem
            key={step.title}
            className={`relative rounded-2xl border ${tone.border} bg-[#FFFFFF] p-5 space-y-3 ${tone.hoverBorder} transition-colors`}
          >
            <div className="flex items-center justify-between">
              <div className={`inline-flex items-center px-2 py-0.5 rounded-md border font-mono text-xs tabular-nums font-semibold ${tone.pastel}`}>
                Step {idx + 1}
              </div>
              <Icon className={`w-5 h-5 ${tone.ink}`} aria-hidden="true" />
            </div>
            <div className="font-display text-base font-semibold text-[#111113]">{step.title}</div>
            <p className="text-sm text-[#52525B] leading-relaxed">{step.body}</p>
          </RevealItem>
        );
      })}
    </RevealStagger>
  );
}
