import { useMemo, useState } from 'react';
import { Building2, Download, LogOut, Search, Users } from 'lucide-react';
import { TONES, type ToneKey } from '../theme/tones';
import { Sparkline } from './Ambient';
import {
  DEMO_ATTENDANCE_ROWS,
  DEMO_BRANCHES,
  DEMO_BRANCH_SUMMARY,
  DEMO_CHECKIN_WINDOWS,
  DEMO_TOTALS,
  type AttendanceStatus,
  type DemoAttendanceRow,
} from '../data/nexusDemoData';

const STATUS_STYLE: Record<AttendanceStatus, string> = {
  'Checked In': `${TONES.mint.pastel}`,
  'Checked Out': `${TONES.sky.pastel}`,
  Late: `${TONES.amber.pastel}`,
  Absent: `${TONES.coral.pastel}`,
};

interface KpiProps {
  label: string;
  value: number;
  hint: string;
  tone: ToneKey;
  trend: number[];
}

function Kpi({ label, value, hint, tone, trend }: KpiProps) {
  const token = TONES[tone];
  return (
    <div className={`rounded-2xl border ${token.border} ${token.surface} p-4`}>
      <div className="flex items-start justify-between gap-2">
        <div className="text-xs font-medium text-[#52525B]">{label}</div>
        <Sparkline data={trend} tone={tone} width={54} height={20} />
      </div>
      <div className="font-display text-2xl font-bold tracking-[-0.03em] tabular-nums text-[#111113] mt-1">
        {value}
      </div>
      <div className={`font-mono text-[11px] tabular-nums ${token.ink}`}>{hint}</div>
    </div>
  );
}

function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/** Admin dashboard mockup — frontend-only, runs on sample data. */
export function NexusAdminDashboard() {
  const [rows, setRows] = useState<DemoAttendanceRow[]>(DEMO_ATTENDANCE_ROWS);
  const [branch, setBranch] = useState<string>('All branches');
  const [query, setQuery] = useState('');

  const visibleRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesBranch = branch === 'All branches' || r.branch === branch;
      const matchesQuery =
        !q || r.name.toLowerCase().includes(q) || r.code.toLowerCase().includes(q);
      return matchesBranch && matchesQuery;
    });
  }, [rows, branch, query]);

  const maxWindow = Math.max(...DEMO_CHECKIN_WINDOWS.map((w) => w.count));

  function checkOut(id: string) {
    setRows((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: 'Checked Out', checkOut: nowLabel(), hours: 'Updated just now' }
          : r,
      ),
    );
  }

  function exportCsv() {
    const header = ['Employee', 'Code', 'Branch', 'Check-in', 'Check-out', 'Hours', 'Status'];
    const lines = visibleRows.map((r) =>
      [r.name, r.code, r.branch, r.checkIn, r.checkOut, r.hours, r.status]
        .map((cell) => `"${cell.replace(/"/g, '""')}"`)
        .join(','),
    );
    const blob = new Blob([[header.join(','), ...lines].join('\n')], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'klyro-nexus-sample-attendance.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="rounded-3xl border border-[#E2E2DF] bg-[#FFFFFF] overflow-hidden shadow-[0_12px_40px_-15px_rgba(17,17,19,0.08)]">
      <div aria-hidden="true" className="h-[3px] w-full spectrum-rule" />

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#E2E2DF] bg-[#F7F7F5]">
        <div className="flex items-center gap-2">
          <Users className={`w-4 h-4 ${TONES.mint.ink}`} />
          <span className="font-display text-sm font-semibold text-[#111113]">
            KLYRO NEXUS · Attendance Dashboard
          </span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B45309]">
          Sample data · Not real company information
        </span>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* Overview statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Kpi label="Total employees" value={DEMO_TOTALS.totalEmployees} hint="3 branches" tone="violet" trend={[238, 240, 244, 246, 248]} />
          <Kpi label="Present today" value={DEMO_TOTALS.present} hint={`${DEMO_TOTALS.late} arrived late`} tone="mint" trend={[190, 201, 207, 211, 214]} />
          <Kpi label="Absent" value={DEMO_TOTALS.absent} hint={`${DEMO_TOTALS.onLeave} on approved leave`} tone="coral" trend={[30, 27, 25, 23, 22]} />
          <Kpi label="Attendance rate" value={Math.round((DEMO_TOTALS.present / DEMO_TOTALS.totalEmployees) * 100)} hint="% of workforce" tone="sky" trend={[78, 81, 84, 85, 86]} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Daily summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#E2E2DF] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-sm font-semibold text-[#111113]">
                  Daily summary · check-ins by time
                </h4>
                <span className="font-mono text-[11px] text-[#52525B]">Today</span>
              </div>
              <div
                role="img"
                aria-label="Bar chart of sample check-ins per 30 minute window from 07:30 to 10:30"
                className="flex items-end gap-2 h-32"
              >
                {DEMO_CHECKIN_WINDOWS.map((w) => (
                  <div key={w.label} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                    <span className="font-mono text-[10px] tabular-nums text-[#52525B]">{w.count}</span>
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-[#059669] to-[#34D399]"
                      style={{ height: `${Math.max(8, (w.count / maxWindow) * 80)}%` }}
                    />
                    <span className="font-mono text-[10px] tabular-nums text-[#52525B]">{w.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E2DF] p-4 space-y-3">
              <h4 className="font-display text-sm font-semibold text-[#111113] flex items-center gap-2">
                <Building2 className={`w-4 h-4 ${TONES.violet.ink}`} />
                Branch attendance
              </h4>
              <div className="space-y-3">
                {DEMO_BRANCH_SUMMARY.map((b) => {
                  const pct = Math.round((b.present / b.total) * 100);
                  return (
                    <div key={b.branch} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#111113] font-medium">{b.branch}</span>
                        <span className="font-mono tabular-nums text-[#52525B]">
                          {b.present}/{b.total} · {pct}%
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#EDEDEA] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#6D28D9] to-[#8B5CF6]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Records management */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E2E2DF] p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h4 className="font-display text-sm font-semibold text-[#111113]">
                Check-in and check-out records
              </h4>
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E2DF] text-xs font-medium text-[#111113] hover:bg-[#F7F7F5] transition-colors cursor-pointer whitespace-nowrap self-start"
              >
                <Download className="w-3.5 h-3.5" />
                Export sample CSV
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search name or employee code"
                  aria-label="Search employee records"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white transition-colors"
                />
              </div>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                aria-label="Filter by branch"
                className="px-3 py-2 text-xs rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white transition-colors"
              >
                <option>All branches</option>
                {DEMO_BRANCHES.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto -mx-1 px-1">
              <table className="w-full min-w-[560px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E2E2DF] text-[#52525B]">
                    <th className="py-2 pr-3 font-medium">Employee</th>
                    <th className="py-2 pr-3 font-medium">In</th>
                    <th className="py-2 pr-3 font-medium">Out</th>
                    <th className="py-2 pr-3 font-medium">Hours</th>
                    <th className="py-2 pr-3 font-medium">Status</th>
                    <th className="py-2 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E2DF]">
                  {visibleRows.map((r) => (
                    <tr key={r.id}>
                      <td className="py-2.5 pr-3">
                        <div className="font-medium text-[#111113]">{r.name}</div>
                        <div className="font-mono text-[11px] text-[#52525B]">
                          {r.code} · {r.branch}
                        </div>
                      </td>
                      <td className="py-2.5 pr-3 font-mono tabular-nums text-[#111113]">{r.checkIn}</td>
                      <td className="py-2.5 pr-3 font-mono tabular-nums text-[#111113]">{r.checkOut}</td>
                      <td className="py-2.5 pr-3 font-mono tabular-nums text-[#52525B]">{r.hours}</td>
                      <td className="py-2.5 pr-3">
                        <span className={`inline-flex px-2 py-0.5 rounded-md border text-[11px] font-medium whitespace-nowrap ${STATUS_STYLE[r.status]}`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="py-2.5 text-right">
                        {r.status === 'Checked In' || r.status === 'Late' ? (
                          <button
                            type="button"
                            onClick={() => checkOut(r.id)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[#E2E2DF] text-[11px] font-medium text-[#1D4ED8] hover:bg-[#EFF6FF] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <LogOut className="w-3 h-3" />
                            Check out
                          </button>
                        ) : (
                          <span className="text-[11px] text-zinc-400">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {visibleRows.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-6 text-center text-[#52525B]">
                        No records match this search. Clear the search or choose another branch.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
