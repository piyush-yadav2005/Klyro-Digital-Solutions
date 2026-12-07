import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, QrCode, RefreshCw, Tablet } from 'lucide-react';
import { TONES } from '../theme/tones';

type ScanState = 'idle' | 'scanning' | 'success';
type ScanMode = 'CHECK_IN' | 'CHECK_OUT';

const DEMO_PERSON = { name: 'Ananya Sharma', code: 'KLY-1042', branch: 'Bengaluru HQ' };

/** Tablet kiosk + QR scanning interface mockup (frontend-only, sample person). */
export function NexusKioskScan() {
  const [mode, setMode] = useState<ScanMode>('CHECK_IN');
  const [state, setState] = useState<ScanState>('idle');
  const [time, setTime] = useState('');
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  function startScan() {
    if (state === 'scanning') return;
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setState('scanning');
    timers.current.push(
      window.setTimeout(() => {
        setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        setState('success');
      }, 1400),
      window.setTimeout(() => setState('idle'), 4600),
    );
  }

  const isIn = mode === 'CHECK_IN';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Tablet frame */}
      <div className="lg:col-span-7">
        <div className="mx-auto max-w-xl rounded-[2rem] bg-[#18181C] p-3 sm:p-4 border border-white/10 shadow-[0_24px_60px_-24px_rgba(17,17,19,0.55)]">
          <div className="rounded-[1.4rem] bg-[#121215] overflow-hidden border border-white/10">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 text-[11px] font-mono text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${TONES.mint.dot}`} aria-hidden="true" />
                {DEMO_PERSON.branch} · Entrance 1
              </span>
              <span>KLYRO NEXUS</span>
            </div>

            <div className="p-5 sm:p-7 text-center space-y-5 min-h-[330px] flex flex-col items-center justify-center" aria-live="polite">
              {state !== 'success' ? (
                <>
                  <div className="text-sm font-display font-semibold text-white">
                    {isIn ? 'Check in' : 'Check out'}
                  </div>
                  <div className="relative w-44 h-44 rounded-2xl border border-white/15 bg-[#18181C] flex items-center justify-center overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(to bottom, rgba(125,211,252,0.22) 0px, rgba(125,211,252,0.22) 1px, transparent 1px, transparent 10px)',
                      }}
                    />
                    <QrCode className="relative z-10 w-28 h-28 text-white/80" strokeWidth={1.4} aria-hidden="true" />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-3 z-20 -translate-y-full ${
                        state === 'scanning'
                          ? 'animate-reticle-scan-fast'
                          : 'animate-reticle-scan'
                      }`}
                    >
                      <div className="h-6 w-full bg-gradient-to-b from-transparent via-[#38BDF8]/15 to-[#38BDF8]/40" />
                      <div className="h-[2.5px] w-full rounded-full bg-[#7DD3FC] shadow-[0_0_12px_#38BDF8,0_0_4px_#FFFFFF]" />
                    </div>
                    {['top-2 left-2 border-t-2 border-l-2', 'top-2 right-2 border-t-2 border-r-2', 'bottom-2 left-2 border-b-2 border-l-2', 'bottom-2 right-2 border-b-2 border-r-2'].map((c) => (
                      <span key={c} aria-hidden="true" className={`absolute z-30 w-5 h-5 border-[#7DD3FC] rounded-sm ${c}`} />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-400 max-w-[16rem]">
                    {state === 'scanning'
                      ? 'Reading QR code…'
                      : 'Hold your Digital Employee ID up to the camera.'}
                  </p>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-12 h-12 text-[#34D399]" aria-hidden="true" />
                  <div className="space-y-1">
                    <div className="font-display text-lg font-bold text-white">
                      {isIn ? 'Welcome' : 'See you soon'}, {DEMO_PERSON.name.split(' ')[0]}
                    </div>
                    <div className="font-mono text-xs text-zinc-400">
                      {DEMO_PERSON.code} · {isIn ? 'Checked in' : 'Checked out'} at {time}
                    </div>
                  </div>
                  <div className="font-mono text-[11px] text-[#6EE7B7]">Record sent to the central dashboard</div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Controls + explanation */}
      <div className="lg:col-span-5 space-y-5">
        <div className="flex items-center gap-2 text-xs font-medium text-[#0369A1]">
          <Tablet className="w-4 h-4" aria-hidden="true" />
          <span>Tablet kiosk · QR scanning interface</span>
        </div>
        <p className="text-sm text-[#52525B] leading-relaxed">
          Employees scan their Digital Employee ID at the entrance tablet. The kiosk confirms the
          action on screen and sends the record to the central attendance dashboard.
        </p>

        <div className="flex items-center gap-1 p-1 bg-[#FFFFFF] rounded-xl border border-[#E2E2DF] w-fit" role="group" aria-label="Scan type">
          {(['CHECK_IN', 'CHECK_OUT'] as ScanMode[]).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                mode === m ? `${TONES.violet.solid} shadow-2xs` : 'text-[#52525B] hover:text-[#111113]'
              }`}
            >
              {m === 'CHECK_IN' ? 'Check in' : 'Check out'}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={startScan}
          disabled={state === 'scanning'}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-4 h-4 ${state === 'scanning' ? 'animate-spin' : ''}`} aria-hidden="true" />
          {state === 'scanning' ? 'Scanning…' : 'Simulate QR scan'}
        </button>

        <p className="text-[11px] font-mono text-[#52525B]">
          Prototype screen using a sample employee. No real scan or data is processed.
        </p>
      </div>
    </div>
  );
}
