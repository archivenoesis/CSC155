import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  HardDrive,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SkipForward,
  XCircle,
} from 'lucide-react';

interface PresetTabProps {
  items: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
}

const TabRow: React.FC<PresetTabProps> = ({ items, active, onChange }) => (
  <div className="flex flex-wrap gap-1.5">
    {items.map((item) => (
      <button
        key={item.id}
        type="button"
        onClick={() => onChange(item.id)}
        className={`whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
          active === item.id
            ? 'bg-crimson-700 text-white dark:bg-crimson-600'
            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
        }`}
      >
        {item.label}
      </button>
    ))}
  </div>
);

/* -------------------------------------------------------------------------- */
/* 1. Unit 4 — Deadlocks & Banker's Algorithm Simulator                        */
/* -------------------------------------------------------------------------- */

interface BankerPreset {
  id: string;
  label: string;
  mode: 'avoid' | 'detect';
  resources: string[];
  avail: number[];
  alloc: number[][];
  maxOrReq: number[][]; // Max matrix for 'avoid', Request matrix for 'detect'
  testReq?: { threadIdx: number; vector: number[]; label: string };
}

const BANKER_PRESETS: BankerPreset[] = [
  {
    id: 'ex8633-safe',
    label: 'OSC §8.6.3.3 Snapshot (Safe)',
    mode: 'avoid',
    resources: ['A', 'B', 'C'],
    avail: [3, 3, 2],
    alloc: [
      [0, 1, 0],
      [2, 0, 0],
      [3, 0, 2],
      [2, 1, 1],
      [0, 0, 2],
    ],
    maxOrReq: [
      [7, 5, 3],
      [3, 2, 2],
      [9, 0, 2],
      [2, 2, 2],
      [4, 3, 3],
    ],
  },
  {
    id: 'ex8633-t1-grant',
    label: 'T₁ Requests (1,0,2) → Grant',
    mode: 'avoid',
    resources: ['A', 'B', 'C'],
    avail: [3, 3, 2],
    alloc: [
      [0, 1, 0],
      [2, 0, 0],
      [3, 0, 2],
      [2, 1, 1],
      [0, 0, 2],
    ],
    maxOrReq: [
      [7, 5, 3],
      [3, 2, 2],
      [9, 0, 2],
      [2, 2, 2],
      [4, 3, 3],
    ],
    testReq: { threadIdx: 1, vector: [1, 0, 2], label: 'Request₁ = (1, 0, 2)' },
  },
  {
    id: 'ex8633-t0-unsafe',
    label: 'After T₁: T₀ Requests (0,2,0) → Unsafe',
    mode: 'avoid',
    resources: ['A', 'B', 'C'],
    avail: [2, 3, 0],
    alloc: [
      [0, 1, 0],
      [3, 0, 2],
      [3, 0, 2],
      [2, 1, 1],
      [0, 0, 2],
    ],
    maxOrReq: [
      [7, 5, 3],
      [3, 2, 2],
      [9, 0, 2],
      [2, 2, 2],
      [4, 3, 3],
    ],
    testReq: { threadIdx: 0, vector: [0, 2, 0], label: 'Request₀ = (0, 2, 0)' },
  },
  {
    id: 'ex83-banker',
    label: 'Ex. 8.3: T₁ (0,4,2,0) → Grant',
    mode: 'avoid',
    resources: ['A', 'B', 'C', 'D'],
    avail: [1, 5, 2, 0],
    alloc: [
      [0, 0, 1, 2],
      [1, 0, 0, 0],
      [1, 3, 5, 4],
      [0, 6, 3, 2],
      [0, 0, 1, 4],
    ],
    maxOrReq: [
      [0, 0, 1, 2],
      [1, 7, 5, 0],
      [2, 3, 5, 6],
      [0, 6, 5, 2],
      [0, 6, 5, 6],
    ],
    testReq: { threadIdx: 1, vector: [0, 4, 2, 0], label: 'Request₁ = (0, 4, 2, 0)' },
  },
  {
    id: 'det-872-deadlock',
    label: '§8.7.2 Detection: T₂ + (0,0,1) → Deadlock',
    mode: 'detect',
    resources: ['A', 'B', 'C'],
    avail: [0, 0, 0],
    alloc: [
      [0, 1, 0],
      [2, 0, 0],
      [3, 0, 3],
      [2, 1, 1],
      [0, 0, 2],
    ],
    maxOrReq: [
      [0, 0, 0],
      [2, 0, 2],
      [0, 0, 1],
      [1, 0, 0],
      [0, 0, 2],
    ],
  },
];

interface BankerStep {
  workBefore: number[];
  workAfter: number[];
  chosen: number;
  note: string;
}

function runBankerTrace(preset: BankerPreset): {
  effAvail: number[];
  effAlloc: number[][];
  needOrReq: number[][];
  steps: BankerStep[];
  sequence: number[];
  isSafeOrFree: boolean;
  requestError?: string;
} {
  let avail = [...preset.avail];
  const alloc = preset.alloc.map((r) => [...r]);
  const needOrReq =
    preset.mode === 'avoid'
      ? preset.maxOrReq.map((maxRow, i) => maxRow.map((m, j) => m - alloc[i][j]))
      : preset.maxOrReq.map((r) => [...r]);

  let requestError: string | undefined;
  if (preset.testReq) {
    const { threadIdx, vector } = preset.testReq;
    const fitsNeed = vector.every((v, j) => v <= needOrReq[threadIdx][j]);
    const fitsAvail = vector.every((v, j) => v <= avail[j]);
    if (!fitsNeed) {
      requestError = 'Denied: Request exceeds Need (claim violation).';
    } else if (!fitsAvail) {
      requestError = 'Must wait: Request exceeds Available resources.';
    } else {
      avail = avail.map((a, j) => a - vector[j]);
      alloc[threadIdx] = alloc[threadIdx].map((a, j) => a + vector[j]);
      needOrReq[threadIdx] = needOrReq[threadIdx].map((n, j) => n - vector[j]);
    }
  }

  const n = alloc.length;
  const finish = alloc.map((row) =>
    preset.mode === 'detect' ? row.every((x) => x === 0) : false
  );
  let work = [...avail];
  const steps: BankerStep[] = [];
  const sequence: number[] = [];

  if (!requestError) {
    let progress = true;
    while (progress) {
      progress = false;
      for (let i = 0; i < n; i++) {
        if (!finish[i] && needOrReq[i].every((v, j) => v <= work[j])) {
          const before = [...work];
          work = work.map((w, j) => w + alloc[i][j]);
          finish[i] = true;
          sequence.push(i);
          steps.push({
            workBefore: before,
            workAfter: [...work],
            chosen: i,
            note: `T${i} (${needOrReq[i].join(',')}) ≤ Work (${before.join(',')}) → returns Alloc (${alloc[i].join(',')})`,
          });
          progress = true;
          break;
        }
      }
    }
  }

  const isSafeOrFree = !requestError && finish.every(Boolean);
  return { effAvail: avail, effAlloc: alloc, needOrReq, steps, sequence, isSafeOrFree, requestError };
}

export const DeadlockBankerSim: React.FC<{ initialPresetId?: string }> = ({ initialPresetId }) => {
  const [presetId, setPresetId] = useState(initialPresetId ?? BANKER_PRESETS[0].id);
  const [visibleSteps, setVisibleSteps] = useState<number>(99);

  const preset = useMemo(
    () => BANKER_PRESETS.find((p) => p.id === presetId) ?? BANKER_PRESETS[0],
    [presetId]
  );
  const trace = useMemo(() => runBankerTrace(preset), [preset]);
  const shownCount = Math.min(visibleSteps, trace.steps.length);
  const finishedSet = new Set(trace.steps.slice(0, shownCount).map((s) => s.chosen));

  const currentWork =
    shownCount > 0 ? trace.steps[shownCount - 1].workAfter : trace.effAvail;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <TabRow
          items={BANKER_PRESETS.map((p) => ({ id: p.id, label: p.label }))}
          active={presetId}
          onChange={(id) => {
            setPresetId(id);
            setVisibleSteps(99);
          }}
        />
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setVisibleSteps(0)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Step 0
          </button>
          <button
            type="button"
            onClick={() => setVisibleSteps((c) => Math.min(trace.steps.length, c + 1))}
            disabled={shownCount >= trace.steps.length}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-800 disabled:opacity-40 dark:bg-slate-100 dark:text-slate-900 whitespace-nowrap shrink-0"
          >
            <SkipForward className="h-3.5 w-3.5" />
            Next Thread
          </button>
        </div>
      </div>

      {preset.testReq && (
        <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200">
          <span className="font-semibold">Simulated Pretend-Allocation:</span> {preset.testReq.label}{' '}
          → Trial Available becomes <code className="font-mono tabular-nums">({trace.effAvail.join(', ')})</code>
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
        <table className="w-full text-left text-xs tabular-nums">
          <thead className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <tr>
              <th className="px-3 py-2 font-semibold">Thread</th>
              <th className="px-3 py-2 font-semibold">Allocation ({preset.resources.join(' ')})</th>
              <th className="px-3 py-2 font-semibold">
                {preset.mode === 'avoid' ? 'Need = Max − Alloc' : 'Current Request'}
              </th>
              <th className="px-3 py-2 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {trace.effAlloc.map((allocRow, i) => {
              const done = finishedSet.has(i);
              const fitsCurrent = !done && trace.needOrReq[i].every((v, j) => v <= currentWork[j]);
              return (
                <tr
                  key={i}
                  className={
                    done
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/20'
                      : fitsCurrent
                      ? 'bg-sky-50/60 dark:bg-sky-950/20'
                      : 'bg-white dark:bg-slate-900'
                  }
                >
                  <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                    T<sub>{i}</sub>
                  </td>
                  <td className="px-3 py-2 font-mono text-slate-700 dark:text-slate-300">
                    ({allocRow.join(', ')})
                  </td>
                  <td className="px-3 py-2 font-mono text-slate-700 dark:text-slate-300">
                    ({trace.needOrReq[i].join(', ')})
                  </td>
                  <td className="px-3 py-2">
                    {done ? (
                      <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Finished (Finish[{i}] = true)
                      </span>
                    ) : fitsCurrent ? (
                      <span className="inline-flex items-center gap-1 font-medium text-sky-700 dark:text-sky-300">
                        <Lock className="h-3.5 w-3.5" />
                        Eligible (≤ Work)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-medium text-rose-700 dark:text-rose-300">
                        <XCircle className="h-3.5 w-3.5" />
                        Blocked (&gt; Work)
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3 text-xs dark:border-slate-700 dark:bg-slate-800/50">
          <div className="mb-1.5 font-semibold text-slate-700 dark:text-slate-200">
            Work Vector Trace ({shownCount}/{trace.steps.length} steps)
          </div>
          <div className="space-y-1 font-mono tabular-nums text-slate-600 dark:text-slate-300">
            <div>Start Work = ({trace.effAvail.join(', ')})</div>
            {trace.steps.slice(0, shownCount).map((s, idx) => (
              <div key={idx}>
                +{`T${s.chosen}`}: → ({s.workAfter.join(', ')})
              </div>
            ))}
          </div>
        </div>

        <div
          className={`rounded-lg border p-3 text-xs ${
            trace.isSafeOrFree
              ? 'border-emerald-200 bg-emerald-50/80 text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-200'
              : 'border-rose-200 bg-rose-50/80 text-rose-900 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-200'
          }`}
        >
          <div className="mb-1 flex items-center gap-1.5 font-semibold">
            {trace.isSafeOrFree ? (
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <ShieldAlert className="h-4 w-4 text-rose-600 dark:text-rose-400" />
            )}
            <span>
              {trace.isSafeOrFree
                ? preset.mode === 'avoid'
                  ? 'SAFE STATE — Request Can Be Granted'
                  : 'NO DEADLOCK DETECTED'
                : preset.mode === 'avoid'
                ? 'UNSAFE STATE — Request Denied (Must Wait)'
                : 'DEADLOCK DETECTED'}
            </span>
          </div>
          {trace.requestError ? (
            <p>{trace.requestError}</p>
          ) : trace.isSafeOrFree ? (
            <p className="font-mono tabular-nums">
              Sequence: &lt;{trace.sequence.map((t) => `T${t}`).join(', ')}&gt;
            </p>
          ) : (
            <p>
              After freeing completed processes ({trace.sequence.map((t) => `T${t}`).join(', ') || 'none'}),
              remaining threads cannot satisfy their{' '}
              {preset.mode === 'avoid' ? 'Need' : 'Request'} with Work = ({currentWork.join(', ')}).
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Unit 5 Part A — Contiguous Allocation & Paging/TLB Simulator            */
/* -------------------------------------------------------------------------- */

interface HoleDataset {
  id: string;
  label: string;
  holes: number[];
  requests: number[];
}

const HOLE_DATASETS: HoleDataset[] = [
  {
    id: 'osc-std',
    label: 'OSC §9.2: Holes [100,500,200,300,600] ← [212,417,112,426]',
    holes: [100, 500, 200, 300, 600],
    requests: [212, 417, 112, 426],
  },
  {
    id: 'unit5-q1',
    label: 'Unit 5 Practice #1: [300,600,350,200,750,125] ← [115,500,358,200,375]',
    holes: [300, 600, 350, 200, 750, 125],
    requests: [115, 500, 358, 200, 375],
  },
];

type FitStrategy = 'first' | 'best' | 'worst';

function simulateContiguous(holesInit: number[], requests: number[], strat: FitStrategy) {
  const holes = [...holesInit];
  const placements: { req: number; holeIdx: number | null; before?: number; after?: number }[] = [];
  for (const req of requests) {
    let chosenIdx: number | null = null;
    if (strat === 'first') {
      const idx = holes.findIndex((h) => h >= req);
      chosenIdx = idx === -1 ? null : idx;
    } else if (strat === 'best') {
      let bestSize = Infinity;
      holes.forEach((h, idx) => {
        if (h >= req && h < bestSize) {
          bestSize = h;
          chosenIdx = idx;
        }
      });
    } else {
      let worstSize = -1;
      holes.forEach((h, idx) => {
        if (h >= req && h > worstSize) {
          worstSize = h;
          chosenIdx = idx;
        }
      });
    }

    if (chosenIdx !== null) {
      const before = holes[chosenIdx];
      const after = before - req;
      holes[chosenIdx] = after;
      placements.push({ req, holeIdx: chosenIdx, before, after });
    } else {
      placements.push({ req, holeIdx: null });
    }
  }
  return { placements, finalHoles: holes };
}

export const MemoryContiguousPagingSim: React.FC<{ initialTab?: 'contig' | 'paging' }> = ({
  initialTab = 'contig',
}) => {
  const [tab, setTab] = useState<'contig' | 'paging'>(initialTab);
  const [datasetId, setDatasetId] = useState(HOLE_DATASETS[0].id);
  const [logicalAddr, setLogicalAddr] = useState<number>(3085);
  const [pageSizeKB, setPageSizeKB] = useState<number>(1);
  const [tlbHitRate, setTlbHitRate] = useState<number>(95);
  const [memAccessNs, setMemAccessNs] = useState<number>(10);

  const dataset = useMemo(
    () => HOLE_DATASETS.find((d) => d.id === datasetId) ?? HOLE_DATASETS[0],
    [datasetId]
  );

  const results = useMemo(() => {
    return {
      first: simulateContiguous(dataset.holes, dataset.requests, 'first'),
      best: simulateContiguous(dataset.holes, dataset.requests, 'best'),
      worst: simulateContiguous(dataset.holes, dataset.requests, 'worst'),
    };
  }, [dataset]);

  const pageBytes = pageSizeKB * 1024;
  const pageNum = Math.floor(logicalAddr / pageBytes);
  const pageOffset = logicalAddr % pageBytes;
  const alpha = tlbHitRate / 100;
  const eatNs = alpha * memAccessNs + (1 - alpha) * (2 * memAccessNs);

  return (
    <div className="space-y-4">
      <TabRow
        items={[
          { id: 'contig', label: 'Contiguous Placement (First / Best / Worst Fit)' },
          { id: 'paging', label: 'Paging (p, d) Splitter & TLB EAT Calculator' },
        ]}
        active={tab}
        onChange={(id) => setTab(id as 'contig' | 'paging')}
      />

      {tab === 'contig' ? (
        <div className="space-y-3">
          <TabRow
            items={HOLE_DATASETS.map((d) => ({ id: d.id, label: d.label }))}
            active={datasetId}
            onChange={setDatasetId}
          />

          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs tabular-nums">
              <thead className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2 font-semibold">Request</th>
                  <th className="px-3 py-2 font-semibold">First Fit</th>
                  <th className="px-3 py-2 font-semibold">Best Fit</th>
                  <th className="px-3 py-2 font-semibold">Worst Fit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {dataset.requests.map((req, idx) => (
                  <tr key={idx} className="bg-white dark:bg-slate-900">
                    <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                      {req} KB
                    </td>
                    {(['first', 'best', 'worst'] as FitStrategy[]).map((s) => {
                      const p = results[s].placements[idx];
                      return (
                        <td key={s} className="px-3 py-2">
                          {p.holeIdx !== null ? (
                            <span className="font-mono text-emerald-700 dark:text-emerald-300">
                              Hole #{p.holeIdx + 1} ({p.before} → {p.after} KB)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-medium text-rose-600 dark:text-rose-400">
                              <AlertTriangle className="h-3.5 w-3.5" />
                              Stranded (external frag.)
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid gap-2 sm:grid-cols-3 text-xs tabular-nums">
            {(['first', 'best', 'worst'] as const).map((s) => {
              const placed = results[s].placements.filter((p) => p.holeIdx !== null).length;
              return (
                <div
                  key={s}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/50"
                >
                  <span className="font-semibold uppercase text-slate-700 dark:text-slate-200">
                    {s} fit:
                  </span>{' '}
                  {placed}/{dataset.requests.length} placed · Holes left: [
                  {results[s].finalHoles.join(', ')}]
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-800/40">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">
              Logical Address → (Page p, Offset d)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: '3085 (1 KB)', addr: 3085, kb: 1 },
                { label: '42095 (1 KB)', addr: 42095, kb: 1 },
                { label: '16399 (4 KB)', addr: 16399, kb: 4 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setLogicalAddr(preset.addr);
                    setPageSizeKB(preset.kb);
                  }}
                  className="rounded border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <label className="space-y-1">
                <span className="text-slate-600 dark:text-slate-400">Logical Address (bytes)</span>
                <input
                  type="number"
                  min={0}
                  value={logicalAddr}
                  onChange={(e) => setLogicalAddr(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-md border border-slate-300 bg-white px-2 py-1 font-mono text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>
              <label className="space-y-1">
                <span className="text-slate-600 dark:text-slate-400">Page Size</span>
                <select
                  value={pageSizeKB}
                  onChange={(e) => setPageSizeKB(Number(e.target.value))}
                  className="w-full rounded-md border border-slate-300 bg-white px-2 py-1 font-mono text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                >
                  <option value={1}>1 KB (1024 B)</option>
                  <option value={2}>2 KB (2048 B)</option>
                  <option value={4}>4 KB (4096 B)</option>
                </select>
              </label>
            </div>
            <div className="rounded-md bg-white p-2.5 font-mono text-xs tabular-nums text-slate-800 dark:bg-slate-900 dark:text-slate-100">
              <div>
                p = ⌊{logicalAddr} / {pageBytes}⌋ = <strong className="text-crimson-700 dark:text-crimson-400">{pageNum}</strong>
              </div>
              <div>
                d = {logicalAddr} mod {pageBytes} = <strong className="text-sky-700 dark:text-sky-400">{pageOffset}</strong>
              </div>
            </div>
          </div>

          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-800/40">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">
              TLB Effective Access Time (Zero-ns TLB lookup model)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[80, 95, 99].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => {
                    setTlbHitRate(rate);
                    setMemAccessNs(10);
                  }}
                  className={`rounded border px-2 py-1 text-[11px] font-medium ${
                    tlbHitRate === rate
                      ? 'border-crimson-600 bg-crimson-50 text-crimson-800 dark:bg-crimson-950/40 dark:text-crimson-300'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {rate}% Hit Ratio
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <label className="space-y-1">
                <span className="text-slate-600 dark:text-slate-400">Hit Ratio α ({tlbHitRate}%)</span>
                <input
                  type="range"
                  min={50}
                  max={100}
                  value={tlbHitRate}
                  onChange={(e) => setTlbHitRate(Number(e.target.value))}
                  className="w-full accent-crimson-700"
                />
              </label>
              <label className="space-y-1">
                <span className="text-slate-600 dark:text-slate-400">RAM Access (ns)</span>
                <input
                  type="number"
                  min={1}
                  value={memAccessNs}
                  onChange={(e) => setMemAccessNs(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-md border border-slate-300 bg-white px-2 py-1 font-mono text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>
            </div>
            <div className="rounded-md bg-white p-2.5 font-mono text-xs tabular-nums text-slate-800 dark:bg-slate-900 dark:text-slate-100">
              <div>
                EAT = ({alpha.toFixed(2)}×{memAccessNs}) + ({(1 - alpha).toFixed(2)}×{2 * memAccessNs}) ={' '}
                <strong className="text-crimson-700 dark:text-crimson-400">{eatNs.toFixed(2)} ns</strong>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Overhead vs direct RAM: +{((eatNs / memAccessNs - 1) * 100).toFixed(1)}%
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Unit 5 Part B — Page Replacement Simulator (FIFO / OPT / LRU & Belady)  */
/* -------------------------------------------------------------------------- */

interface TracePreset {
  id: string;
  label: string;
  refs: number[];
  frames: number;
}

const PAGE_TRACES: TracePreset[] = [
  {
    id: 'osc-10',
    label: 'OSC §10.4 Trace (3 frames → 15 / 9 / 12)',
    refs: [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1],
    frames: 3,
  },
  {
    id: 'unit5-q4',
    label: 'Unit 5 Practice #4 (3 frames → 16 / 11 / 15)',
    refs: [1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6],
    frames: 3,
  },
  {
    id: 'belady-3',
    label: "Belady's String (3 frames → FIFO 9)",
    refs: [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5],
    frames: 3,
  },
  {
    id: 'belady-4',
    label: "Belady's String (4 frames → FIFO 10!)",
    refs: [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5],
    frames: 4,
  },
];

type ReplaceAlgo = 'FIFO' | 'OPT' | 'LRU';

interface ReplaceCol {
  page: number;
  frames: (number | null)[];
  fault: boolean;
  evicted: number | null;
}

function runReplacement(refs: number[], frameCount: number, algo: ReplaceAlgo): {
  cols: ReplaceCol[];
  faults: number;
} {
  const frames: (number | null)[] = Array(frameCount).fill(null);
  const fifoOrder: number[] = []; // slot indices ordered by load time
  const lastUsed = new Map<number, number>();
  const cols: ReplaceCol[] = [];
  let faults = 0;

  refs.forEach((page, stepIdx) => {
    const existingSlot = frames.indexOf(page);
    if (existingSlot !== -1) {
      lastUsed.set(page, stepIdx);
      cols.push({ page, frames: [...frames], fault: false, evicted: null });
      return;
    }

    faults++;
    const emptySlot = frames.indexOf(null);
    let targetSlot = emptySlot;
    let evicted: number | null = null;

    if (targetSlot === -1) {
      if (algo === 'FIFO') {
        targetSlot = fifoOrder.shift() ?? 0;
        evicted = frames[targetSlot];
      } else if (algo === 'OPT') {
        let farthestNext = -1;
        frames.forEach((resident, slot) => {
          const nextIdx = refs.slice(stepIdx + 1).indexOf(resident!);
          const dist = nextIdx === -1 ? Infinity : nextIdx;
          if (dist > farthestNext) {
            farthestNext = dist;
            targetSlot = slot;
          }
        });
        evicted = frames[targetSlot];
      } else {
        let oldestTime = Infinity;
        frames.forEach((resident, slot) => {
          const t = lastUsed.get(resident!) ?? -1;
          if (t < oldestTime) {
            oldestTime = t;
            targetSlot = slot;
          }
        });
        evicted = frames[targetSlot];
      }
    }

    frames[targetSlot] = page;
    fifoOrder.push(targetSlot);
    lastUsed.set(page, stepIdx);
    cols.push({ page, frames: [...frames], fault: true, evicted });
  });

  return { cols, faults };
}

export const PageReplacementSim: React.FC = () => {
  const [traceId, setTraceId] = useState(PAGE_TRACES[0].id);
  const [algo, setAlgo] = useState<ReplaceAlgo>('FIFO');
  const [demandP, setDemandP] = useState<number>(0.001);

  const trace = useMemo(
    () => PAGE_TRACES.find((t) => t.id === traceId) ?? PAGE_TRACES[0],
    [traceId]
  );

  const summary = useMemo(
    () => ({
      FIFO: runReplacement(trace.refs, trace.frames, 'FIFO'),
      OPT: runReplacement(trace.refs, trace.frames, 'OPT'),
      LRU: runReplacement(trace.refs, trace.frames, 'LRU'),
    }),
    [trace]
  );

  const activeRun = summary[algo];
  const demandEatUs = ((1 - demandP) * 200 + demandP * 8_000_000) / 1000;

  return (
    <div className="space-y-4">
      <TabRow
        items={PAGE_TRACES.map((t) => ({ id: t.id, label: t.label }))}
        active={traceId}
        onChange={setTraceId}
      />

      <div className="grid grid-cols-3 gap-2 text-xs tabular-nums">
        {(['FIFO', 'OPT', 'LRU'] as ReplaceAlgo[]).map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAlgo(a)}
            className={`rounded-lg border px-3 py-2 text-left transition-colors ${
              algo === a
                ? 'border-crimson-600 bg-crimson-50 text-crimson-900 dark:border-crimson-500 dark:bg-crimson-950/40 dark:text-crimson-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <div className="font-semibold">{a}</div>
            <div className="font-mono text-sm font-bold">{summary[a].faults} faults</div>
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
        <table className="w-full text-center text-xs font-mono tabular-nums">
          <thead>
            <tr>
              <th className="pr-2 text-left text-[11px] font-sans font-semibold text-slate-500">Ref</th>
              {activeRun.cols.map((c, idx) => (
                <th key={idx} className="px-1.5 py-1 font-bold text-slate-900 dark:text-slate-100">
                  {c.page}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: trace.frames }).map((_, fIdx) => (
              <tr key={fIdx}>
                <td className="pr-2 text-left font-sans text-[11px] text-slate-500">F{fIdx}</td>
                {activeRun.cols.map((c, idx) => (
                  <td
                    key={idx}
                    className={`border border-slate-200 px-1.5 py-1 dark:border-slate-700 ${
                      c.fault
                        ? 'bg-amber-50/70 text-slate-900 dark:bg-amber-950/30 dark:text-slate-100'
                        : 'bg-slate-50/40 text-slate-400 dark:bg-slate-800/30 dark:text-slate-500'
                    }`}
                  >
                    {c.frames[fIdx] ?? '·'}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="pr-2 pt-1 text-left font-sans text-[11px] text-slate-500">Result</td>
              {activeRun.cols.map((c, idx) => (
                <td
                  key={idx}
                  title={c.evicted !== null ? `Evicted ${c.evicted}` : undefined}
                  className={`pt-1 text-[10px] font-bold ${
                    c.fault
                      ? 'text-crimson-700 dark:text-crimson-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {c.fault ? 'PF' : 'Hit'}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs tabular-nums dark:border-slate-700 dark:bg-slate-800/50">
        <div>
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            Demand-Paging EAT (ma = 200 ns, page fault = 8 ms):
          </span>{' '}
          at <code>p = {demandP}</code> →{' '}
          <strong className="font-mono text-crimson-700 dark:text-crimson-400">
            {demandEatUs.toFixed(2)} µs
          </strong>{' '}
          ({(demandEatUs / 0.2).toFixed(0)}× slowdown)
        </div>
        <div className="flex gap-1.5">
          {[0.001, 0.0001, 0.0000025].map((pVal) => (
            <button
              key={pVal}
              type="button"
              onClick={() => setDemandP(pVal)}
              className={`rounded border px-2 py-0.5 font-mono text-[11px] ${
                demandP === pVal
                  ? 'border-crimson-600 bg-crimson-50 text-crimson-800 dark:bg-crimson-950/40 dark:text-crimson-300'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              p={pVal}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Unit 5 Part C — Disk Scheduling SVG Plot & RAID Failure Simulator       */
/* -------------------------------------------------------------------------- */

const DISK_QUEUE = [98, 183, 37, 122, 14, 124, 65, 67];
const DISK_START = 53;

type DiskAlgoId = 'fcfs' | 'scan-0' | 'scan-199' | 'cscan';

function computeDiskPath(algo: DiskAlgoId): {
  points: number[];
  total: number;
  serviceOnly?: number;
  note: string;
} {
  if (algo === 'fcfs') {
    const pts = [DISK_START, ...DISK_QUEUE];
    let total = 0;
    for (let i = 1; i < pts.length; i++) total += Math.abs(pts[i] - pts[i - 1]);
    return { points: pts, total, note: 'Services arrival order: wide swings 183 → 37 → 122 → 14 → 124.' };
  }
  const lower = DISK_QUEUE.filter((c) => c < DISK_START).sort((a, b) => a - b);
  const upper = DISK_QUEUE.filter((c) => c >= DISK_START).sort((a, b) => a - b);
  if (algo === 'scan-0') {
    const pts = [DISK_START, ...[...lower].reverse(), 0, ...upper];
    let total = 0;
    for (let i = 1; i < pts.length; i++) total += Math.abs(pts[i] - pts[i - 1]);
    return { points: pts, total, note: 'Elevator sweeps 53 → 0 (hits boundary), then reverses 0 → 183.' };
  }
  if (algo === 'scan-199') {
    const pts = [DISK_START, ...upper, 199, ...[...lower].reverse()];
    let total = 0;
    for (let i = 1; i < pts.length; i++) total += Math.abs(pts[i] - pts[i - 1]);
    return {
      points: pts,
      total,
      note: 'Unit 5 Practice #5: sweeping to 199 first yields (199−53) + (199−14) = 331 cylinders.',
    };
  }
  const pts = [DISK_START, ...upper, 199, 0, ...lower];
  let total = 0;
  for (let i = 1; i < pts.length; i++) total += Math.abs(pts[i] - pts[i - 1]);
  return {
    points: pts,
    total,
    serviceOnly: total - 199,
    note: 'Circular SCAN serves 53 → 199, jumps 199 → 0 without servicing, then serves 14, 37.',
  };
}

interface RaidSpec {
  id: '0' | '1' | '4' | '5' | '6' | '0+1' | '1+0';
  label: string;
  drives: number;
  maxLoss: number;
  topology: string;
}

const RAID_SPECS: RaidSpec[] = [
  { id: '0', label: 'RAID 0', drives: 4, maxLoss: 0, topology: 'Non-redundant block striping' },
  { id: '1', label: 'RAID 1 (4 pairs)', drives: 8, maxLoss: 4, topology: 'Full per-drive mirroring' },
  { id: '4', label: 'RAID 4', drives: 5, maxLoss: 1, topology: '4 Data + 1 Dedicated Parity (RMW=4 I/Os)' },
  { id: '5', label: 'RAID 5', drives: 5, maxLoss: 1, topology: 'Block-interleaved distributed parity' },
  { id: '6', label: 'RAID 6', drives: 6, maxLoss: 2, topology: 'P + Q dual Galois redundancy' },
  { id: '0+1', label: 'RAID 0+1', drives: 8, maxLoss: 1, topology: 'Two 4-disk stripes mirrored together' },
  { id: '1+0', label: 'RAID 1+0', drives: 8, maxLoss: 4, topology: 'Four mirrored pairs striped across top' },
];

export const DiskStorageRaidSim: React.FC<{ initialTab?: 'disk' | 'raid' }> = ({
  initialTab = 'disk',
}) => {
  const [tab, setTab] = useState<'disk' | 'raid'>(initialTab);
  const [diskAlgo, setDiskAlgo] = useState<DiskAlgoId>('fcfs');
  const [raidId, setRaidId] = useState<RaidSpec['id']>('0+1');
  const [failedDrives, setFailedDrives] = useState<number[]>([0]);

  const diskData = useMemo(() => computeDiskPath(diskAlgo), [diskAlgo]);
  const raidSpec = useMemo(() => RAID_SPECS.find((r) => r.id === raidId) ?? RAID_SPECS[5], [raidId]);

  const toggleDrive = (idx: number) => {
    setFailedDrives((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
  };

  const evaluateRaidHealth = (): { survived: boolean; detail: string } => {
    const f = new Set(failedDrives);
    if (f.size === 0) return { survived: true, detail: 'All drives healthy.' };
    if (raidSpec.id === '0') return { survived: false, detail: 'Data lost: RAID 0 has zero redundancy.' };
    if (raidSpec.id === '1' || raidSpec.id === '1+0') {
      for (let pair = 0; pair < 4; pair++) {
        if (f.has(pair) && f.has(pair + 4)) {
          return {
            survived: false,
            detail: `Data lost: both drives in mirrored pair #${pair + 1} (D${pair}, D${pair + 4}) failed.`,
          };
        }
      }
      return {
        survived: true,
        detail:
          raidSpec.id === '1+0'
            ? 'Array survives: every lost drive still has an online mirror partner.'
            : 'Mirrored array survives.',
      };
    }
    if (raidSpec.id === '0+1') {
      const topDamaged = [0, 1, 2, 3].some((d) => f.has(d));
      const botDamaged = [4, 5, 6, 7].some((d) => f.has(d));
      if (topDamaged && botDamaged) {
        return {
          survived: false,
          detail: 'Data lost: 1 failure offline-d Stripe A and 1 failure offline-d Stripe B!',
        };
      }
      return {
        survived: true,
        detail:
          'Stripe A (entire 4-drive stripe!) is degraded/offline, surviving solely on Stripe B.',
      };
    }
    if (f.size <= raidSpec.maxLoss) {
      return {
        survived: true,
        detail: `Data survives: ${f.size} failed drive(s) reconstructed via ${
          raidSpec.id === '6' ? 'P+Q dual parity' : 'XOR parity'
        }.`,
      };
    }
    return {
      survived: false,
      detail: `Data lost: ${f.size} failures exceed ${raidSpec.label} tolerance (${raidSpec.maxLoss}).`,
    };
  };

  const raidStatus = evaluateRaidHealth();

  return (
    <div className="space-y-4">
      <TabRow
        items={[
          { id: 'disk', label: 'HDD Head Scheduling (FCFS / SCAN / C-SCAN)' },
          { id: 'raid', label: 'RAID Level & Drive-Failure Fault Tolerance' },
        ]}
        active={tab}
        onChange={(id) => setTab(id as 'disk' | 'raid')}
      />

      {tab === 'disk' ? (
        <div className="space-y-3">
          <TabRow
            items={[
              { id: 'fcfs', label: 'FCFS (640 cyl)' },
              { id: 'scan-0', label: 'SCAN → 0 (236 cyl)' },
              { id: 'scan-199', label: 'SCAN → 199 (331 cyl)' },
              { id: 'cscan', label: 'C-SCAN → 199 (382 / 183)' },
            ]}
            active={diskAlgo}
            onChange={(id) => setDiskAlgo(id as DiskAlgoId)}
          />

          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <svg viewBox="0 0 640 220" className="w-full h-auto" role="img" aria-label="Disk arm trajectory">
              {/* Cylinder axis ticks */}
              {[0, 14, 37, 53, 65, 67, 98, 122, 124, 183, 199].map((cyl) => {
                const x = 30 + (cyl / 199) * 580;
                return (
                  <g key={cyl}>
                    <line x1={x} y1={28} x2={x} y2={205} className="stroke-slate-100 dark:stroke-slate-800" strokeWidth={1} />
                    <text
                      x={x}
                      y={18}
                      textAnchor="middle"
                      className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono"
                    >
                      {cyl}
                    </text>
                  </g>
                );
              })}
              <line x1={30} y1={26} x2={610} y2={26} className="stroke-slate-300 dark:stroke-slate-600" strokeWidth={1.5} />

              {diskData.points.map((cyl, idx) => {
                if (idx === 0) return null;
                const prev = diskData.points[idx - 1];
                const x1 = 30 + (prev / 199) * 580;
                const y1 = 42 + ((idx - 1) / (diskData.points.length - 1)) * 155;
                const x2 = 30 + (cyl / 199) * 580;
                const y2 = 42 + (idx / (diskData.points.length - 1)) * 155;
                const isJump = diskAlgo === 'cscan' && prev === 199 && cyl === 0;
                return (
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    strokeDasharray={isJump ? '5 4' : undefined}
                    className={
                      isJump
                        ? 'stroke-amber-500 dark:stroke-amber-400'
                        : 'stroke-crimson-600 dark:stroke-crimson-400'
                    }
                    strokeWidth={2}
                  />
                );
              })}

              {diskData.points.map((cyl, idx) => {
                const x = 30 + (cyl / 199) * 580;
                const y = 42 + (idx / (diskData.points.length - 1)) * 155;
                return (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r={idx === 0 ? 4.5 : 3.5}
                    className={
                      idx === 0
                        ? 'fill-sky-600 dark:fill-sky-400'
                        : 'fill-crimson-700 dark:fill-crimson-400'
                    }
                  />
                );
              })}
            </svg>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs tabular-nums dark:border-slate-700 dark:bg-slate-800/50">
            <div className="font-mono font-semibold text-slate-900 dark:text-slate-100">
              Total Head Movement = {diskData.total} cylinders
              {diskData.serviceOnly !== undefined && ` (${diskData.serviceOnly} excluding 199→0 return)`}
            </div>
            <div className="text-slate-600 dark:text-slate-300 mt-0.5">{diskData.note}</div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <TabRow
            items={RAID_SPECS.map((r) => ({ id: r.id, label: r.label }))}
            active={raidId}
            onChange={(id) => {
              setRaidId(id as RaidSpec['id']);
              setFailedDrives([0]);
            }}
          />

          <div className="text-xs text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-800 dark:text-slate-100">{raidSpec.label}:</span>{' '}
            {raidSpec.topology}. Click drives below to simulate disk failure:
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {Array.from({ length: raidSpec.drives }).map((_, idx) => {
              const failed = failedDrives.includes(idx);
              const isMirrorTop = (raidSpec.id === '0+1' || raidSpec.id === '1+0' || raidSpec.id === '1') && idx < 4;
              const label =
                raidSpec.id === '4' && idx === 4
                  ? 'Parity'
                  : raidSpec.id === '6' && idx >= 4
                  ? idx === 4
                    ? 'P'
                    : 'Q'
                  : `Disk ${idx}`;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleDrive(idx)}
                  className={`flex flex-col items-center gap-1 rounded-lg border p-2 text-xs transition-colors ${
                    failed
                      ? 'border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <HardDrive className="h-4 w-4" />
                  <span className="font-mono text-[11px] font-semibold">{label}</span>
                  <span className="text-[10px] opacity-80">
                    {failed ? 'FAILED' : isMirrorTop && raidSpec.id === '0+1' ? 'Stripe A' : 'Online'}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
              raidStatus.survived
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                : 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-200'
            }`}
          >
            {raidStatus.survived ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <XCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{raidStatus.detail}</span>
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. Unit 5 Part C — I/O Transfer Mechanics Comparator (Ch. 12)              */
/* -------------------------------------------------------------------------- */

const IO_MODES = {
  polling: {
    title: 'Programmed I/O (Busy-Wait Polling)',
    cpuOverhead: 'High on slow devices; low only when device responds immediately (< interrupt cost)',
    steps: [
      '1. Host polls status register in a 3-instruction loop until busy bit == 0.',
      '2. Host sets write bit + copies byte into data-out register.',
      '3. Host sets command-ready bit in command register.',
      '4. Controller notices command-ready and sets busy = 1.',
      '5. Controller reads byte from data-out and performs device I/O.',
      '6. Controller clears command-ready, error, and busy bits.',
    ],
  },
  interrupt: {
    title: 'Interrupt-Driven I/O (FLIH + SLIH)',
    cpuOverhead: 'CPU free between transfers; per-transfer cost = state save + IRQ vector + context switch',
    steps: [
      '1. Driver configures controller registers and suspends requesting thread (wait queue).',
      '2. Controller executes I/O while CPU schedules other ready threads.',
      '3. Controller asserts maskable interrupt-request line (vector 32–255 on x86).',
      '4. FLIH saves state quickly, acknowledges IRQ, schedules SLIH.',
      '5. SLIH moves buffer data / checks errors (runs preemptably at lower priority).',
      '6. Kernel wakes blocked thread on ready queue via scheduler.',
    ],
  },
  dma: {
    title: 'Direct Memory Access (DMA + Scatter-Gather)',
    cpuOverhead: '1 IRQ per entire multi-block command chain; temporary memory bus cycle stealing',
    steps: [
      '1. Host writes DMA command block (source, dest, byte count c; or scatter-gather list).',
      '2. Host writes command block address to DMA controller & resumes CPU compute.',
      '3. Device asserts DMA-request; DMA controller takes bus (cycle stealing; CPU keeps cache hits).',
      '4. DMA sends DMA-acknowledge; controller streams bytes to RAM while decrementing c.',
      '5. Once c == 0, DMA raises ONE completion interrupt to the CPU.',
      '6. Direct Virtual Memory Access (DVMA) avoids RAM completely between two memory-mapped devices.',
    ],
  },
};

export const IoTransferSim: React.FC = () => {
  const [mode, setMode] = useState<'polling' | 'interrupt' | 'dma'>('polling');
  const [stepIdx, setStepIdx] = useState(0);
  const spec = IO_MODES[mode];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <TabRow
          items={[
            { id: 'polling', label: 'Polling (6-step Handshake)' },
            { id: 'interrupt', label: 'Interrupt-Driven (FLIH/SLIH)' },
            { id: 'dma', label: 'DMA (Cycle Stealing & c==0)' },
          ]}
          active={mode}
          onChange={(id) => {
            setMode(id as 'polling' | 'interrupt' | 'dma');
            setStepIdx(0);
          }}
        />
        <button
          type="button"
          onClick={() => setStepIdx((i) => (i + 1) % spec.steps.length)}
          className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 whitespace-nowrap shrink-0"
        >
          <SkipForward className="h-3.5 w-3.5" />
          Step {stepIdx + 1}/{spec.steps.length}
        </button>
      </div>

      <div className="grid gap-2">
        {spec.steps.map((text, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setStepIdx(idx)}
            className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
              idx === stepIdx
                ? 'border-crimson-600 bg-crimson-50/80 text-crimson-950 dark:border-crimson-500 dark:bg-crimson-950/40 dark:text-crimson-100'
                : idx < stepIdx
                ? 'border-emerald-200 bg-emerald-50/40 text-slate-700 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-slate-300'
                : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
            }`}
          >
            <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-75" />
            <span>{text}</span>
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
        <span className="font-semibold">CPU Tradeoff ({spec.title}):</span> {spec.cpuOverhead}
      </div>
    </div>
  );
};
