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
  duration: string;
  audience: string;
  price: string;
  cadence: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
}

export const DEMO_PLANS: DemoPlan[] = [
  {
    id: 'starter-1m',
    name: 'Starter (1 Month)',
    duration: '1 Month Subscription',
    audience: 'Pilot deployments, single-entrance offices & quick onboarding',
    price: '₹7,000',
    cadence: '1 month · System + software installation included',
    features: [
      'Complete KLYRO system & on-site/remote software installation',
      'QR-Based Attendance & Digital Employee IDs',
      'Check-in & check-out tracking via Centralised Dashboard',
      'Daily attendance reports & standard setup support',
    ],
  },
  {
    id: 'quarter-3m',
    name: '3-Month Package',
    duration: '3 Months Subscription',
    audience: 'Growing teams establishing daily attendance & overtime workflows',
    price: '₹15,000',
    cadence: '3 months · System + software installation included',
    features: [
      'Complete KLYRO system & full software installation',
      'QR-Based Attendance, Digital Employee IDs & check-in logs',
      'Real-Time HR Notifications & automated Overtime Tracking',
      'Exportable attendance reports & priority technical assistance',
    ],
  },
  {
    id: 'halfyear-6m',
    name: '6-Month Package',
    duration: '6 Months Subscription',
    audience: 'Multi-department offices, schools & expanding branch networks',
    price: '₹35,000',
    cadence: '6 months · System + software installation included',
    features: [
      'Complete KLYRO system & full software installation',
      'Multi-Branch Management across unified locations',
      'Centralised Dashboard, Overtime Tracking & Real-Time HR Alerts',
      'Fingerprint & face-recognition access-control readiness',
    ],
  },
  {
    id: 'annual-12m',
    name: 'Annual Package',
    duration: '12 Months Subscription',
    audience: 'Full-year enterprise, campus & multi-branch deployments',
    price: '₹50,000',
    cadence: '12 months · System + software installation included',
    highlighted: true,
    badge: 'Best Value',
    features: [
      'Complete KLYRO system & end-to-end software installation',
      'All 8 core modules: QR, Digital ID, Overtime & HR Notifications',
      'Multi-Branch Management, Centralised Dashboard & Audit Reports',
      'Optional fingerprint & face-recognition integration + priority SLA',
    ],
  },
];
