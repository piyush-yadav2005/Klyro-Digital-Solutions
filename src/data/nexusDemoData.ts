/**
 * KLYRO NEXUS — sample / demo data used by the website mockups.
 *
 * Every value in this file is illustrative. It does NOT represent a real
 * company, customer or employee. Replace with live API data when the
 * attendance backend is connected (see README → "Pending backend integrations").
 */

export type AttendanceStatus = 'Checked In' | 'Checked Out' | 'Late' | 'Absent';

export interface DemoAttendanceRow {
  id: string;
  name: string;
  code: string;
  branch: string;
  checkIn: string;
  checkOut: string;
  hours: string;
  status: AttendanceStatus;
}

export const DEMO_BRANCHES = ['Bengaluru HQ', 'Mumbai Tech Park', 'Pune Campus'] as const;

export const DEMO_TOTALS = {
  totalEmployees: 248,
  present: 214,
  absent: 22,
  onLeave: 12,
  late: 12,
} as const;

export const DEMO_BRANCH_SUMMARY = [
  { branch: 'Bengaluru HQ', present: 92, total: 104 },
  { branch: 'Mumbai Tech Park', present: 71, total: 82 },
  { branch: 'Pune Campus', present: 51, total: 62 },
] as const;

/** Check-ins per 30-minute window, 07:30 → 10:30 (sample). */
export const DEMO_CHECKIN_WINDOWS = [
  { label: '07:30', count: 12 },
  { label: '08:00', count: 38 },
  { label: '08:30', count: 71 },
  { label: '09:00', count: 58 },
  { label: '09:30', count: 24 },
  { label: '10:00', count: 11 },
] as const;

export const DEMO_ATTENDANCE_ROWS: DemoAttendanceRow[] = [
  { id: 'd1', name: 'Ananya Sharma', code: 'KLY-1042', branch: 'Bengaluru HQ', checkIn: '08:54 AM', checkOut: '—', hours: 'Active shift', status: 'Checked In' },
  { id: 'd2', name: 'Vikram Nair', code: 'KLY-1087', branch: 'Mumbai Tech Park', checkIn: '09:02 AM', checkOut: '05:48 PM', hours: '08h 46m', status: 'Checked Out' },
  { id: 'd3', name: 'Priya Menon', code: 'KLY-1124', branch: 'Pune Campus', checkIn: '09:41 AM', checkOut: '—', hours: 'Active shift', status: 'Late' },
  { id: 'd4', name: 'Rohan Iyer', code: 'KLY-1156', branch: 'Bengaluru HQ', checkIn: '08:47 AM', checkOut: '—', hours: 'Active shift', status: 'Checked In' },
  { id: 'd5', name: 'Meera Kulkarni', code: 'KLY-1203', branch: 'Pune Campus', checkIn: '—', checkOut: '—', hours: '—', status: 'Absent' },
  { id: 'd6', name: 'Arjun Deshpande', code: 'KLY-1219', branch: 'Mumbai Tech Park', checkIn: '08:31 AM', checkOut: '04:59 PM', hours: '08h 28m', status: 'Checked Out' },
];

export interface DemoPlan {
  id: string;
  name: string;
  audience: string;
  price: string;
  cadence: string;
  highlighted?: boolean;
  features: string[];
}

/** Placeholder pricing only — final commercial pricing is not yet announced. */
export const DEMO_PLANS: DemoPlan[] = [
  {
    id: 'starter',
    name: 'NEXUS Starter',
    audience: 'Single-site offices, schools and small teams',
    price: '₹ X,XXX',
    cadence: 'per kiosk / month (placeholder)',
    features: [
      '1 tablet kiosk with QR check-in and check-out',
      'Digital employee ID passes',
      'Attendance dashboard for 1 branch',
      'Daily attendance reports',
    ],
  },
  {
    id: 'growth',
    name: 'NEXUS Growth',
    audience: 'Growing companies and multi-branch institutions',
    price: '₹ XX,XXX',
    cadence: 'per month (placeholder)',
    highlighted: true,
    features: [
      'Up to 10 branches and multiple kiosks',
      'Centralised admin dashboard',
      'Working-hours and overtime monitoring',
      'HR notifications and CSV export',
    ],
  },
  {
    id: 'enterprise',
    name: 'NEXUS Enterprise',
    audience: 'Large campuses and enterprise deployments',
    price: 'Custom',
    cadence: 'quoted per deployment',
    features: [
      'Unlimited branches and kiosks',
      'HRIS and payroll integration planning',
      'Role-based admin access',
      'Dedicated onboarding and support',
    ],
  },
];
