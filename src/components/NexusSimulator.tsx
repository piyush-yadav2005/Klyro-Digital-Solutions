import { useState } from 'react';
import {
  Bell,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  QrCode,
  RefreshCw,
} from 'lucide-react';
import { ChartChip, GlideGraph, Sparkline } from './Ambient';
import { TONES } from '../theme/tones';

interface AttendanceRecord {
  id: string;
  employeeName: string;
  employeeCode: string;
  branch: string;
  action: 'CHECK_IN' | 'CHECK_OUT';
  time: string;
  hoursWorked: string;
  overtime: string;
}

const BRANCHES = ['Bengaluru HQ', 'Mumbai Tech Park', 'Pune Campus'];

const SAMPLE_EMPLOYEES = [
  { name: 'Ananya Sharma', code: 'KLY-1042', dept: 'Hardware Engineering' },
  { name: 'Vikram Nair', code: 'KLY-1087', dept: 'Embedded Systems' },
  { name: 'Priya Menon', code: 'KLY-1124', dept: 'Institutional Ops' },
];

export function NexusSimulator() {
  const [selectedBranch, setSelectedBranch] = useState(BRANCHES[0]);
  const [activeTab, setActiveTab] = useState<'terminal' | 'digital-id' | 'dashboard'>('terminal');
  const [employeeIndex, setEmployeeIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [lastLatency, setLastLatency] = useState<number | null>(142);
  const [records, setRecords] = useState<AttendanceRecord[]>([
    {
      id: 'rec-1',
      employeeName: 'Ananya Sharma',
      employeeCode: 'KLY-1042',
      branch: 'Bengaluru HQ',
      action: 'CHECK_IN',
      time: '08:54 AM',
      hoursWorked: '08h 12m',
      overtime: '00h 12m',
    },
    {
      id: 'rec-2',
      employeeName: 'Vikram Nair',
      employeeCode: 'KLY-1087',
      branch: 'Mumbai Tech Park',
      action: 'CHECK_IN',
      time: '09:02 AM',
      hoursWorked: '07h 58m',
      overtime: '00h 00m',
    },
  ]);

  const currentEmployee = SAMPLE_EMPLOYEES[employeeIndex];

  async function handleSimulateScan(action: 'CHECK_IN' | 'CHECK_OUT') {
    if (submitting) return;
    setSubmitting(true);
    setScanError(null);
    try {
      const response = await fetch('/api/v1/nexus/checkin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeId: currentEmployee.code,
          employeeName: currentEmployee.name,
          branch: selectedBranch,
          action,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setScanError(data.error || 'Terminal sync failed. Please try again.');
        return;
      }
      setLastLatency(data.latencyMs ?? 140);

      const now = new Date();
      const formattedTime = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });

      const newEntry: AttendanceRecord = {
        id: `rec-${Date.now()}`,
        employeeName: currentEmployee.name,
        employeeCode: currentEmployee.code,
        branch: selectedBranch,
        action,
        time: formattedTime,
        hoursWorked: action === 'CHECK_OUT' ? '09h 15m' : 'Active Shift',
        overtime: action === 'CHECK_OUT' ? '01h 15m' : '00h 00m',
      };
      setRecords((prev) => [newEntry, ...prev.slice(0, 4)]);
    } catch {
      setScanError('Unable to reach KLYRO NEXUS terminal endpoint.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-3xl border border-[#E2E2DF] bg-[#FFFFFF] overflow-hidden shadow-[0_12px_40px_-15px_rgba(17,17,19,0.08)]">
      <div aria-hidden="true" className="h-[3px] w-full spectrum-rule" />
      {/* Studio White Simulator Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-[#E2E2DF] bg-[#F7F7F5]">
        <div className="flex items-center gap-1 p-1 bg-[#FFFFFF] rounded-xl border border-[#E2E2DF]">
          <button
            type="button"
            onClick={() => setActiveTab('terminal')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'terminal'
                ? `${TONES.violet.solid} shadow-2xs`
                : 'text-[#52525B] hover:text-[#111113]'
            }`}
          >
            Entrance Terminal
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('digital-id')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'digital-id'
                ? `${TONES.sky.solid} shadow-2xs`
                : 'text-[#52525B] hover:text-[#111113]'
            }`}
          >
            Digital Employee ID
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'dashboard'
                ? `${TONES.mint.solid} shadow-2xs`
                : 'text-[#52525B] hover:text-[#111113]'
            }`}
          >
            Central HR Console
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Building2 className={`w-4 h-4 ${TONES.amber.ink}`} />
          <select
            aria-label="Select branch location"
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="text-xs font-medium text-[#111113] bg-[#FFFFFF] border border-[#E2E2DF] rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
          >
            {BRANCHES.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Interactive Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Recessed Anodized Graphite Tablet Hardware Screen (#121215) */}
        <div className="relative overflow-hidden lg:col-span-7 p-6 sm:p-8 bg-[#121215] flex flex-col justify-between text-[#FAFAFA]">
          <GlideGraph tone="spectrum" variant="dark" className="opacity-45" />
          <div
            aria-hidden="true"
            className="scanSweep animate-nexus-scan pointer-events-none absolute inset-x-0 top-0 h-16 z-0 will-change-transform"
            style={{
              background:
                'linear-gradient(180deg, rgba(2,132,199,0) 0%, rgba(56,189,248,0.12) 55%, rgba(29,78,216,0.28) 98%, rgba(56,189,248,0.45) 100%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between text-xs text-zinc-400 mb-6">
            <span className="font-display font-semibold tracking-[0.2em] text-white">
              KLYRO NEXUS · {selectedBranch}
            </span>
            <span className="font-mono tabular-nums text-[#6EE7B7]">
              {lastLatency ? `${lastLatency} ms optical read` : 'Ready'}
            </span>
          </div>

          {activeTab === 'terminal' && (
            <div className="relative z-10 rounded-2xl border border-white/10 bg-[#18181C]/95 backdrop-blur-sm p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="relative w-28 h-28 rounded-xl bg-white p-2.5 flex items-center justify-center shrink-0 overflow-hidden">
                  <QrCode className="w-24 h-24 text-[#111113]" strokeWidth={1.6} />
                  <div
                    aria-hidden="true"
                    className="animate-scan-sweep-y absolute inset-x-2 top-1/2 h-[2px] bg-[#0284C7] shadow-[0_0_8px_#0284C7]"
                  />
                </div>
                <div className="space-y-2">
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#FCD34D]">
                    ACTIVE EMPLOYEE PASS SIMULATION
                  </div>
                  <div className="text-lg font-display font-semibold text-white">
                    {currentEmployee.name}
                  </div>
                  <div className="text-xs text-zinc-400 font-mono tabular-nums">
                    {currentEmployee.code} · {currentEmployee.dept}
                  </div>
                  <button
                    type="button"
                    onClick={() => setEmployeeIndex((prev) => (prev + 1) % SAMPLE_EMPLOYEES.length)}
                    className="inline-flex items-center gap-1.5 text-xs text-zinc-300 hover:text-white underline underline-offset-4 pt-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Switch Simulated Staff Profile
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleSimulateScan('CHECK_IN')}
                  className="px-4 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? 'Syncing Terminal...' : 'Simulate QR Check-In'}
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleSimulateScan('CHECK_OUT')}
                  className="px-4 py-2.5 rounded-xl bg-[#27272A] hover:bg-zinc-700 text-zinc-100 text-xs font-medium border border-white/10 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60 cursor-pointer"
                >
                  Simulate QR Check-Out
                </button>
              </div>
              {scanError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/30 bg-rose-950/50 px-3.5 py-2 text-xs text-rose-200"
                >
                  {scanError}
                </div>
              )}
            </div>
          )}

          {activeTab === 'digital-id' && (
            <div className="relative z-10 rounded-2xl border border-white/10 bg-[#1B1B1F]/95 backdrop-blur-sm p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#7DD3FC]">
                  <CreditCard className="w-4 h-4" />
                  <span>Cryptographic Digital Employee ID</span>
                </div>
                <div className="text-xl font-display font-semibold text-white">
                  {currentEmployee.name}
                </div>
                <div className="text-xs text-zinc-400">
                  {currentEmployee.dept} · {selectedBranch}
                </div>
                <div className="text-xs font-mono text-zinc-300 tabular-nums pt-1">
                  Pass ID: {currentEmployee.code} · Access: All Gates
                </div>
              </div>
              <div className="w-24 h-24 rounded-xl bg-white p-2 flex items-center justify-center shrink-0">
                <QrCode className="w-20 h-20 text-[#111113]" strokeWidth={1.6} />
              </div>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <div className="relative z-10 rounded-2xl border border-white/10 bg-[#1B1B1F]/95 backdrop-blur-sm p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-display font-semibold text-white">
                  Multi-Branch Summary
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6EE7B7]">
                  LIVE SYNC
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10">
                <ChartChip
                  dark
                  label="Branches"
                  value="03"
                  delta="Synced"
                  tone="violet"
                  data={[1, 2, 2, 3, 3]}
                />
                <ChartChip
                  dark
                  label="Checked In"
                  value={`${records.filter((r) => r.action === 'CHECK_IN').length + 146}`}
                  delta="+98%"
                  tone="mint"
                  mode="bars"
                  data={[112, 128, 134, 141, 148]}
                />
                <ChartChip
                  dark
                  label="Overtime"
                  value={`${records.filter((r) => r.overtime !== '00h 00m').length}`}
                  delta="Tracked"
                  tone="amber"
                  data={[1, 3, 2, 2, 1]}
                />
              </div>
            </div>
          )}

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-6 text-xs text-zinc-400">
            <span className="font-mono text-[11px] text-[#FCD34D]">TARGET LAUNCH: 1 JANUARY 2027</span>
            <span className="font-mono text-[11px]">API: /api/v1/nexus/checkin</span>
          </div>
        </div>

        {/* Right: Studio White Centralised HR & Working Hours Feed */}
        <div className="lg:col-span-5 p-6 sm:p-8 bg-[#FFFFFF] flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#E2E2DF]">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-display text-sm font-semibold text-[#111113]">
                Centralised Attendance & HR Feed
              </h4>
              <div className="flex items-center gap-2">
                <Sparkline data={[32, 48, 44, 62, 58, 76, 84]} tone="sky" width={54} height={20} />
                <Bell className={`w-4 h-4 ${TONES.violet.ink}`} />
              </div>
            </div>

            <div className="divide-y divide-[#E2E2DF]">
              {records.map((rec) => (
                <div key={rec.id} className="py-3 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                      <span className="text-sm font-medium text-[#111113]">
                        {rec.employeeName}
                      </span>
                    </div>
                    <div className="text-xs text-[#52525B] mt-0.5">
                      {rec.branch} · {rec.action === 'CHECK_IN' ? 'Checked In' : 'Checked Out'}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-mono font-medium text-[#111113] tabular-nums">
                      {rec.time}
                    </div>
                    <div className="text-[11px] text-[#52525B] font-mono tabular-nums mt-0.5">
                      OT {rec.overtime}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E2E2DF] flex items-center justify-between text-xs text-[#52525B]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#52525B]" />
              Working hours & overtime telemetry
            </span>
            <span className={`font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums ${TONES.mint.ink}`}>
              SYNCED
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
