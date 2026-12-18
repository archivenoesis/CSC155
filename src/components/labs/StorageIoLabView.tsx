import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  HardDrive,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import { CH11_12_CALC_DRILLS, DISK_SCHED_PRESETS } from '../../data/unit45Problems';
import {
  DiskAlgo,
  generateRandomDiskQueue,
  solveDiskScheduling,
} from '../../lib/unit45Solvers';
import { CustomSelect, CustomSelectOption } from '../CustomSelect';

interface StorageIoLabViewProps {
  solvedProblemIds: string[];
  onMarkProblemSolved: (problemId: string) => void;
}

const DISK_ALGO_LABELS: Record<DiskAlgo, string> = {
  fcfs: 'FCFS',
  'scan-0': 'SCAN → 0',
  'scan-max': 'SCAN → Max',
  cscan: 'C-SCAN → Max',
};

interface RaidScenario {
  id: string;
  level: '0' | '1' | '4' | '5' | '6' | '0+1' | '1+0';
  label: string;
  drives: number;
  maxLoss: number;
  topology: string;
}

const RAID_SCENARIOS: RaidScenario[] = [
  { id: '0', level: '0', label: 'RAID 0', drives: 4, maxLoss: 0, topology: 'Striping without parity/mirroring' },
  { id: '1', level: '1', label: 'RAID 1', drives: 8, maxLoss: 4, topology: '4 independent mirrored pairs (D_k ↔ D_{k+4})' },
  { id: '4', level: '4', label: 'RAID 4', drives: 5, maxLoss: 1, topology: '4 Data + 1 Dedicated Parity drive (RMW = 4 I/Os)' },
  { id: '5', level: '5', label: 'RAID 5', drives: 5, maxLoss: 1, topology: 'Block-interleaved distributed parity' },
  { id: '6', level: '6', label: 'RAID 6', drives: 6, maxLoss: 2, topology: 'Dual P + Q parity across 6 drives' },
  { id: '0+1', level: '0+1', label: 'RAID 0+1', drives: 8, maxLoss: 1, topology: 'Mirror of two 4-disk stripes (D0..3 vs D4..7)' },
  { id: '1+0', level: '1+0', label: 'RAID 1+0', drives: 8, maxLoss: 4, topology: 'Stripe across four 2-disk mirrors (D_k ↔ D_{k+4})' },
];

export const StorageIoLabView: React.FC<StorageIoLabViewProps> = ({
  solvedProblemIds,
  onMarkProblemSolved,
}) => {
  const [subTab, setSubTab] = useState<'disk' | 'raid'>('disk');
  const solvedSet = useMemo(() => new Set(solvedProblemIds), [solvedProblemIds]);

  /* ---------------- Disk Scheduling State ---------------- */
  const [presets, setPresets] = useState(DISK_SCHED_PRESETS);
  const [presetId, setPresetId] = useState(DISK_SCHED_PRESETS[0].id);
  const [algo, setAlgo] = useState<DiskAlgo>('scan-max');
  const [customMode, setCustomMode] = useState(false);
  const [customStart, setCustomStart] = useState(53);
  const [customMaxCyl, setCustomMaxCyl] = useState(199);
  const [customQueueText, setCustomQueueText] = useState('98, 183, 37, 122, 14, 124, 65, 67');

  const [seqDraft, setSeqDraft] = useState<number[]>([]);
  const [totalInput, setTotalInput] = useState('');
  const [checked, setChecked] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const activePreset = useMemo(
    () => presets.find((p) => p.id === presetId) ?? presets[0],
    [presets, presetId]
  );

  const effDisk = useMemo(() => {
    if (!customMode) return activePreset;
    const maxCylinder = Math.max(20, customMaxCyl);
    const headStart = Math.min(maxCylinder, Math.max(0, customStart));
    const queue = customQueueText
      .split(/[\s,]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && n >= 0 && n <= maxCylinder);
    return {
      id: `${activePreset.id}-custom`,
      title: 'Custom Disk Queue Problem',
      sourceNote: `Cylinders 0–${maxCylinder}, initial head at ${headStart}`,
      headStart,
      maxCylinder,
      queue: queue.length > 0 ? queue : [40, 120, 15, 175],
    };
  }, [customMode, activePreset, customStart, customMaxCyl, customQueueText]);

  const solution = useMemo(
    () => solveDiskScheduling(effDisk.headStart, effDisk.queue, effDisk.maxCylinder, algo),
    [effDisk, algo]
  );

  const resetInputs = () => {
    setSeqDraft([]);
    setTotalInput('');
    setChecked(false);
    setRevealed(false);
  };

  const handleRandomDisk = () => {
    const rnd = generateRandomDiskQueue(199, 7);
    const stamp = Date.now().toString().slice(-4);
    const nextItem = {
      id: `disk-gen-${stamp}`,
      title: `Random Disk Queue #${stamp} (Head at ${rnd.headStart})`,
      sourceNote: `Cylinders 0–${rnd.maxCylinder}, 7 random cylinder requests`,
      headStart: rnd.headStart,
      maxCylinder: rnd.maxCylinder,
      queue: rnd.queue,
    };
    setPresets((prev) => [...prev, nextItem]);
    setPresetId(nextItem.id);
    setCustomMode(false);
    resetInputs();
  };

  const selectOptions: CustomSelectOption[] = useMemo(
    () =>
      presets.map((p, idx) => ({
        value: p.id,
        label: `${idx + 1}. ${p.title}`,
        sublabel: `Head ${p.headStart} · Queue [${p.queue.join(', ')}]`,
        badge: solvedSet.has(`${p.id}-${algo}`) ? 'Solved' : undefined,
      })),
    [presets, solvedSet, algo]
  );

  const seqMatch =
    seqDraft.length === solution.serviceOrder.length &&
    seqDraft.every((val, i) => val === solution.serviceOrder[i]);

  const enteredTotal = Number(totalInput.trim());
  const totalMatch =
    totalInput.trim() !== '' &&
    !Number.isNaN(enteredTotal) &&
    (enteredTotal === solution.totalMovement ||
      (solution.serviceOnlyMovement !== undefined &&
        enteredTotal === solution.serviceOnlyMovement));

  const handleCheckDisk = () => {
    setChecked(true);
    const seqRequiredOk = seqDraft.length === 0 || seqMatch;
    if (totalMatch && seqRequiredOk && !customMode) {
      onMarkProblemSolved(`${effDisk.id}-${algo}`);
    }
  };

  /* ---------------- RAID Fault Tolerance + Ch. 11/12 Drills ---------------- */
  const [raidLevel, setRaidLevel] = useState<RaidScenario['level']>('0+1');
  const [failedDrives, setFailedDrives] = useState<number[]>([0]);
  const [drillValues, setDrillValues] = useState<Record<string, string>>({});
  const [drillChecked, setDrillChecked] = useState<Record<string, boolean>>({});
  const [drillShown, setDrillShown] = useState<Record<string, boolean>>({});

  const activeRaid = useMemo(
    () => RAID_SCENARIOS.find((r) => r.level === raidLevel) ?? RAID_SCENARIOS[5],
    [raidLevel]
  );

  const raidHealth = useMemo(() => {
    const f = new Set(failedDrives);
    if (f.size === 0) return { survived: true, note: 'All drives healthy.' };
    if (activeRaid.level === '0') {
      return { survived: false, note: 'DATA LOST: RAID 0 has zero redundancy.' };
    }
    if (activeRaid.level === '1' || activeRaid.level === '1+0') {
      for (let pair = 0; pair < 4; pair++) {
        if (f.has(pair) && f.has(pair + 4)) {
          return {
            survived: false,
            note: `DATA LOST: Both drives in mirrored pair #${pair + 1} (Disk ${pair} & Disk ${pair + 4}) failed.`,
          };
        }
      }
      return {
        survived: true,
        note: `SURVIVES: Every failed drive still has its mirror partner online (${f.size} failed).`,
      };
    }
    if (activeRaid.level === '0+1') {
      const topOffline = [0, 1, 2, 3].some((d) => f.has(d));
      const botOffline = [4, 5, 6, 7].some((d) => f.has(d));
      if (topOffline && botOffline) {
        return {
          survived: false,
          note: 'DATA LOST: Failure in BOTH Stripe A (D0–D3) and Stripe B (D4–D7) takes the entire array down.',
        };
      }
      return {
        survived: true,
        note: 'SURVIVES DEGRADED: Only one 4-disk stripe failed; the mirrored stripe serves all data.',
      };
    }
    if (f.size <= activeRaid.maxLoss) {
      return {
        survived: true,
        note: `SURVIVES: ${f.size} failure(s) tolerated via ${activeRaid.level === '6' ? 'P+Q dual parity' : 'XOR parity'}.`,
      };
    }
    return {
      survived: false,
      note: `DATA LOST: ${f.size} failures exceed ${activeRaid.label} max tolerance (${activeRaid.maxLoss}).`,
    };
  }, [activeRaid, failedDrives]);

  const availableChips = useMemo(() => {
    const base = [...effDisk.queue];
    if (algo === 'scan-0') base.push(0);
    if (algo === 'scan-max') base.push(effDisk.maxCylinder);
    if (algo === 'cscan') {
      base.push(effDisk.maxCylinder);
      base.push(0);
    }
    return Array.from(new Set(base)).sort((a, b) => a - b);
  }, [effDisk, algo]);

  return (
    <div className="min-w-0 space-y-5">
      <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-crimson-700 dark:text-crimson-400">
          Unit 5 Part C · OSC Chapters 11 &amp; 12 · Storage, Disk Scheduling &amp; RAID
        </p>
        <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-50">
          Disk Head Scheduling Solver &amp; RAID / I/O Drills
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          Trace head service order and total cylinder movement across FCFS, SCAN, and C-SCAN,
          simulate multi-drive RAID failures, and solve MTBF / MTTDL / striping problems.
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {[
            { id: 'disk', label: 'Disk Scheduling Solver (FCFS / SCAN / C-SCAN)' },
            { id: 'raid', label: `RAID Sandbox & Ch. 11–12 Drills (${CH11_12_CALC_DRILLS.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as 'disk' | 'raid')}
              className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                subTab === t.id
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'disk' ? (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1 sm:max-w-lg">
              <CustomSelect
                ariaLabel="Select disk scheduling preset"
                value={activePreset.id}
                options={selectOptions}
                onChange={(val) => {
                  setPresetId(val);
                  setCustomMode(false);
                  resetInputs();
                }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="grid grid-cols-4 rounded-md border border-slate-300 bg-slate-100 p-0.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
                {(['fcfs', 'scan-0', 'scan-max', 'cscan'] as DiskAlgo[]).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => {
                      setAlgo(a);
                      resetInputs();
                    }}
                    className={`whitespace-nowrap rounded px-2 py-1 transition-colors ${
                      algo === a
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {DISK_ALGO_LABELS[a]}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleRandomDisk}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Random</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCustomStart(activePreset.headStart);
                  setCustomMaxCyl(activePreset.maxCylinder);
                  setCustomQueueText(activePreset.queue.join(', '));
                  setCustomMode((v) => !v);
                  resetInputs();
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold ${
                  customMode
                    ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-400 dark:bg-sky-950/40 dark:text-sky-200'
                    : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Custom</span>
              </button>
            </div>
          </div>

          {customMode && (
            <div className="grid gap-3 rounded-lg border border-sky-200 bg-sky-50/50 p-3.5 text-xs sm:grid-cols-4 dark:border-sky-900/60 dark:bg-sky-950/20">
              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Head Start
                </span>
                <input
                  type="number"
                  min={0}
                  value={customStart}
                  onChange={(e) => {
                    setCustomStart(Number(e.target.value) || 0);
                    resetInputs();
                  }}
                  className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Max Cylinder
                </span>
                <input
                  type="number"
                  min={20}
                  value={customMaxCyl}
                  onChange={(e) => {
                    setCustomMaxCyl(Number(e.target.value) || 199);
                    resetInputs();
                  }}
                  className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Request Queue (comma-separated)
                </span>
                <input
                  type="text"
                  value={customQueueText}
                  onChange={(e) => {
                    setCustomQueueText(e.target.value);
                    resetInputs();
                  }}
                  className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>
            </div>
          )}

          <div className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {effDisk.title} · {DISK_ALGO_LABELS[algo]}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {effDisk.sourceNote}
                </p>
              </div>
              <div className="rounded border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold tabular-nums text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                Range 0–{effDisk.maxCylinder} · Start = {effDisk.headStart}
              </div>
            </div>

            <div className="mt-3 rounded-md border border-slate-200 bg-slate-50/70 px-3.5 py-2 font-mono text-xs tabular-nums text-slate-800 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200">
              <strong>Queue:</strong> {effDisk.queue.join(', ')}
            </div>

            {/* Step 1: Clickable Service Sequence Builder */}
            <div className="mt-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  Step 1 · Click cylinders in exact visit order (include boundary 0 or{' '}
                  {effDisk.maxCylinder} if SCAN/C-SCAN reaches it, or leave empty to check movement
                  only):
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSeqDraft([]);
                    setChecked(false);
                  }}
                  className="font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400"
                >
                  Clear Order
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {availableChips.map((cyl) => {
                  const used = seqDraft.includes(cyl);
                  return (
                    <button
                      key={cyl}
                      type="button"
                      onClick={() => {
                        setSeqDraft((prev) =>
                          prev.includes(cyl)
                            ? prev.filter((x) => x !== cyl)
                            : [...prev, cyl]
                        );
                        setChecked(false);
                      }}
                      className={`rounded border px-2.5 py-1 font-mono text-xs font-bold tabular-nums transition-colors ${
                        used
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : cyl === 0 || cyl === effDisk.maxCylinder
                            ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
                            : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {cyl}
                    </button>
                  );
                })}
              </div>

              <div className="font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                Your Path:{' '}
                <strong>
                  {effDisk.headStart}
                  {seqDraft.length > 0 ? ` → ${seqDraft.join(' → ')}` : ' → ...'}
                </strong>
              </div>
            </div>

            {/* Step 2: Total Head Movement */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <span>Step 2 · Total Head Movement (cylinders):</span>
                <input
                  type="number"
                  min={0}
                  placeholder="e.g. 331"
                  value={totalInput}
                  onChange={(e) => {
                    setTotalInput(e.target.value);
                    setChecked(false);
                  }}
                  className={`w-28 rounded-md border px-2.5 py-1.5 font-mono text-sm tabular-nums focus:outline-none ${
                    checked
                      ? totalMatch
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                        : 'border-red-400 bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200'
                      : 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                  }`}
                />
              </label>
              {algo === 'cscan' && (
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Either full head travel (including return jump) or service-only total is accepted.
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={handleCheckDisk}
                className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Check Answer</span>
              </button>
              <button
                type="button"
                onClick={() => setRevealed((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {revealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span>{revealed ? 'Hide Plot & Deltas' : 'Show Trajectory Plot & Deltas'}</span>
              </button>
              <button
                type="button"
                onClick={resetInputs}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {checked && (
              <div
                className={`mt-4 flex flex-wrap items-center gap-4 rounded-lg border p-3.5 text-xs font-semibold ${
                  totalMatch && (seqDraft.length === 0 || seqMatch)
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                }`}
              >
                <span className="inline-flex items-center gap-1">
                  {totalMatch ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-600" />
                  )}
                  Head Movement:{' '}
                  {totalMatch
                    ? `Correct (${solution.totalMovement} cylinders${
                        solution.serviceOnlyMovement !== undefined
                          ? ` / ${solution.serviceOnlyMovement} service-only`
                          : ''
                      })`
                    : 'Incorrect — verify boundary visits & step deltas'}
                </span>
                {seqDraft.length > 0 && (
                  <span className="inline-flex items-center gap-1">
                    {seqMatch ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600" />
                    )}
                    Visit Order: {seqMatch ? 'Exact match' : 'Order mismatch'}
                  </span>
                )}
              </div>
            )}

            {(revealed || (checked && totalMatch)) && (
              <div className="mt-4 space-y-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/40">
                <div className="overflow-hidden rounded border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
                  <svg
                    viewBox="0 0 640 215"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Disk arm trajectory plot"
                  >
                    {Array.from(new Set([0, effDisk.maxCylinder, ...solution.points])).map(
                      (cyl) => {
                        const x = 30 + (cyl / effDisk.maxCylinder) * 580;
                        return (
                          <g key={cyl}>
                            <line
                              x1={x}
                              y1={28}
                              x2={x}
                              y2={200}
                              className="stroke-slate-100 dark:stroke-slate-800"
                              strokeWidth={1}
                            />
                            <text
                              x={x}
                              y={18}
                              textAnchor="middle"
                              className="fill-slate-600 font-mono text-[9px] dark:fill-slate-400"
                            >
                              {cyl}
                            </text>
                          </g>
                        );
                      }
                    )}
                    <line
                      x1={30}
                      y1={26}
                      x2={610}
                      y2={26}
                      className="stroke-slate-300 dark:stroke-slate-600"
                      strokeWidth={1.5}
                    />
                    {solution.points.map((cyl, idx) => {
                      if (idx === 0) return null;
                      const prev = solution.points[idx - 1];
                      const x1 = 30 + (prev / effDisk.maxCylinder) * 580;
                      const y1 = 42 + ((idx - 1) / (solution.points.length - 1)) * 150;
                      const x2 = 30 + (cyl / effDisk.maxCylinder) * 580;
                      const y2 = 42 + (idx / (solution.points.length - 1)) * 150;
                      const isJump =
                        algo === 'cscan' && prev === effDisk.maxCylinder && cyl === 0;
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
                    {solution.points.map((cyl, idx) => {
                      const x = 30 + (cyl / effDisk.maxCylinder) * 580;
                      const y = 42 + (idx / (solution.points.length - 1)) * 150;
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

                <div className="space-y-1 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                  <div>
                    <strong>Path:</strong> {solution.points.join(' → ')}
                  </div>
                  <div>
                    <strong>Deltas:</strong>{' '}
                    {solution.segments
                      .map((s) => `|${s.to}−${s.from}|=${s.delta}`)
                      .join(' + ')}{' '}
                    = <strong>{solution.totalMovement} cylinders</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Sub-tab 2: RAID Sandbox + Ch. 11 & 12 Drills */
        <div className="space-y-6">
          {/* Interactive RAID Failure Simulator */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Interactive RAID Failure &amp; Topology Tester
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Click drives to simulate concurrent failures—contrast RAID 0+1 vs. RAID 1+0.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {RAID_SCENARIOS.map((r) => (
                  <button
                    key={r.level}
                    type="button"
                    onClick={() => {
                      setRaidLevel(r.level);
                      setFailedDrives([0]);
                    }}
                    className={`rounded border px-2.5 py-1 text-xs font-semibold ${
                      raidLevel === r.level
                        ? 'border-crimson-600 bg-crimson-50 text-crimson-900 dark:bg-crimson-950/50 dark:text-crimson-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">{activeRaid.label}:</strong>{' '}
              {activeRaid.topology}.
            </p>

            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
              {Array.from({ length: activeRaid.drives }).map((_, idx) => {
                const failed = failedDrives.includes(idx);
                const label =
                  activeRaid.level === '4' && idx === 4
                    ? 'Parity'
                    : activeRaid.level === '6' && idx >= 4
                      ? idx === 4
                        ? 'P'
                        : 'Q'
                      : `Disk ${idx}`;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setFailedDrives((prev) =>
                        prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
                      )
                    }
                    className={`flex flex-col items-center gap-1 rounded-lg border p-2 text-xs transition-colors ${
                      failed
                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200'
                    }`}
                  >
                    <HardDrive className="h-4 w-4" />
                    <span className="font-mono text-[11px] font-bold">{label}</span>
                    <span className="text-[10px] font-semibold">
                      {failed ? 'FAILED' : 'Online'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className={`mt-3 flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${
                raidHealth.survived
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/35 dark:text-emerald-200'
                  : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/35 dark:text-rose-200'
              }`}
            >
              {raidHealth.survived ? (
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <ShieldAlert className="h-4 w-4 shrink-0 text-rose-600" />
              )}
              <span>{raidHealth.note}</span>
            </div>
          </div>

          {/* Quantitative Storage & I/O Formula Drills */}
          <div className="grid gap-4 md:grid-cols-2">
            {CH11_12_CALC_DRILLS.map((drill) => {
              const raw = drillValues[drill.id] ?? '';
              const num = Number(raw.trim());
              const isChecked = !!drillChecked[drill.id];
              const isOk =
                isChecked &&
                raw.trim() !== '' &&
                !Number.isNaN(num) &&
                Math.abs(num - drill.expected) <= drill.tolerance;
              const isShown = !!drillShown[drill.id];

              return (
                <article
                  key={drill.id}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {drill.chapter.toUpperCase()}
                    </div>
                    <h3 className="mt-0.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      {drill.title}
                      {solvedSet.has(drill.id) ? ' ✓' : ''}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                      {drill.prompt}
                    </p>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="number"
                        step="any"
                        placeholder={`Value (${drill.unitLabel})`}
                        value={raw}
                        onChange={(e) => {
                          setDrillValues((prev) => ({ ...prev, [drill.id]: e.target.value }));
                          setDrillChecked((prev) => ({ ...prev, [drill.id]: false }));
                        }}
                        className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs tabular-nums text-slate-900 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {drill.unitLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setDrillChecked((prev) => ({ ...prev, [drill.id]: true }));
                          const v = Number((drillValues[drill.id] ?? '').trim());
                          if (
                            !Number.isNaN(v) &&
                            Math.abs(v - drill.expected) <= drill.tolerance
                          ) {
                            onMarkProblemSolved(drill.id);
                          }
                        }}
                        className="rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
                      >
                        Check
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDrillShown((prev) => ({ ...prev, [drill.id]: !prev[drill.id] }))
                        }
                        className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {isShown ? 'Hide Steps' : 'Steps'}
                      </button>
                    </div>

                    {isChecked && (
                      <div
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          isOk
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-700 dark:text-red-400'
                        }`}
                      >
                        {isOk ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            <span>
                              Correct ({drill.expected} {drill.unitLabel})
                            </span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4" />
                            <span>Incorrect — check the formula or open steps</span>
                          </>
                        )}
                      </div>
                    )}

                    {isShown && (
                      <ol className="list-decimal space-y-1 rounded border border-slate-200 bg-slate-50 p-3 pl-7 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
                        {drill.steps.map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ol>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
