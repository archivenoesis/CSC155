import React, { useEffect, useId, useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { SvgMarkerDefs } from './DiagramFrame';

interface FlowStep {
  label: string;
  detail: string;
  tone?: 'sky' | 'emerald' | 'amber' | 'red';
}

interface ScenarioOption {
  id: string;
  label: string;
}

interface AnimatedFlowShellProps {
  title: string;
  caption: string;
  steps: FlowStep[];
  scenarios?: ScenarioOption[];
  activeScenario?: string;
  onScenarioChange?: (id: string) => void;
  step: number;
  onStepChange: (next: number) => void;
  playing: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  children: (markerIds: {
    arrow: string;
    arrowSky: string;
    arrowEmerald: string;
    arrowAmber: string;
    arrowRed: string;
  }) => React.ReactNode;
}

const TONE_BANNER: Record<NonNullable<FlowStep['tone']>, string> = {
  sky: 'border-sky-200 bg-sky-50/90 text-sky-900 dark:border-sky-900/70 dark:bg-sky-950/50 dark:text-sky-100',
  emerald:
    'border-emerald-200 bg-emerald-50/90 text-emerald-900 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-100',
  amber:
    'border-amber-200 bg-amber-50/90 text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-100',
  red: 'border-red-200 bg-red-50/90 text-red-900 dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-100',
};

const AnimatedFlowShell: React.FC<AnimatedFlowShellProps> = ({
  title,
  caption,
  steps,
  scenarios,
  activeScenario,
  onScenarioChange,
  step,
  onStepChange,
  playing,
  onTogglePlay,
  onReset,
  children,
}) => {
  const rawId = useId().replace(/:/g, '');
  const markerIds = {
    arrow: `af-arr-${rawId}`,
    arrowSky: `af-sky-${rawId}`,
    arrowEmerald: `af-em-${rawId}`,
    arrowAmber: `af-am-${rawId}`,
    arrowRed: `af-red-${rawId}`,
  };

  const current = steps[step] ?? steps[0];
  const tone = current?.tone ?? 'sky';

  return (
    <figure className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/70">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white/90 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
            {title}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {scenarios && scenarios.length > 0 && onScenarioChange && (
            <div className="mr-1 flex flex-wrap items-center gap-1 rounded-md border border-slate-200 bg-slate-100/80 p-0.5 dark:border-slate-700 dark:bg-slate-800/80">
              {scenarios.map((sc) => {
                const selected = sc.id === activeScenario;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => onScenarioChange(sc.id)}
                    className={`whitespace-nowrap shrink-0 rounded px-2 py-1 text-[11px] font-semibold transition-colors ${
                      selected
                        ? 'bg-white text-crimson-700 shadow-xs dark:bg-slate-900 dark:text-crimson-300'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={onTogglePlay}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-crimson-300 bg-crimson-50 px-2.5 py-1 text-[11px] font-semibold text-crimson-800 transition-colors hover:bg-crimson-100 dark:border-crimson-800 dark:bg-crimson-950/60 dark:text-crimson-200 dark:hover:bg-crimson-900/60"
          >
            {playing ? (
              <>
                <Pause className="h-3 w-3" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" />
                <span>{step >= steps.length - 1 ? 'Replay' : 'Play Flow'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onStepChange(Math.max(0, step - 1))}
            disabled={step === 0}
            aria-label="Previous vector step"
            className="inline-flex shrink-0 items-center rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onStepChange(Math.min(steps.length - 1, step + 1))}
            disabled={step >= steps.length - 1}
            aria-label="Next vector step"
            className="inline-flex shrink-0 items-center rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onReset}
            aria-label="Reset animation"
            className="inline-flex shrink-0 items-center rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="p-3 sm:p-4">{children(markerIds)}</div>

      {/* Step scrubber + active explanation */}
      <div className="border-t border-slate-200 bg-white/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mb-2 flex flex-wrap items-center gap-1">
          {steps.map((s, idx) => {
            const active = idx === step;
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => onStepChange(idx)}
                className={`whitespace-nowrap shrink-0 rounded px-2 py-0.5 text-[11px] font-semibold tabular-nums transition-colors ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : idx < step
                      ? 'bg-emerald-100/80 text-emerald-800 hover:bg-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {idx + 1}. {s.label}
              </button>
            );
          })}
        </div>

        <div
          className={`flex items-start gap-2 rounded-md border px-2.5 py-2 text-xs leading-relaxed ${TONE_BANNER[tone]}`}
        >
          {tone === 'red' ? (
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          ) : tone === 'emerald' ? (
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          ) : (
            <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          )}
          <div>
            <span className="font-bold tabular-nums">
              Step {step + 1}/{steps.length} ({current.label}):
            </span>{' '}
            <span>{current.detail}</span>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-slate-200 bg-slate-50/70 px-3.5 py-2 text-[11.5px] leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
        {caption}
      </figcaption>
    </figure>
  );
};

function useFlowPlayback(stepCount: number) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= stepCount - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1550);
    return () => window.clearInterval(timer);
  }, [playing, stepCount]);

  const togglePlay = () => {
    if (!playing && step >= stepCount - 1) {
      setStep(0);
    }
    setPlaying((p) => !p);
  };

  const manualStep = (next: number) => {
    setPlaying(false);
    setStep(next);
  };

  const reset = () => {
    setPlaying(false);
    setStep(0);
  };

  return { step, setStep: manualStep, playing, setPlaying, togglePlay, reset };
}

/* ============================================================================
 * 1. Deadlock Lock-Order Inversion vs. Canonical Ordering (deadlock-char, sIdx=0)
 * ============================================================================ */
const LockOrderVectorFlow: React.FC = () => {
  const [mode, setMode] = useState<'deadlock' | 'safe'>('deadlock');

  const steps: FlowStep[] =
    mode === 'deadlock'
      ? [
          { label: 'Ready', detail: 'Both mutex locks M₁ and M₂ start free while T₁ and T₂ are ready.', tone: 'sky' },
          { label: 'T₁ → M₁', detail: 'T₁ acquires first_mutex (M₁) cleanly.', tone: 'emerald' },
          { label: 'T₂ → M₂', detail: 'Scheduler preempts T₁; T₂ acquires second_mutex (M₂) in opposite order.', tone: 'amber' },
          { label: 'T₁ Waits M₂', detail: 'T₁ calls lock(&second_mutex) and blocks because T₂ holds M₂.', tone: 'amber' },
          { label: 'Deadlock Cycle', detail: 'T₂ calls lock(&first_mutex) and blocks on M₁ held by T₁ — permanent circular wait!', tone: 'red' },
        ]
      : [
          { label: 'Ready', detail: 'Canonical rule F(M₁) < F(M₂): every thread must lock M₁ before M₂.', tone: 'sky' },
          { label: 'T₁ → M₁', detail: 'T₁ acquires M₁ first following total lock order.', tone: 'emerald' },
          { label: 'T₂ Requests M₁', detail: 'T₂ also tries M₁ first — waits cleanly WITHOUT holding M₂.', tone: 'amber' },
          { label: 'T₁ Locks M₂ & Frees', detail: 'M₂ is still free, so T₁ acquires M₂, finishes work, and releases both locks.', tone: 'emerald' },
          { label: 'T₂ Completes', detail: 'T₂ immediately acquires M₁ then M₂ and finishes with zero deadlock.', tone: 'emerald' },
        ];

  const pb = useFlowPlayback(steps.length);

  const handleScenario = (id: string) => {
    setMode(id as 'deadlock' | 'safe');
    pb.reset();
  };

  // Vector token position showing current active action
  const tokenPos =
    mode === 'deadlock'
      ? [
          { x: 120, y: 105, txt: 'IDLE' },
          { x: 250, y: 60, txt: 'T₁ LOCK M₁' },
          { x: 470, y: 150, txt: 'T₂ LOCK M₂' },
          { x: 355, y: 125, txt: 'T₁ WAIT M₂' },
          { x: 355, y: 80, txt: 'CYCLE!' },
        ][pb.step]
      : [
          { x: 120, y: 105, txt: 'ORDER 1<2' },
          { x: 250, y: 60, txt: 'T₁ LOCK M₁' },
          { x: 265, y: 145, txt: 'T₂ WAIT M₁' },
          { x: 465, y: 60, txt: 'T₁ USES M₂' },
          { x: 585, y: 110, txt: 'T₂ DONE ✓' },
        ][pb.step];

  return (
    <AnimatedFlowShell
      title="Animated Vector Trace — Lock-Order Inversion vs. Canonical Lock Order (OSC Fig. 8.1)"
      caption="Press Play Flow or step manually to watch how CPU context switching triggers a circular wait when threads lock M₁ and M₂ in opposite orders, versus canonical ordering."
      steps={steps}
      scenarios={[
        { id: 'deadlock', label: 'Deadlock Interleaving' },
        { id: 'safe', label: 'Canonical Order (M₁ → M₂)' },
      ]}
      activeScenario={mode}
      onScenarioChange={handleScenario}
      step={pb.step}
      onStepChange={pb.setStep}
      playing={pb.playing}
      onTogglePlay={pb.togglePlay}
      onReset={pb.reset}
    >
      {(m) => (
        <svg viewBox="0 0 720 205" className="h-auto w-full" role="img" aria-label="Animated lock order vector trace">
          <SvgMarkerDefs markerIds={m} />

          {/* Threads */}
          <circle
            cx="112"
            cy="64"
            r="26"
            className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400"
            strokeWidth="2"
          />
          <text x="112" y="61" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">
            T₁
          </text>
          <text x="112" y="75" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 font-mono text-[9.5px]">
            work_one
          </text>

          <circle
            cx="608"
            cy="144"
            r="26"
            className="fill-amber-100 stroke-amber-600 dark:fill-amber-950/55 dark:stroke-amber-400"
            strokeWidth="2"
          />
          <text x="608" y="141" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">
            T₂
          </text>
          <text x="608" y="155" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 font-mono text-[9.5px]">
            work_two
          </text>

          {/* Mutex Boxes */}
          <rect
            x="296"
            y="36"
            width="128"
            height="48"
            rx="8"
            className={
              pb.step >= 1 && !(mode === 'safe' && pb.step === 3)
                ? 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400'
                : 'fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600'
            }
            strokeWidth="1.8"
          />
          <text x="360" y="57" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-mono text-[11px] font-bold">
            first_mutex (M₁)
          </text>
          <text x="360" y="73" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">
            Rank = 1
          </text>

          <rect
            x="296"
            y="124"
            width="128"
            height="48"
            rx="8"
            className={
              pb.step >= 2
                ? mode === 'deadlock'
                  ? 'fill-rose-50 stroke-rose-600 dark:fill-rose-950/50 dark:stroke-rose-400'
                  : 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400'
                : 'fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600'
            }
            strokeWidth="1.8"
          />
          <text x="360" y="145" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-mono text-[11px] font-bold">
            second_mutex (M₂)
          </text>
          <text x="360" y="161" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">
            Rank = 2
          </text>

          {/* Conditional animated vector arrows */}
          {mode === 'deadlock' ? (
            <>
              {/* M1 assigned to T1 */}
              {pb.step >= 1 && (
                <line
                  x1="296"
                  y1="56"
                  x2="142"
                  y2="56"
                  className="stroke-emerald-600 dark:stroke-emerald-400"
                  strokeWidth="2.2"
                  markerEnd={`url(#${m.arrowEmerald})`}
                />
              )}
              {/* M2 assigned to T2 */}
              {pb.step >= 2 && (
                <line
                  x1="424"
                  y1="148"
                  x2="578"
                  y2="148"
                  className="stroke-emerald-600 dark:stroke-emerald-400"
                  strokeWidth="2.2"
                  markerEnd={`url(#${m.arrowEmerald})`}
                />
              )}
              {/* T1 waits for M2 */}
              {pb.step >= 3 && (
                <path
                  d="M 134 78 Q 210 148 292 148"
                  fill="none"
                  className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line"
                  strokeWidth="2.2"
                  markerEnd={`url(#${m.arrowRed})`}
                />
              )}
              {/* T2 waits for M1 */}
              {pb.step >= 4 && (
                <path
                  d="M 588 124 Q 515 58 428 58"
                  fill="none"
                  className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line"
                  strokeWidth="2.2"
                  markerEnd={`url(#${m.arrowRed})`}
                />
              )}
            </>
          ) : (
            <>
              {pb.step >= 1 && pb.step <= 3 && (
                <line
                  x1="296"
                  y1="56"
                  x2="142"
                  y2="56"
                  className="stroke-emerald-600 dark:stroke-emerald-400"
                  strokeWidth="2.2"
                  markerEnd={`url(#${m.arrowEmerald})`}
                />
              )}
              {pb.step === 2 && (
                <path
                  d="M 584 128 Q 500 74 428 66"
                  fill="none"
                  className="stroke-amber-600 dark:stroke-amber-400 svg-flow-line"
                  strokeWidth="2"
                  markerEnd={`url(#${m.arrowAmber})`}
                />
              )}
              {pb.step === 3 && (
                <path
                  d="M 134 78 Q 210 144 292 144"
                  fill="none"
                  className="stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line"
                  strokeWidth="2.2"
                  markerEnd={`url(#${m.arrowEmerald})`}
                />
              )}
              {pb.step >= 4 && (
                <>
                  <path
                    d="M 424 62 Q 510 62 586 122"
                    fill="none"
                    className="stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line"
                    strokeWidth="2.2"
                    markerEnd={`url(#${m.arrowEmerald})`}
                  />
                  <line
                    x1="424"
                    y1="148"
                    x2="578"
                    y2="148"
                    className="stroke-emerald-600 dark:stroke-emerald-400"
                    strokeWidth="2.2"
                    markerEnd={`url(#${m.arrowEmerald})`}
                  />
                </>
              )}
            </>
          )}

          {/* Moving Vector Packet */}
          <g
            style={{ transform: `translate(${tokenPos.x}px, ${tokenPos.y}px)` }}
            className="transition-transform duration-500 ease-out"
          >
            <rect
              x="-44"
              y="-12"
              width="88"
              height="24"
              rx="12"
              className={
                mode === 'deadlock' && pb.step >= 4
                  ? 'fill-rose-600 stroke-white dark:fill-rose-500'
                  : 'fill-sky-600 stroke-white dark:fill-sky-500'
              }
              strokeWidth="1.5"
            />
            <text x="0" y="3.5" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">
              {tokenPos.txt}
            </text>
          </g>
        </svg>
      )}
    </AnimatedFlowShell>
  );
};

/* ============================================================================
 * 2. Safe State & Banker's Request Gate Vector Flow (deadlock-avoid, sIdx=1)
 * ============================================================================ */
const BankerGateVectorFlow: React.FC = () => {
  const [mode, setMode] = useState<'safe' | 'unsafe'>('safe');

  const steps: FlowStep[] =
    mode === 'safe'
      ? [
          { label: 'Initial Safe', detail: '12 total units: T₀ holds 5 (Need 5), T₁ holds 2 (Need 2), T₂ holds 2 (Need 7). Free = 3.', tone: 'sky' },
          { label: 'Check Request', detail: 'Banker’s Gate checks Req ≤ Need and Req ≤ Available (3): T₁ requests 2 → passes both!', tone: 'sky' },
          { label: 'T₁ Finishes', detail: 'T₁ reaches Max(4), finishes, and releases all 4 units → Free rises to 5.', tone: 'emerald' },
          { label: 'T₀ & T₂ Run', detail: 'Free(5) ≥ Need₀(5) so T₀ finishes (Free → 10), then T₂(Need 7) finishes. Safe <T₁,T₀,T₂>!', tone: 'emerald' },
        ]
      : [
          { label: 'Before Request', detail: 'Free = 3 units. System is currently Safe via <T₁, T₀, T₂>.', tone: 'sky' },
          { label: 'T₂ Asks +1', detail: 'T₂ asks for 1 unit (3 ≥ 1). Pretend-allocate leaves Free = 2, T₂ holds 3 (Need 6).', tone: 'amber' },
          { label: 'Safety Check', detail: 'Run Safety Check: T₁(Need 2) finishes → Free returns to 4. Compare Free=4 vs T₀(Need 5) & T₂(Need 6).', tone: 'amber' },
          { label: 'Rollback Unsafe!', detail: 'NEITHER T₀ nor T₂ can be satisfied with 4! State turns UNSAFE → Banker rolls back & makes T₂ wait.', tone: 'red' },
        ];

  const pb = useFlowPlayback(steps.length);

  const handleScenario = (id: string) => {
    setMode(id as 'safe' | 'unsafe');
    pb.reset();
  };

  const freeCount =
    mode === 'safe' ? [3, 1, 5, 12][pb.step] : [3, 2, 4, 3][pb.step];

  const tokenPos =
    mode === 'safe'
      ? [
          { x: 112, y: 112, txt: 'FREE = 3' },
          { x: 310, y: 92, txt: 'REQ₁ = 2 ≤ 3' },
          { x: 525, y: 92, txt: 'WORK = 5' },
          { x: 605, y: 132, txt: '<T₁,T₀,T₂> ✓' },
        ][pb.step]
      : [
          { x: 112, y: 112, txt: 'FREE = 3' },
          { x: 310, y: 136, txt: 'PRETEND T₂+1' },
          { x: 525, y: 92, txt: 'WORK = 4 < 5' },
          { x: 310, y: 64, txt: 'ROLLBACK!' },
        ][pb.step];

  return (
    <AnimatedFlowShell
      title="Animated Vector Trace — Safe vs. Unsafe State & Banker’s Pretend-Allocate Gate (§8.6)"
      caption="Banker’s Algorithm never commits a grant blindly: it sends a trial vector through Safety Check and rolls back if Available can drop below every remaining Need."
      steps={steps}
      scenarios={[
        { id: 'safe', label: 'Safe Grant <T₁,T₀,T₂>' },
        { id: 'unsafe', label: 'Unsafe Request (Rollback)' },
      ]}
      activeScenario={mode}
      onScenarioChange={handleScenario}
      step={pb.step}
      onStepChange={pb.setStep}
      playing={pb.playing}
      onTogglePlay={pb.togglePlay}
      onReset={pb.reset}
    >
      {(m) => (
        <svg viewBox="0 0 720 198" className="h-auto w-full" role="img" aria-label="Banker safety gate vector animation">
          <SvgMarkerDefs markerIds={m} />

          {/* Pool box */}
          <rect x="20" y="34" width="176" height="128" rx="8" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.6" />
          <text x="108" y="56" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">12-Unit Pool</text>
          <text x="108" y="74" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 font-mono text-[11px] font-bold">
            Available = {freeCount}
          </text>
          <text x="108" y="144" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">
            T₀(5/10) · T₁(2/4) · T₂(2/9)
          </text>

          {/* Gate */}
          <rect x="242" y="34" width="172" height="128" rx="8" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/45 dark:stroke-amber-400" strokeWidth="1.6" />
          <text x="328" y="56" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">Pretend-Allocate Gate</text>
          <text x="328" y="84" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 font-mono text-[10px]">1) Req ≤ Need</text>
          <text x="328" y="102" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 font-mono text-[10px]">2) Req ≤ Available</text>
          <text x="328" y="120" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 font-mono text-[10px]">3) Avail −= Req</text>

          {/* Safety Check */}
          <rect
            x="462"
            y="34"
            width="238"
            height="128"
            rx="8"
            className={
              mode === 'unsafe' && pb.step === 3
                ? 'fill-rose-50 stroke-rose-600 dark:fill-rose-950/50 dark:stroke-rose-400'
                : 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/45 dark:stroke-emerald-400'
            }
            strokeWidth="1.7"
          />
          <text x="581" y="56" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">
            O(m × n²) Safety Sequence Check
          </text>
          <text x="581" y="80" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 font-mono text-[10px]">
            Need[i] ≤ Work ? Work += Alloc[i]
          </text>
          <text x="581" y="150" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px]">
            Commit only if ALL Finish[i] == true
          </text>

          {/* Flow edges */}
          <line x1="196" y1="98" x2="239" y2="98" className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line" strokeWidth="2" markerEnd={`url(#${m.arrowSky})`} />
          <line x1="414" y1="98" x2="459" y2="98" className="stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />
          {mode === 'unsafe' && pb.step === 3 && (
            <path d="M 462 140 Q 340 186 198 140" fill="none" className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line" strokeWidth="2.2" markerEnd={`url(#${m.arrowRed})`} />
          )}

          {/* Moving Vector Packet */}
          <g
            style={{ transform: `translate(${tokenPos.x}px, ${tokenPos.y}px)` }}
            className="transition-transform duration-500 ease-out"
          >
            <rect
              x="-52"
              y="-12"
              width="104"
              height="24"
              rx="12"
              className={
                mode === 'unsafe' && pb.step === 3
                  ? 'fill-rose-600 stroke-white dark:fill-rose-500'
                  : 'fill-emerald-600 stroke-white dark:fill-emerald-500'
              }
              strokeWidth="1.5"
            />
            <text x="0" y="3.5" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">
              {tokenPos.txt}
            </text>
          </g>
        </svg>
      )}
    </AnimatedFlowShell>
  );
};

/* ============================================================================
 * 3. MMU Relocation & Base/Limit Vector Path (mem-binding-contig, sIdx=0)
 * ============================================================================ */
const MmuRelocationVectorFlow: React.FC = () => {
  const [mode, setMode] = useState<'valid' | 'trap'>('valid');

  const steps: FlowStep[] =
    mode === 'valid'
      ? [
          { label: 'CPU Issues 346', detail: 'CPU generates logical address 346 within the process’s 0..max virtual space.', tone: 'sky' },
          { label: 'Limit Check (<)', detail: 'MMU compares 346 < Limit Register (4000): YES — passes protection check.', tone: 'emerald' },
          { label: '+ Relocation 14000', detail: 'MMU adds Relocation Register (14000): 346 + 14000 = 14346.', tone: 'amber' },
          { label: 'Physical RAM Hit', detail: 'Physical address 14346 drives the memory bus safely inside the process partition.', tone: 'emerald' },
        ]
      : [
          { label: 'CPU Issues 4500', detail: 'Buggy pointer generates logical address 4500.', tone: 'sky' },
          { label: 'Limit Check (<)', detail: 'MMU compares 4500 < Limit Register (4000): NO — bounds violated!', tone: 'red' },
          { label: 'Hardware Trap', detail: 'MMU blocks physical memory bus and fires a fatal addressing-error trap to the OS.', tone: 'red' },
        ];

  const pb = useFlowPlayback(steps.length);

  const handleScenario = (id: string) => {
    setMode(id as 'valid' | 'trap');
    pb.reset();
  };

  const tokenPos =
    mode === 'valid'
      ? [
          { x: 76, y: 74, txt: 'addr = 346' },
          { x: 256, y: 74, txt: '346 < 4000 ✓' },
          { x: 454, y: 74, txt: '+ 14000' },
          { x: 642, y: 74, txt: 'RAM: 14346' },
        ][pb.step]
      : [
          { x: 76, y: 74, txt: 'addr = 4500' },
          { x: 256, y: 74, txt: '4500 ≥ 4000 ✕' },
          { x: 256, y: 162, txt: 'OS TRAP!' },
        ][pb.step];

  return (
    <AnimatedFlowShell
      title="Animated Vector Path — MMU Dynamic Relocation & Limit Protection (OSC §9.1)"
      caption="Every logical address passes through the hardware Limit Comparator first. Only valid addresses advance to the Relocation Register adder; out-of-bounds references trap immediately."
      steps={steps}
      scenarios={[
        { id: 'valid', label: 'Valid (346 + 14000)' },
        { id: 'trap', label: 'Out-of-Bounds (4500 ≥ 4000)' },
      ]}
      activeScenario={mode}
      onScenarioChange={handleScenario}
      step={pb.step}
      onStepChange={pb.setStep}
      playing={pb.playing}
      onTogglePlay={pb.togglePlay}
      onReset={pb.reset}
    >
      {(m) => (
        <svg viewBox="0 0 720 196" className="h-auto w-full" role="img" aria-label="MMU base limit vector path">
          <SvgMarkerDefs markerIds={m} />

          {/* CPU */}
          <rect x="20" y="42" width="112" height="64" rx="8" className="fill-sky-50 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.7" />
          <text x="76" y="68" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">CPU</text>
          <text x="76" y="88" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 font-mono text-[10.5px]">
            {mode === 'valid' ? 'logical: 346' : 'logical: 4500'}
          </text>

          {/* Limit check */}
          <polygon
            points="256,34 328,74 256,114 184,74"
            className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400"
            strokeWidth="1.7"
          />
          <text x="256" y="70" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">
            &lt; Limit?
          </text>
          <text x="256" y="85" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[10px]">
            (4000)
          </text>

          {/* OS Trap */}
          <rect
            x="176"
            y="142"
            width="160"
            height="40"
            rx="6"
            className={
              mode === 'trap' && pb.step >= 2
                ? 'fill-rose-100 stroke-rose-600 dark:fill-rose-950/70 dark:stroke-rose-400'
                : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'
            }
            strokeWidth="1.6"
          />
          <text x="256" y="166" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11px] font-bold">
            Trap: OS Addressing Error
          </text>

          {/* Relocation Adder */}
          <rect x="394" y="42" width="120" height="64" rx="8" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/45 dark:stroke-emerald-400" strokeWidth="1.7" />
          <text x="454" y="68" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">
            + Relocation
          </text>
          <text x="454" y="87" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10.5px]">
            base = 14000
          </text>

          {/* Physical Memory */}
          <rect x="576" y="34" width="124" height="80" rx="8" className="fill-slate-100 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-400" strokeWidth="1.7" />
          <text x="638" y="66" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">Physical RAM</text>
          <text x="638" y="86" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[11px] font-bold">
            {mode === 'valid' ? '14346' : 'Protected!'}
          </text>

          {/* Arrows */}
          <line x1="132" y1="74" x2="181" y2="74" className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line" strokeWidth="2" markerEnd={`url(#${m.arrowSky})`} />
          <line
            x1="328"
            y1="74"
            x2="391"
            y2="74"
            className={mode === 'valid' ? 'stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line' : 'stroke-slate-300 dark:stroke-slate-700'}
            strokeWidth="2"
            markerEnd={`url(#${mode === 'valid' ? m.arrowEmerald : m.arrow})`}
          />
          <text x="359" y="63" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">Yes</text>

          <line
            x1="514"
            y1="74"
            x2="573"
            y2="74"
            className={mode === 'valid' ? 'stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line' : 'stroke-slate-300 dark:stroke-slate-700'}
            strokeWidth="2"
            markerEnd={`url(#${mode === 'valid' ? m.arrowEmerald : m.arrow})`}
          />

          <line
            x1="256"
            y1="114"
            x2="256"
            y2="139"
            className={mode === 'trap' ? 'stroke-rose-600 dark:stroke-rose-400 svg-flow-line' : 'stroke-slate-400 dark:stroke-slate-600'}
            strokeWidth="2"
            markerEnd={`url(#${mode === 'trap' ? m.arrowRed : m.arrow})`}
          />
          <text x="272" y="130" className="fill-rose-700 dark:fill-rose-300 text-[10px] font-bold">No</text>

          {/* Moving Vector Packet */}
          <g
            style={{ transform: `translate(${tokenPos.x}px, ${tokenPos.y}px)` }}
            className="transition-transform duration-500 ease-out"
          >
            <rect
              x="-48"
              y="-12"
              width="96"
              height="24"
              rx="12"
              className={
                mode === 'trap' && pb.step >= 1
                  ? 'fill-rose-600 stroke-white dark:fill-rose-500'
                  : 'fill-sky-600 stroke-white dark:fill-sky-500'
              }
              strokeWidth="1.5"
            />
            <text x="0" y="3.5" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">
              {tokenPos.txt}
            </text>
          </g>
        </svg>
      )}
    </AnimatedFlowShell>
  );
};

/* ============================================================================
 * 4. Paging + TLB Hit vs. TLB Miss Vector Pipeline (mem-paging-tlb, sIdx=1)
 * ============================================================================ */
const TlbVectorFlow: React.FC = () => {
  const [mode, setMode] = useState<'hit' | 'miss'>('hit');

  const steps: FlowStep[] =
    mode === 'hit'
      ? [
          { label: 'Split (p | d)', detail: 'CPU splits logical address into page number p and unchanged offset d.', tone: 'sky' },
          { label: 'Parallel TLB Match', detail: 'Associative TLB matches (p, ASID) in 1 cycle and yields frame f immediately!', tone: 'emerald' },
          { label: 'Combine (f | d)', detail: 'Frame f joins offset d to form physical address f × P + d (Page Table bypassed).', tone: 'emerald' },
          { label: '1× RAM Read', detail: 'Data accessed in 1 physical memory read (10 ns with 0 ns TLB overhead).', tone: 'emerald' },
        ]
      : [
          { label: 'Split (p | d)', detail: 'CPU sends page number p to TLB while holding offset d along bypass line.', tone: 'sky' },
          { label: 'TLB Miss!', detail: 'Page p is absent from TLB — MMU must walk the in-memory Page Table via PTBR.', tone: 'amber' },
          { label: 'RAM Walk + Refill', detail: '1st RAM access fetches frame f from Page Table and inserts (p → f, ASID) into TLB.', tone: 'amber' },
          { label: '2× RAM Data Read', detail: 'Frame f combines with d for the 2nd RAM access (total 2 × ma = 20 ns).', tone: 'red' },
        ];

  const pb = useFlowPlayback(steps.length);

  const handleScenario = (id: string) => {
    setMode(id as 'hit' | 'miss');
    pb.reset();
  };

  const tokenPos =
    mode === 'hit'
      ? [
          { x: 84, y: 60, txt: '(p | d)' },
          { x: 280, y: 54, txt: 'TLB HIT → f' },
          { x: 474, y: 92, txt: '(f | d)' },
          { x: 642, y: 92, txt: '1× RAM ✓' },
        ][pb.step]
      : [
          { x: 84, y: 60, txt: '(p | d)' },
          { x: 280, y: 54, txt: 'TLB MISS' },
          { x: 280, y: 158, txt: 'PT WALK → f' },
          { x: 642, y: 92, txt: '2× RAM!' },
        ][pb.step];

  return (
    <AnimatedFlowShell
      title="Animated Vector Flow — Paging Hardware with TLB Hit vs. Miss (OSC Fig. 9.11)"
      caption="Notice how offset d bypasses translation unchanged while page p takes the fast associative TLB shortcut on a hit or walks the RAM Page Table via PTBR on a miss."
      steps={steps}
      scenarios={[
        { id: 'hit', label: 'TLB Hit (1× ma)' },
        { id: 'miss', label: 'TLB Miss (2× ma)' },
      ]}
      activeScenario={mode}
      onScenarioChange={handleScenario}
      step={pb.step}
      onStepChange={pb.setStep}
      playing={pb.playing}
      onTogglePlay={pb.togglePlay}
      onReset={pb.reset}
    >
      {(m) => (
        <svg viewBox="0 0 720 206" className="h-auto w-full" role="img" aria-label="TLB hit vs miss animated vector flow">
          <SvgMarkerDefs markerIds={m} />

          {/* CPU (p | d) */}
          <rect x="20" y="38" width="126" height="44" rx="6" className="fill-sky-50 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.6" />
          <text x="62" y="64" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-mono text-[12px] font-bold">p</text>
          <line x1="94" y1="38" x2="94" y2="82" className="stroke-sky-500 dark:stroke-sky-400" />
          <text x="120" y="64" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 font-mono text-[12px] font-bold">d</text>
          <text x="83" y="26" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-bold">Logical Addr</text>

          {/* TLB */}
          <rect x="210" y="26" width="144" height="58" rx="7" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/45 dark:stroke-emerald-400" strokeWidth="1.7" />
          <text x="282" y="48" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11px] font-bold">Associative TLB</text>
          <text x="282" y="66" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 font-mono text-[10px]">ASID + p → frame f</text>

          {/* Page Table in RAM */}
          <rect x="210" y="128" width="144" height="58" rx="7" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/45 dark:stroke-amber-400" strokeWidth="1.6" />
          <text x="282" y="150" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[11px] font-bold">Page Table (RAM)</text>
          <text x="282" y="168" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 font-mono text-[10px]">PTBR + p → f</text>

          {/* Assembler (f | d) */}
          <rect x="424" y="70" width="106" height="44" rx="6" className="fill-sky-50 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.6" />
          <text x="458" y="96" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[12px] font-bold">f</text>
          <line x1="484" y1="70" x2="484" y2="114" className="stroke-sky-500 dark:stroke-sky-400" />
          <text x="507" y="96" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 font-mono text-[12px] font-bold">d</text>

          {/* Physical Memory */}
          <rect x="582" y="54" width="118" height="76" rx="8" className="fill-slate-100 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-400" strokeWidth="1.7" />
          <text x="641" y="88" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">Physical RAM</text>
          <text x="641" y="106" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10px]">frame f, byte d</text>

          {/* p -> TLB */}
          <line x1="146" y1="54" x2="207" y2="54" className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line" strokeWidth="1.9" markerEnd={`url(#${m.arrowSky})`} />

          {/* d bypass */}
          <path d="M 120 82 L 120 194 L 507 194 L 507 117" fill="none" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />
          <text x="345" y="191" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">Offset d bypasses unchanged →</text>

          {/* Hit arrow TLB -> (f|d) */}
          <path
            d="M 354 54 L 390 54 L 390 88 L 421 88"
            fill="none"
            className={mode === 'hit' ? 'stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line' : 'stroke-slate-300 dark:stroke-slate-700'}
            strokeWidth="2"
            markerEnd={`url(#${mode === 'hit' ? m.arrowEmerald : m.arrow})`}
          />

          {/* Miss path down to PT + refill */}
          <line
            x1="282"
            y1="84"
            x2="282"
            y2="125"
            className={mode === 'miss' && pb.step >= 1 ? 'stroke-amber-600 dark:stroke-amber-400 svg-flow-line' : 'stroke-slate-300 dark:stroke-slate-700'}
            strokeWidth="2"
            markerEnd={`url(#${mode === 'miss' && pb.step >= 1 ? m.arrowAmber : m.arrow})`}
          />
          <path
            d="M 354 156 L 396 156 L 396 98 L 421 98"
            fill="none"
            className={mode === 'miss' && pb.step >= 2 ? 'stroke-amber-600 dark:stroke-amber-400 svg-flow-line' : 'stroke-slate-300 dark:stroke-slate-700'}
            strokeWidth="2"
            markerEnd={`url(#${mode === 'miss' && pb.step >= 2 ? m.arrowAmber : m.arrow})`}
          />

          {/* Final (f|d) -> RAM */}
          <line x1="530" y1="92" x2="579" y2="92" className="stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line" strokeWidth="2.1" markerEnd={`url(#${m.arrowEmerald})`} />

          {/* Moving Vector Packet */}
          <g
            style={{ transform: `translate(${tokenPos.x}px, ${tokenPos.y}px)` }}
            className="transition-transform duration-500 ease-out"
          >
            <rect
              x="-44"
              y="-12"
              width="88"
              height="24"
              rx="12"
              className={
                mode === 'miss' && pb.step >= 1
                  ? 'fill-amber-600 stroke-white dark:fill-amber-500'
                  : 'fill-emerald-600 stroke-white dark:fill-emerald-500'
              }
              strokeWidth="1.5"
            />
            <text x="0" y="3.5" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">
              {tokenPos.txt}
            </text>
          </g>
        </svg>
      )}
    </AnimatedFlowShell>
  );
};

/* ============================================================================
 * 5. 6-Step Page-Fault Trap & Restart Cycle (vm-demand-cow, sIdx=1)
 * ============================================================================ */
const PageFaultVectorFlow: React.FC = () => {
  const steps: FlowStep[] = [
    { label: '1. Reference', detail: 'Instruction accesses page M whose Page Table Entry bit is invalid (i).', tone: 'sky' },
    { label: '2. Trap to OS', detail: 'MMU hardware traps into OS page-fault handler; PCB confirms legal reference on disk.', tone: 'red' },
    { label: '3. Locate Swap', detail: 'OS locates missing page M on backing store (swap or binary file).', tone: 'amber' },
    { label: '4. Bring Into RAM', detail: 'OS allocates a free physical frame f and schedules disk read into Physical RAM.', tone: 'sky' },
    { label: '5. Reset PTE = v', detail: 'Disk finishes; OS updates PTE with frame f and flips valid bit from i → v.', tone: 'emerald' },
    { label: '6. Restart Instr.', detail: 'OS returns control and restarts the exact interrupted instruction — now a RAM hit!', tone: 'emerald' },
  ];

  const pb = useFlowPlayback(steps.length);

  const tokenPos = [
    { x: 110, y: 66, txt: '1. REF (bit=i)' },
    { x: 256, y: 150, txt: '2. TRAP OS' },
    { x: 468, y: 150, txt: '3. FIND SWAP' },
    { x: 586, y: 66, txt: '4. LOAD FRAME' },
    { x: 356, y: 66, txt: '5. PTE bit=v' },
    { x: 110, y: 66, txt: '6. RESTART ✓' },
  ][pb.step];

  return (
    <AnimatedFlowShell
      title="Animated Vector Cycle — The 6-Step Page-Fault Service Sequence (OSC Fig. 10.5)"
      caption="Trace how an invalid-bit fault safely detours through the OS kernel and backing store, updates the Page Table entry to valid, and restarts the exact interrupted instruction."
      steps={steps}
      step={pb.step}
      onStepChange={pb.setStep}
      playing={pb.playing}
      onTogglePlay={pb.togglePlay}
      onReset={pb.reset}
    >
      {(m) => (
        <svg viewBox="0 0 720 205" className="h-auto w-full" role="img" aria-label="6-step page fault animated vector diagram">
          <SvgMarkerDefs markerIds={m} />

          {/* Stations */}
          <rect x="26" y="34" width="166" height="62" rx="8" className="fill-sky-50 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.6" />
          <text x="109" y="59" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">CPU Instruction</text>
          <text x="109" y="77" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 font-mono text-[10px]">Load Page M</text>

          <rect x="272" y="34" width="166" height="62" rx="8" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/45 dark:stroke-amber-400" strokeWidth="1.6" />
          <text x="355" y="59" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">Page Table</text>
          <text x="355" y="77" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[10px]">
            {pb.step >= 4 ? 'M → [f | v]' : 'M → [— | i]'}
          </text>

          <rect x="520" y="34" width="174" height="62" rx="8" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/45 dark:stroke-emerald-400" strokeWidth="1.6" />
          <text x="607" y="59" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">Physical RAM</text>
          <text x="607" y="77" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10px]">
            {pb.step >= 3 ? 'Frame f = Page M' : 'Free Frame f'}
          </text>

          <rect x="166" y="130" width="180" height="54" rx="8" className="fill-rose-50 stroke-rose-600 dark:fill-rose-950/45 dark:stroke-rose-400" strokeWidth="1.6" />
          <text x="256" y="154" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">OS Trap Handler</text>
          <text x="256" y="170" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10px]">Check PCB + Schedule Disk</text>

          <rect x="394" y="130" width="180" height="54" rx="8" className="fill-slate-100 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-400" strokeWidth="1.6" />
          <text x="484" y="154" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">Backing Store / Swap</text>
          <text x="484" y="170" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10px]">Page M image</text>

          {/* Numbered Vector Arrows */}
          <line x1="192" y1="65" x2="269" y2="65" className={pb.step === 0 ? 'stroke-sky-600 dark:stroke-sky-400 svg-flow-line' : 'stroke-slate-400'} strokeWidth="2" markerEnd={`url(#${pb.step === 0 ? m.arrowSky : m.arrow})`} />
          <line x1="330" y1="96" x2="288" y2="127" className={pb.step === 1 ? 'stroke-rose-600 dark:stroke-rose-400 svg-flow-line' : 'stroke-slate-400'} strokeWidth="2" markerEnd={`url(#${pb.step === 1 ? m.arrowRed : m.arrow})`} />
          <line x1="346" y1="157" x2="391" y2="157" className={pb.step === 2 ? 'stroke-amber-600 dark:stroke-amber-400 svg-flow-line' : 'stroke-slate-400'} strokeWidth="2" markerEnd={`url(#${pb.step === 2 ? m.arrowAmber : m.arrow})`} />
          <line x1="574" y1="148" x2="607" y2="99" className={pb.step === 3 ? 'stroke-sky-600 dark:stroke-sky-400 svg-flow-line' : 'stroke-slate-400'} strokeWidth="2" markerEnd={`url(#${pb.step === 3 ? m.arrowSky : m.arrow})`} />
          <line x1="520" y1="54" x2="441" y2="54" className={pb.step === 4 ? 'stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line' : 'stroke-slate-400'} strokeWidth="2" markerEnd={`url(#${pb.step === 4 ? m.arrowEmerald : m.arrow})`} />
          <path d="M 272 44 Q 230 14 150 32" fill="none" className={pb.step === 5 ? 'stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line' : 'stroke-slate-400'} strokeWidth="2" markerEnd={`url(#${pb.step === 5 ? m.arrowEmerald : m.arrow})`} />

          {/* Moving Vector Packet */}
          <g
            style={{ transform: `translate(${tokenPos.x}px, ${tokenPos.y}px)` }}
            className="transition-transform duration-500 ease-out"
          >
            <rect
              x="-50"
              y="-12"
              width="100"
              height="24"
              rx="12"
              className={
                pb.step === 1
                  ? 'fill-rose-600 stroke-white dark:fill-rose-500'
                  : pb.step >= 4
                    ? 'fill-emerald-600 stroke-white dark:fill-emerald-500'
                    : 'fill-sky-600 stroke-white dark:fill-sky-500'
              }
              strokeWidth="1.5"
            />
            <text x="0" y="3.5" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">
              {tokenPos.txt}
            </text>
          </g>
        </svg>
      )}
    </AnimatedFlowShell>
  );
};

/* ============================================================================
 * 6. Second-Chance (Clock) Circular Vector Hand (vm-replacement, sIdx=2)
 * ============================================================================ */
const ClockReplacementVectorFlow: React.FC = () => {
  const steps: FlowStep[] = [
    { label: 'Fault: Load P9', detail: 'Memory full. Clock hand starts at Frame 0 holding Page 4 (ref = 1).', tone: 'sky' },
    { label: 'Skip F0 (1→0)', detail: 'F0 has ref = 1 → spare it! Clear F0.ref to 0 and advance hand to Frame 1 (ref = 1).', tone: 'amber' },
    { label: 'Skip F1 (1→0)', detail: 'F1 has ref = 1 → spare it! Clear F1.ref to 0 and advance hand to Frame 2 (ref = 0).', tone: 'amber' },
    { label: 'Evict F2 (ref=0)', detail: 'F2 has ref = 0 → victim found! Evict Page 2 cleanly.', tone: 'red' },
    { label: 'Load P9 & Advance', detail: 'Place Page 9 into F2 with ref = 1 and advance clock hand to F3 for the next fault.', tone: 'emerald' },
  ];

  const pb = useFlowPlayback(steps.length);

  // Frame states per step
  const frames = [
    { id: 'F0', page: 4, ref: pb.step >= 1 ? 0 : 1, deg: -90 },
    { id: 'F1', page: 7, ref: pb.step >= 2 ? 0 : 1, deg: -30 },
    { id: 'F2', page: pb.step >= 4 ? 9 : 2, ref: pb.step >= 4 ? 1 : 0, deg: 30 },
    { id: 'F3', page: 5, ref: 1, deg: 90 },
    { id: 'F4', page: 8, ref: 0, deg: 150 },
    { id: 'F5', page: 1, ref: 1, deg: 210 },
  ];

  // Clock hand angles in degrees (SVG 0deg = right, so subtract 90 for top = -90)
  const handAngle = [-90, -30, 30, 30, 90][pb.step];
  const cx = 190;
  const cy = 114;
  const radius = 78;

  return (
    <AnimatedFlowShell
      title="Animated Vector Dial — Second-Chance (Clock) Page Replacement Hand (OSC Fig. 10.17)"
      caption="The rotating clock vector clears reference bits from 1 → 0 as a second chance, replacing the first frame it reaches with ref = 0."
      steps={steps}
      step={pb.step}
      onStepChange={pb.setStep}
      playing={pb.playing}
      onTogglePlay={pb.togglePlay}
      onReset={pb.reset}
    >
      {(m) => (
        <svg viewBox="0 0 720 226" className="h-auto w-full" role="img" aria-label="Clock second-chance circular vector diagram">
          <SvgMarkerDefs markerIds={m} />

          {/* Circular track */}
          <circle cx={cx} cy={cy} r={radius} fill="none" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" strokeDasharray="5 4" />

          {/* Rotating Vector Clock Hand */}
          <g
            style={{
              transform: `rotate(${handAngle + 90}deg)`,
              transformOrigin: `${cx}px ${cy}px`,
            }}
            className="transition-transform duration-500 ease-out"
          >
            <line
              x1={cx}
              y1={cy}
              x2={cx}
              y2={cy - 54}
              className="stroke-crimson-600 dark:stroke-crimson-400"
              strokeWidth="3"
              markerEnd={`url(#${m.arrowRed})`}
            />
            <circle cx={cx} cy={cy} r="6" className="fill-crimson-600 dark:fill-crimson-400" />
          </g>

          {/* 6 Frame nodes */}
          {frames.map((f, idx) => {
            const rad = (f.deg * Math.PI) / 180;
            const fx = cx + radius * Math.cos(rad);
            const fy = cy + radius * Math.sin(rad);
            const isTargeted =
              (pb.step === 0 && idx === 0) ||
              (pb.step === 1 && idx === 1) ||
              ((pb.step === 2 || pb.step === 3) && idx === 2) ||
              (pb.step === 4 && idx === 3);
            const isVictim = pb.step >= 3 && idx === 2;

            return (
              <g key={f.id}>
                <rect
                  x={fx - 29}
                  y={fy - 18}
                  width="58"
                  height="36"
                  rx="7"
                  className={
                    isVictim && pb.step === 3
                      ? 'fill-rose-100 stroke-rose-600 dark:fill-rose-950/70 dark:stroke-rose-400'
                      : isVictim && pb.step === 4
                        ? 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/70 dark:stroke-emerald-400'
                        : isTargeted
                          ? 'fill-amber-100 stroke-amber-600 dark:fill-amber-950/60 dark:stroke-amber-400'
                          : 'fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600'
                  }
                  strokeWidth={isTargeted ? 2.2 : 1.5}
                />
                <text x={fx} y={fy - 2} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-mono text-[10.5px] font-bold">
                  {f.id}: P{f.page}
                </text>
                <text
                  x={fx}
                  y={fy + 12}
                  textAnchor="middle"
                  className={
                    f.ref === 1
                      ? 'fill-emerald-700 dark:fill-emerald-300 font-mono text-[9.5px] font-bold'
                      : 'fill-slate-500 dark:fill-slate-400 font-mono text-[9.5px]'
                  }
                >
                  ref={f.ref}
                </text>
              </g>
            );
          })}

          {/* Right side decision panel */}
          <rect x="366" y="24" width="332" height="178" rx="10" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
          <text x="532" y="48" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">
            Incoming Page Fault: Page 9
          </text>
          <text x="386" y="76" className="fill-slate-700 dark:fill-slate-300 font-mono text-[10.5px]">
            Rule at hand:
          </text>
          <text x="386" y="98" className="fill-amber-700 dark:fill-amber-300 font-mono text-[10.5px] font-semibold">
            if (ref == 1) → set ref = 0; advance
          </text>
          <text x="386" y="120" className="fill-rose-700 dark:fill-rose-300 font-mono text-[10.5px] font-semibold">
            if (ref == 0) → EVICT &amp; load P9
          </text>
          <line x1="386" y1="138" x2="678" y2="138" className="stroke-slate-200 dark:stroke-slate-700" />
          <text x="386" y="160" className="fill-slate-600 dark:fill-slate-300 text-[10.5px]">
            Inspecting: {pb.step === 0 ? 'F0 (P4, ref=1)' : pb.step === 1 ? 'F1 (P7, ref=1)' : pb.step <= 3 ? 'F2 (Victim ref=0)' : 'F3 (Next hand pos)'}
          </text>
          <text x="386" y="182" className="fill-emerald-700 dark:fill-emerald-300 text-[10.5px] font-semibold">
            Enhanced Clock adds modify bit: prefers clean (0,0)!
          </text>
        </svg>
      )}
    </AnimatedFlowShell>
  );
};

/* ============================================================================
 * 7. DMA Block Transfer vs. CPU Polling (PIO) Vector Flow (io-hardware-app, sIdx=1)
 * ============================================================================ */
const DmaVsPollingVectorFlow: React.FC = () => {
  const [mode, setMode] = useState<'dma' | 'polling'>('dma');

  const steps: FlowStep[] =
    mode === 'dma'
      ? [
          { label: 'Setup Block', detail: 'CPU writes 1 command block (src, dst, count) to the DMA controller and yields to other threads.', tone: 'sky' },
          { label: 'DMA-req / ack', detail: 'DMA controller handshakes directly with Disk Controller; CPU executes unrelated work.', tone: 'amber' },
          { label: 'Cycle-Stealing', detail: 'Words stream directly Disk → Memory Bus → RAM Buffer via cycle stealing without touching CPU registers.', tone: 'emerald' },
          { label: 'Single IRQ', detail: 'At count == 0, DMA raises ONE interrupt (IRQ) to notify the CPU the entire block is ready.', tone: 'emerald' },
        ]
      : [
          { label: 'Write Control', detail: 'CPU sets control register command-ready = 1 to request a single byte/word.', tone: 'sky' },
          { label: 'Spin-Poll Busy', detail: 'CPU burns cycles in a tight loop reading status.busy until hardware clears busy = 0.', tone: 'amber' },
          { label: 'CPU Reads Data-In', detail: 'CPU reads 1 word across the bus from controller data-in into a CPU register.', tone: 'red' },
          { label: 'CPU Writes RAM', detail: 'CPU stores that word into RAM — must repeat steps 1–4 for EVERY single word!', tone: 'red' },
        ];

  const pb = useFlowPlayback(steps.length);

  const handleScenario = (id: string) => {
    setMode(id as 'dma' | 'polling');
    pb.reset();
  };

  const tokenPos =
    mode === 'dma'
      ? [
          { x: 185, y: 70, txt: 'CMD BLOCK' },
          { x: 405, y: 70, txt: 'DMA REQ/ACK' },
          { x: 545, y: 122, txt: 'BUS → RAM' },
          { x: 185, y: 144, txt: '1× IRQ DONE' },
        ][pb.step]
      : [
          { x: 245, y: 70, txt: 'CMD READY' },
          { x: 245, y: 112, txt: 'SPIN POLL!' },
          { x: 280, y: 70, txt: 'BYTE → CPU' },
          { x: 445, y: 144, txt: 'CPU → RAM' },
        ][pb.step];

  return (
    <AnimatedFlowShell
      title="Animated Vector Flow — DMA Direct Cycle-Stealing vs. CPU Polling Loop (OSC Fig. 12.6)"
      caption="DMA offloads bulk word transfers straight across the system bus into RAM (triggering 1 interrupt at completion), whereas PIO polling loops the CPU on every word."
      steps={steps}
      scenarios={[
        { id: 'dma', label: 'DMA Block Transfer (1 IRQ)' },
        { id: 'polling', label: 'CPU Polling Loop (PIO)' },
      ]}
      activeScenario={mode}
      onScenarioChange={handleScenario}
      step={pb.step}
      onStepChange={pb.setStep}
      playing={pb.playing}
      onTogglePlay={pb.togglePlay}
      onReset={pb.reset}
    >
      {(m) => (
        <svg viewBox="0 0 720 198" className="h-auto w-full" role="img" aria-label="DMA vs CPU polling vector transfer flow">
          <SvgMarkerDefs markerIds={m} />

          {/* CPU */}
          <rect x="24" y="34" width="132" height="72" rx="8" className="fill-sky-50 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.7" />
          <text x="90" y="65" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">CPU</text>
          <text x="90" y="84" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px]">
            {mode === 'dma' && pb.step >= 1 && pb.step <= 2 ? 'Free for other tasks!' : mode === 'polling' && pb.step === 1 ? 'Spinning busy?' : 'Command / IRQ'}
          </text>

          {/* DMA Controller */}
          <rect
            x="248"
            y="34"
            width="148"
            height="72"
            rx="8"
            className={
              mode === 'dma'
                ? 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/45 dark:stroke-emerald-400'
                : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'
            }
            strokeWidth="1.6"
          />
          <text x="322" y="65" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">
            {mode === 'dma' ? 'DMA Controller' : 'DMA (Bypassed)'}
          </text>
          <text x="322" y="84" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-[9.5px]">
            {mode === 'dma' ? 'src, dst, count' : 'CPU handles PIO'}
          </text>

          {/* Disk Controller */}
          <rect x="492" y="34" width="204" height="72" rx="8" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/45 dark:stroke-amber-400" strokeWidth="1.7" />
          <text x="594" y="65" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">Disk Controller</text>
          <text x="594" y="84" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 font-mono text-[10px]">FIFO + Registers</text>

          {/* Main Memory (RAM) */}
          <rect x="248" y="136" width="330" height="44" rx="8" className="fill-slate-100 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-400" strokeWidth="1.7" />
          <text x="413" y="162" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">
            Main Memory (RAM Buffer)
          </text>

          {/* Vector Arrows */}
          {mode === 'dma' ? (
            <>
              <line x1="156" y1="62" x2="245" y2="62" className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line" strokeWidth="2" markerEnd={`url(#${m.arrowSky})`} />
              <line x1="396" y1="62" x2="489" y2="62" className="stroke-amber-600 dark:stroke-amber-400 svg-flow-line" strokeWidth="2" markerEnd={`url(#${m.arrowAmber})`} />
              <path d="M 594 106 L 594 158 L 581 158" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line" strokeWidth="2.4" markerEnd={`url(#${m.arrowEmerald})`} />
              <path d="M 248 158 L 90 158 L 90 110" fill="none" className={pb.step === 3 ? 'stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line' : 'stroke-slate-300 dark:stroke-slate-700'} strokeWidth="2" markerEnd={`url(#${pb.step === 3 ? m.arrowEmerald : m.arrow})`} />
            </>
          ) : (
            <>
              <path d="M 156 58 L 489 58" fill="none" className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line" strokeWidth="2" markerEnd={`url(#${m.arrowSky})`} />
              <path d="M 492 84 L 159 84" fill="none" className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line" strokeWidth="2" markerEnd={`url(#${m.arrowRed})`} />
              <path d="M 90 106 L 90 158 L 245 158" fill="none" className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line" strokeWidth="2" markerEnd={`url(#${m.arrowRed})`} />
            </>
          )}

          {/* Moving Vector Packet */}
          <g
            style={{ transform: `translate(${tokenPos.x}px, ${tokenPos.y}px)` }}
            className="transition-transform duration-500 ease-out"
          >
            <rect
              x="-50"
              y="-12"
              width="100"
              height="24"
              rx="12"
              className={
                mode === 'polling' && pb.step >= 2
                  ? 'fill-rose-600 stroke-white dark:fill-rose-500'
                  : 'fill-emerald-600 stroke-white dark:fill-emerald-500'
              }
              strokeWidth="1.5"
            />
            <text x="0" y="3.5" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">
              {tokenPos.txt}
            </text>
          </g>
        </svg>
      )}
    </AnimatedFlowShell>
  );
};

export function getAnimatedVectorDiagram(
  lessonId: string,
  sIdx: number
): React.ReactNode | null {
  if (lessonId === 'deadlock-char' && sIdx === 0) return <LockOrderVectorFlow />;
  if (lessonId === 'deadlock-avoid' && sIdx === 1) return <BankerGateVectorFlow />;
  if (lessonId === 'mem-binding-contig' && sIdx === 0) return <MmuRelocationVectorFlow />;
  if (lessonId === 'mem-paging-tlb' && sIdx === 1) return <TlbVectorFlow />;
  if (lessonId === 'vm-demand-cow' && sIdx === 1) return <PageFaultVectorFlow />;
  if (lessonId === 'vm-replacement' && sIdx === 2) return <ClockReplacementVectorFlow />;
  if (lessonId === 'io-hardware-app' && sIdx === 1) return <DmaVsPollingVectorFlow />;
  return null;
}
