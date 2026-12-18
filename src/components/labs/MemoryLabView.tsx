import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import {
  CH9_CALC_DRILLS,
  CONTIGUOUS_PRESETS,
  PAGING_PRESETS,
} from '../../data/unit45Problems';
import {
  FitStrategy,
  generateRandomContiguousInput,
  generateRandomPagingProblem,
  solveContiguousAllocation,
  solvePagingAddresses,
} from '../../lib/unit45Solvers';
import { CustomSelect, CustomSelectOption } from '../CustomSelect';

interface MemoryLabViewProps {
  solvedProblemIds: string[];
  onMarkProblemSolved: (problemId: string) => void;
}

type MemorySubTab = 'contig' | 'paging' | 'drills';

export const MemoryLabView: React.FC<MemoryLabViewProps> = ({
  solvedProblemIds,
  onMarkProblemSolved,
}) => {
  const [subTab, setSubTab] = useState<MemorySubTab>('contig');
  const solvedSet = useMemo(() => new Set(solvedProblemIds), [solvedProblemIds]);

  /* ---------------- Contiguous Allocation State ---------------- */
  const [contigPresets, setContigPresets] = useState(CONTIGUOUS_PRESETS);
  const [contigId, setContigId] = useState(CONTIGUOUS_PRESETS[0].id);
  const [strategy, setStrategy] = useState<FitStrategy>('first');
  const [customContig, setCustomContig] = useState(false);
  const [customHolesText, setCustomHolesText] = useState('100, 500, 200, 300, 600');
  const [customReqsText, setCustomReqsText] = useState('212, 417, 112, 426');

  const [holePicks, setHolePicks] = useState<Record<number, string>>({});
  const [leftoverInputs, setLeftoverInputs] = useState<Record<number, string>>({});
  const [contigChecked, setContigChecked] = useState(false);
  const [contigRevealed, setContigRevealed] = useState(false);

  const activeContig = useMemo(
    () => contigPresets.find((p) => p.id === contigId) ?? contigPresets[0],
    [contigPresets, contigId]
  );

  const parseNumList = (raw: string): number[] =>
    raw
      .split(/[\s,]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && n > 0);

  const effContig = useMemo(() => {
    if (!customContig) return activeContig;
    const holes = parseNumList(customHolesText);
    const requests = parseNumList(customReqsText);
    return {
      id: `${activeContig.id}-custom`,
      title: 'Custom Contiguous Memory Partition Problem',
      sourceNote: 'User-defined hole sizes & allocation requests',
      holes: holes.length > 0 ? holes : [200, 400, 300],
      requests: requests.length > 0 ? requests : [150, 250],
      unit: 'KB' as const,
    };
  }, [customContig, activeContig, customHolesText, customReqsText]);

  const contigSol = useMemo(
    () => solveContiguousAllocation(effContig.holes, effContig.requests, strategy),
    [effContig, strategy]
  );

  const resetContigAnswers = () => {
    setHolePicks({});
    setLeftoverInputs({});
    setContigChecked(false);
    setContigRevealed(false);
  };

  const handleRandomContig = () => {
    const rnd = generateRandomContiguousInput();
    const stamp = Date.now().toString().slice(-4);
    const newItem = {
      id: `contig-gen-${stamp}`,
      title: `Random Contiguous Problem #${stamp}`,
      sourceNote: 'Generated 5-hole / 4-request placement drill',
      holes: rnd.holes,
      requests: rnd.requests,
      unit: 'KB' as const,
    };
    setContigPresets((prev) => [...prev, newItem]);
    setContigId(newItem.id);
    setCustomContig(false);
    resetContigAnswers();
  };

  const contigOptions: CustomSelectOption[] = useMemo(
    () =>
      contigPresets.map((p, idx) => ({
        value: p.id,
        label: `${idx + 1}. ${p.title}`,
        sublabel: `Holes [${p.holes.join(', ')}] ← [${p.requests.join(', ')}]`,
        badge: solvedSet.has(`${p.id}-${strategy}`) ? 'Solved' : undefined,
      })),
    [contigPresets, solvedSet, strategy]
  );

  const handleCheckContig = () => {
    setContigChecked(true);
    const allRight = contigSol.steps.every((st, idx) => {
      const expectedHole = st.holeIdx === null ? 'wait' : String(st.holeIdx);
      const pickOk = holePicks[idx] === expectedHole;
      if (!pickOk) return false;
      if (st.holeAfter === null) return true;
      return (leftoverInputs[idx] ?? '').trim() === String(st.holeAfter);
    });
    if (allRight && !customContig) {
      onMarkProblemSolved(`${effContig.id}-${strategy}`);
    }
  };

  /* ---------------- Paging Translation State ---------------- */
  const [pagingPresets, setPagingPresets] = useState(PAGING_PRESETS);
  const [pagingId, setPagingId] = useState(PAGING_PRESETS[0].id);
  const [pagingInputs, setPagingInputs] = useState<
    Record<number, { p: string; d: string; phys: string }>
  >({});
  const [pagingChecked, setPagingChecked] = useState(false);
  const [pagingRevealed, setPagingRevealed] = useState(false);

  const activePaging = useMemo(
    () => pagingPresets.find((p) => p.id === pagingId) ?? pagingPresets[0],
    [pagingPresets, pagingId]
  );

  const pagingSol = useMemo(
    () =>
      solvePagingAddresses(
        activePaging.pageSizeBytes,
        activePaging.pageTable,
        activePaging.addresses
      ),
    [activePaging]
  );

  const resetPagingAnswers = () => {
    setPagingInputs({});
    setPagingChecked(false);
    setPagingRevealed(false);
  };

  const handleRandomPaging = () => {
    const rnd = generateRandomPagingProblem();
    const stamp = Date.now().toString().slice(-4);
    const nextItem = {
      id: `paging-gen-${stamp}`,
      title: `Random Paging Translation #${stamp} (${rnd.pageSizeBytes}-B Pages)`,
      sourceNote: 'Generated logical-to-physical translation drill',
      pageSizeBytes: rnd.pageSizeBytes,
      pageTable: rnd.pageTable,
      addresses: rnd.addresses,
    };
    setPagingPresets((prev) => [...prev, nextItem]);
    setPagingId(nextItem.id);
    resetPagingAnswers();
  };

  const handleCheckPaging = () => {
    setPagingChecked(true);
    const allOk = pagingSol.every((row, idx) => {
      const inp = pagingInputs[idx] || { p: '', d: '', phys: '' };
      const pOk = inp.p.trim() === String(row.pageNumber);
      const dOk = inp.d.trim() === String(row.offset);
      const physOk =
        row.physicalAddr === null || inp.phys.trim() === String(row.physicalAddr);
      return pOk && dOk && physOk;
    });
    if (allOk) onMarkProblemSolved(activePaging.id);
  };

  /* ---------------- Ch. 9 Formula Drills ---------------- */
  const [drillValues, setDrillValues] = useState<Record<string, string>>({});
  const [drillChecked, setDrillChecked] = useState<Record<string, boolean>>({});
  const [drillShown, setDrillShown] = useState<Record<string, boolean>>({});

  return (
    <div className="min-w-0 space-y-5">
      <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-crimson-700 dark:text-crimson-400">
          Unit 5 Part A · OSC Chapter 9 · Main Memory &amp; Address Translation
        </p>
        <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-50">
          Contiguous Allocation, Paging Translation &amp; TLB Drills
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          Solve First/Best/Worst-Fit partition placement problems, split logical addresses into{' '}
          <code className="font-mono">(p, d)</code> physical frames, and drill TLB &amp; Inverted
          Page Table formulas.
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {[
            { id: 'contig', label: 'Contiguous Fit (First / Best / Worst)' },
            { id: 'paging', label: 'Paging (p, d) → Physical Translator' },
            { id: 'drills', label: `Ch. 9 Formula Drills (${CH9_CALC_DRILLS.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as MemorySubTab)}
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

      {/* Sub-tab 1: Contiguous Fit Solver */}
      {subTab === 'contig' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1 sm:max-w-lg">
              <CustomSelect
                ariaLabel="Select contiguous allocation problem"
                value={activeContig.id}
                options={contigOptions}
                onChange={(val) => {
                  setContigId(val);
                  setCustomContig(false);
                  resetContigAnswers();
                }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="grid grid-cols-3 rounded-md border border-slate-300 bg-slate-100 p-0.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
                {(['first', 'best', 'worst'] as FitStrategy[]).map((strat) => (
                  <button
                    key={strat}
                    type="button"
                    onClick={() => {
                      setStrategy(strat);
                      resetContigAnswers();
                    }}
                    className={`rounded px-2.5 py-1 capitalize transition-colors ${
                      strategy === strat
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {strat} Fit
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleRandomContig}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Random</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCustomHolesText(activeContig.holes.join(', '));
                  setCustomReqsText(activeContig.requests.join(', '));
                  setCustomContig((v) => !v);
                  resetContigAnswers();
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold ${
                  customContig
                    ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-400 dark:bg-sky-950/40 dark:text-sky-200'
                    : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Custom</span>
              </button>
            </div>
          </div>

          {customContig && (
            <div className="grid gap-3 rounded-lg border border-sky-200 bg-sky-50/50 p-3.5 text-xs sm:grid-cols-2 dark:border-sky-900/60 dark:bg-sky-950/20">
              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Initial Memory Holes (comma-separated KB)
                </span>
                <input
                  type="text"
                  value={customHolesText}
                  onChange={(e) => {
                    setCustomHolesText(e.target.value);
                    resetContigAnswers();
                  }}
                  className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Process Requests in Arrival Order (KB)
                </span>
                <input
                  type="text"
                  value={customReqsText}
                  onChange={(e) => {
                    setCustomReqsText(e.target.value);
                    resetContigAnswers();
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
                  {effContig.title} · <span className="capitalize">{strategy} Fit</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {effContig.sourceNote}
                </p>
              </div>
              <div className="font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                Initial Holes:{' '}
                <strong>
                  {effContig.holes.map((h, i) => `#${i + 1}:${h}K`).join('  ')}
                </strong>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                    <th className="px-3 py-2 font-semibold">Process Request</th>
                    <th className="px-3 py-2 font-semibold">Assigned Hole (#)</th>
                    <th className="px-3 py-2 font-semibold">Remaining Hole Size (KB)</th>
                    {contigChecked && <th className="px-3 py-2 font-semibold">Status</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {contigSol.steps.map((st, idx) => {
                    const expectedHole = st.holeIdx === null ? 'wait' : String(st.holeIdx);
                    const pickOk = holePicks[idx] === expectedHole;
                    const remOk =
                      st.holeAfter === null ||
                      (leftoverInputs[idx] ?? '').trim() === String(st.holeAfter);

                    return (
                      <tr key={idx} className="bg-white dark:bg-slate-900">
                        <td className="px-3 py-2 font-mono font-bold text-slate-900 dark:text-slate-100">
                          P{idx + 1}: {st.requestSize} KB
                        </td>
                        <td className="px-3 py-2">
                          <select
                            aria-label={`Select hole for P${idx + 1}`}
                            value={holePicks[idx] ?? ''}
                            onChange={(e) => {
                              setHolePicks((prev) => ({ ...prev, [idx]: e.target.value }));
                              setContigChecked(false);
                            }}
                            className={`rounded border px-2 py-1 font-mono text-xs focus:outline-none ${
                              contigChecked
                                ? pickOk
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200'
                                  : 'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/40 dark:text-red-200'
                                : 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                            }`}
                          >
                            <option value="">Select hole...</option>
                            {effContig.holes.map((h, hIdx) => (
                              <option key={hIdx} value={String(hIdx)}>
                                Hole #{hIdx + 1} (init {h} KB)
                              </option>
                            ))}
                            <option value="wait">Must Wait (Stranded)</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          {holePicks[idx] === 'wait' ? (
                            <span className="font-mono text-slate-500">— (no placement)</span>
                          ) : (
                            <input
                              type="number"
                              aria-label={`Remaining size for P${idx + 1}`}
                              placeholder="KB left"
                              value={leftoverInputs[idx] ?? ''}
                              onChange={(e) => {
                                setLeftoverInputs((prev) => ({
                                  ...prev,
                                  [idx]: e.target.value,
                                }));
                                setContigChecked(false);
                              }}
                              className={`w-24 rounded border px-2 py-1 font-mono text-xs tabular-nums focus:outline-none ${
                                contigChecked
                                  ? remOk
                                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200'
                                    : 'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/40 dark:text-red-200'
                                  : 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                              }`}
                            />
                          )}
                        </td>
                        {contigChecked && (
                          <td className="px-3 py-2">
                            {pickOk && remOk ? (
                              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Correct
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 font-semibold text-red-700 dark:text-red-400">
                                <XCircle className="h-3.5 w-3.5" />
                                Check rule
                              </span>
                            )}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={handleCheckContig}
                className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Check Placement</span>
              </button>
              <button
                type="button"
                onClick={() => setContigRevealed((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {contigRevealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span>{contigRevealed ? 'Hide Trace' : 'Show Worked Trace'}</span>
              </button>
              <button
                type="button"
                onClick={resetContigAnswers}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {contigRevealed && (
              <div className="mt-4 space-y-2 rounded-lg border border-slate-200 bg-slate-50/80 p-4 text-xs dark:border-slate-700 dark:bg-slate-800/50">
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  Exact <span className="capitalize">{strategy} Fit</span> Trace (
                  {contigSol.placedCount}/{effContig.requests.length} placed · Final holes: [
                  {contigSol.finalHoles.join(', ')}] KB)
                </div>
                <div className="space-y-1 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                  {contigSol.steps.map((st, i) => (
                    <div key={i}>
                      P{i + 1} ({st.requestSize} KB) →{' '}
                      {st.holeIdx !== null
                        ? `Hole #${st.holeIdx + 1} (${st.holeBefore} − ${st.requestSize} = ${st.holeAfter} KB left)`
                        : 'STRANDED (external fragmentation — no single contiguous hole ≥ request)'}
                    </div>
                  ))}
                </div>
                {contigSol.strandedCount > 0 && (
                  <div className="flex items-center gap-1.5 font-medium text-amber-800 dark:text-amber-300">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      Total free memory remaining: {contigSol.totalFreeRemaining} KB, yet split
                      across separate holes!
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sub-tab 2: Paging (p, d) -> Physical Address Translator */}
      {subTab === 'paging' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {pagingPresets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPagingId(p.id);
                    resetPagingAnswers();
                  }}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    p.id === activePaging.id
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {p.title.split('(')[0].trim()}
                  {solvedSet.has(p.id) ? ' ✓' : ''}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleRandomPaging}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Random Address Problem</span>
            </button>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {activePaging.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {activePaging.sourceNote} · Page Size P = {activePaging.pageSizeBytes} bytes
                </p>
              </div>
              <div className="rounded border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs tabular-nums text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                Page Table [p → f]:{' '}
                {Object.entries(activePaging.pageTable)
                  .map(([pg, fr]) => `${pg}→${fr}`)
                  .join(' · ')}
              </div>
            </div>

            <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                    <th className="px-3 py-2 font-semibold">Logical Address</th>
                    <th className="px-3 py-2 font-semibold">Page # (p = ⌊addr / P⌋)</th>
                    <th className="px-3 py-2 font-semibold">Offset (d = addr mod P)</th>
                    <th className="px-3 py-2 font-semibold">Physical Addr (f × P + d)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {pagingSol.map((row, idx) => {
                    const inp = pagingInputs[idx] || { p: '', d: '', phys: '' };
                    const pOk = inp.p.trim() === String(row.pageNumber);
                    const dOk = inp.d.trim() === String(row.offset);
                    const physOk =
                      row.physicalAddr === null ||
                      inp.phys.trim() === String(row.physicalAddr);

                    return (
                      <tr key={idx} className="bg-white dark:bg-slate-900">
                        <td className="px-3 py-2 font-mono font-bold text-slate-900 dark:text-slate-100">
                          {row.logicalAddr}
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="number"
                            aria-label={`Page number for ${row.logicalAddr}`}
                            value={inp.p}
                            onChange={(e) => {
                              setPagingInputs((prev) => ({
                                ...prev,
                                [idx]: { ...inp, p: e.target.value },
                              }));
                              setPagingChecked(false);
                            }}
                            className={`w-20 rounded border px-2 py-1 font-mono text-xs tabular-nums focus:outline-none ${
                              pagingChecked
                                ? pOk
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                                  : 'border-red-400 bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200'
                                : 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                            }`}
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="number"
                            aria-label={`Offset for ${row.logicalAddr}`}
                            value={inp.d}
                            onChange={(e) => {
                              setPagingInputs((prev) => ({
                                ...prev,
                                [idx]: { ...inp, d: e.target.value },
                              }));
                              setPagingChecked(false);
                            }}
                            className={`w-24 rounded border px-2 py-1 font-mono text-xs tabular-nums focus:outline-none ${
                              pagingChecked
                                ? dOk
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                                  : 'border-red-400 bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200'
                                : 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                            }`}
                          />
                        </td>
                        <td className="px-3 py-2">
                          {row.physicalAddr === null ? (
                            <span className="font-mono text-slate-500">Page not mapped</span>
                          ) : (
                            <input
                              type="number"
                              aria-label={`Physical address for ${row.logicalAddr}`}
                              value={inp.phys}
                              onChange={(e) => {
                                setPagingInputs((prev) => ({
                                  ...prev,
                                  [idx]: { ...inp, phys: e.target.value },
                                }));
                                setPagingChecked(false);
                              }}
                              className={`w-28 rounded border px-2 py-1 font-mono text-xs tabular-nums focus:outline-none ${
                                pagingChecked
                                  ? physOk
                                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                                    : 'border-red-400 bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200'
                                  : 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                              }`}
                            />
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={handleCheckPaging}
                className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Check Translations</span>
              </button>
              <button
                type="button"
                onClick={() => setPagingRevealed((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {pagingRevealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span>{pagingRevealed ? 'Hide Solutions' : 'Show Worked Division'}</span>
              </button>
              <button
                type="button"
                onClick={resetPagingAnswers}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {pagingRevealed && (
              <div className="mt-4 space-y-1.5 rounded-lg border border-slate-200 bg-slate-50/80 p-4 font-mono text-xs tabular-nums text-slate-700 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
                {pagingSol.map((r, i) => (
                  <div key={i}>
                    Addr {r.logicalAddr}: p = ⌊{r.logicalAddr}/{activePaging.pageSizeBytes}⌋ ={' '}
                    <strong>{r.pageNumber}</strong>, d = {r.logicalAddr} mod{' '}
                    {activePaging.pageSizeBytes} = <strong>{r.offset}</strong> → Frame f ={' '}
                    {r.frameNumber ?? '?'} → Physical ={' '}
                    <strong>{r.physicalAddr ?? 'N/A'}</strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sub-tab 3: Ch. 9 Formula Drills */}
      {subTab === 'drills' && (
        <div className="grid gap-4 md:grid-cols-2">
          {CH9_CALC_DRILLS.map((drill) => {
            const raw = drillValues[drill.id] ?? '';
            const num = Number(raw.trim());
            const isChecked = !!drillChecked[drill.id];
            const isOk =
              isChecked && raw.trim() !== '' && !Number.isNaN(num) && Math.abs(num - drill.expected) <= drill.tolerance;
            const isShown = !!drillShown[drill.id];

            return (
              <article
                key={drill.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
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
                      placeholder={`Enter value (${drill.unitLabel})`}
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
                        if (!Number.isNaN(v) && Math.abs(v - drill.expected) <= drill.tolerance) {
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
                          <span>Incorrect — check the formula or reveal steps</span>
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
      )}
    </div>
  );
};
