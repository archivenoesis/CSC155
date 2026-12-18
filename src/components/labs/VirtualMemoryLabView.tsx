import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import { CH10_CALC_DRILLS, PAGE_REPLACE_PRESETS } from '../../data/unit45Problems';
import {
  generateRandomPageTrace,
  PageReplaceAlgo,
  solvePageReplacement,
} from '../../lib/unit45Solvers';
import { CustomSelect, CustomSelectOption } from '../CustomSelect';

interface VirtualMemoryLabViewProps {
  solvedProblemIds: string[];
  onMarkProblemSolved: (problemId: string) => void;
}

export const VirtualMemoryLabView: React.FC<VirtualMemoryLabViewProps> = ({
  solvedProblemIds,
  onMarkProblemSolved,
}) => {
  const [subTab, setSubTab] = useState<'replace' | 'drills'>('replace');
  const [presets, setPresets] = useState(PAGE_REPLACE_PRESETS);
  const [presetId, setPresetId] = useState(PAGE_REPLACE_PRESETS[0].id);
  const [algo, setAlgo] = useState<PageReplaceAlgo>('FIFO');
  const [customMode, setCustomMode] = useState(false);
  const [customRefsText, setCustomRefsText] = useState(
    PAGE_REPLACE_PRESETS[0].refs.join(', ')
  );
  const [customFrames, setCustomFrames] = useState(3);

  // Student interaction state: step PF/Hit toggles + optional frame grid inputs + total faults
  const [markPicks, setMarkPicks] = useState<Record<number, 'PF' | 'Hit'>>({});
  const [faultCountInput, setFaultCountInput] = useState('');
  const [checked, setChecked] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // Formula drills state
  const [drillValues, setDrillValues] = useState<Record<string, string>>({});
  const [drillChecked, setDrillChecked] = useState<Record<string, boolean>>({});
  const [drillShown, setDrillShown] = useState<Record<string, boolean>>({});

  const solvedSet = useMemo(() => new Set(solvedProblemIds), [solvedProblemIds]);

  const activePreset = useMemo(
    () => presets.find((p) => p.id === presetId) ?? presets[0],
    [presets, presetId]
  );

  const effTrace = useMemo(() => {
    if (!customMode) return activePreset;
    const refs = customRefsText
      .split(/[\s,]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && n >= 0);
    return {
      id: `${activePreset.id}-custom`,
      title: 'Custom Page Reference Trace',
      sourceNote: `${refs.length || 6} references · ${customFrames} physical frames`,
      refs: refs.length > 0 ? refs.slice(0, 24) : [1, 2, 3, 4, 1, 2],
      frames: Math.min(6, Math.max(2, customFrames)),
    };
  }, [customMode, activePreset, customRefsText, customFrames]);

  const solution = useMemo(
    () => solvePageReplacement(effTrace.refs, effTrace.frames, algo),
    [effTrace, algo]
  );

  const resetInputs = () => {
    setMarkPicks({});
    setFaultCountInput('');
    setChecked(false);
    setRevealed(false);
  };

  const handleRandom = () => {
    const rnd = generateRandomPageTrace(14, 6, 3);
    const stamp = Date.now().toString().slice(-4);
    const nextItem = {
      id: `vm-gen-${stamp}`,
      title: `Random Reference Trace #${stamp} (${rnd.frames} Frames)`,
      sourceNote: `14 page references (0–6) across ${rnd.frames} physical frames`,
      refs: rnd.refs,
      frames: rnd.frames,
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
        sublabel: p.sourceNote,
        meta: `${p.refs.length} refs · ${p.frames}F`,
        badge: solvedSet.has(`${p.id}-${algo}`) ? 'Solved' : undefined,
      })),
    [presets, solvedSet, algo]
  );

  const pfCorrectCount = useMemo(() => {
    let ok = 0;
    solution.steps.forEach((st, idx) => {
      const expected = st.fault ? 'PF' : 'Hit';
      if (markPicks[idx] === expected) ok++;
    });
    return ok;
  }, [solution.steps, markPicks]);

  const totalFaultsOk = faultCountInput.trim() === String(solution.faults);

  const handleCheck = () => {
    setChecked(true);
    const marksAllPicked = Object.keys(markPicks).length === solution.steps.length;
    const allMarksOk = pfCorrectCount === solution.steps.length;
    if (totalFaultsOk && (!marksAllPicked || allMarksOk) && !customMode) {
      onMarkProblemSolved(`${effTrace.id}-${algo}`);
    }
  };

  return (
    <div className="min-w-0 space-y-5">
      <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-crimson-700 dark:text-crimson-400">
          Unit 5 Part B · OSC Chapter 10 · Virtual Memory &amp; Page Replacement
        </p>
        <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-50">
          Page Replacement Tracer (FIFO / OPT / LRU) &amp; Demand-Paging Drills
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          Predict page faults vs. hits step by step, compare Belady&rsquo;s anomaly across 3 vs. 4
          frames, and verify Demand-Paging EAT &amp; frame allocation formulas.
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {[
            { id: 'replace', label: 'Page Replacement Solver (FIFO / OPT / LRU)' },
            { id: 'drills', label: `Ch. 10 Formula Drills (${CH10_CALC_DRILLS.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as 'replace' | 'drills')}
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

      {subTab === 'replace' ? (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1 sm:max-w-lg">
              <CustomSelect
                ariaLabel="Select page reference trace"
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
              <div className="grid grid-cols-3 rounded-md border border-slate-300 bg-slate-100 p-0.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
                {(['FIFO', 'OPT', 'LRU'] as PageReplaceAlgo[]).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => {
                      setAlgo(a);
                      resetInputs();
                    }}
                    className={`rounded px-3 py-1 transition-colors ${
                      algo === a
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleRandom}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Random</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCustomRefsText(activePreset.refs.join(', '));
                  setCustomFrames(activePreset.frames);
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
              <label className="space-y-1 sm:col-span-3">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Reference String (max 24 integers)
                </span>
                <input
                  type="text"
                  value={customRefsText}
                  onChange={(e) => {
                    setCustomRefsText(e.target.value);
                    resetInputs();
                  }}
                  className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Frames (2–6)
                </span>
                <input
                  type="number"
                  min={2}
                  max={6}
                  value={customFrames}
                  onChange={(e) => {
                    setCustomFrames(Number(e.target.value) || 3);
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
                  {effTrace.title} · Algorithm: {algo}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {effTrace.sourceNote} · {effTrace.frames} physical frames
                </p>
              </div>
              <div className="font-mono text-xs text-slate-600 tabular-nums dark:text-slate-300">
                {effTrace.refs.length} page references
              </div>
            </div>

            {/* Interactive PF / Hit Step Selector Strip */}
            <div className="mt-4">
              <div className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                Step 1 · Click each reference to mark whether it causes a Page Fault (PF) or Hit
                (optional if checking total faults only):
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200 p-2 dark:border-slate-800">
                <table className="w-full border-collapse text-center font-mono text-xs tabular-nums">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <th className="px-2 py-1.5 text-left font-sans text-[11px] font-semibold text-slate-500">
                        Page
                      </th>
                      {effTrace.refs.map((pg, idx) => (
                        <th key={idx} className="px-1.5 py-1.5 font-bold text-slate-900 dark:text-slate-100">
                          {pg}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-2 py-2 text-left font-sans text-[11px] font-semibold text-slate-500">
                        Pick
                      </td>
                      {solution.steps.map((st, idx) => {
                        const pick = markPicks[idx];
                        const expected = st.fault ? 'PF' : 'Hit';
                        const isRight = pick === expected;
                        return (
                          <td key={idx} className="px-1 py-2">
                            <button
                              type="button"
                              onClick={() => {
                                setMarkPicks((prev) => ({
                                  ...prev,
                                  [idx]: prev[idx] === 'PF' ? 'Hit' : 'PF',
                                }));
                                setChecked(false);
                              }}
                              className={`w-9 rounded border py-1 text-[11px] font-bold transition-colors ${
                                checked && pick
                                  ? isRight
                                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                                    : 'border-red-400 bg-red-50 text-red-800 dark:bg-red-950/50 dark:text-red-300'
                                  : pick === 'PF'
                                    ? 'border-crimson-600 bg-crimson-50 text-crimson-800 dark:bg-crimson-950/40 dark:text-crimson-300'
                                    : pick === 'Hit'
                                      ? 'border-sky-600 bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300'
                                      : 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-500'
                              }`}
                            >
                              {pick || '—'}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Total Faults Input */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <span>Step 2 · Total Page Faults ({algo}):</span>
                <input
                  type="number"
                  min={0}
                  max={effTrace.refs.length}
                  placeholder="e.g. 15"
                  value={faultCountInput}
                  onChange={(e) => {
                    setFaultCountInput(e.target.value);
                    setChecked(false);
                  }}
                  className={`w-24 rounded-md border px-2.5 py-1.5 font-mono text-sm tabular-nums focus:outline-none ${
                    checked
                      ? totalFaultsOk
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                        : 'border-red-400 bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200'
                      : 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                  }`}
                />
              </label>
            </div>

            {/* Actions */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={handleCheck}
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
                <span>{revealed ? 'Hide Frame Grid' : 'Show Full Frame Trace'}</span>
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
                  totalFaultsOk
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                }`}
              >
                <span className="inline-flex items-center gap-1">
                  {totalFaultsOk ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-600" />
                  )}
                  Total Faults ({algo}):{' '}
                  {totalFaultsOk ? `Correct (${solution.faults})` : 'Check trace'}
                </span>
                {Object.keys(markPicks).length > 0 && (
                  <span className="tabular-nums">
                    Step Picks Correct: {pfCorrectCount}/{solution.steps.length}
                  </span>
                )}
              </div>
            )}

            {revealed && (
              <div className="mt-4 space-y-3 rounded-lg border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/40">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    Exact {algo} Frame Table ({solution.faults} Page Faults · {solution.hits} Hits ·{' '}
                    {solution.hitRatioPct.toFixed(1)}% Hit Ratio)
                  </span>
                </div>
                <div className="overflow-x-auto rounded border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
                  <table className="w-full text-center font-mono text-xs tabular-nums">
                    <thead>
                      <tr>
                        <th className="pr-2 text-left font-sans text-[11px] text-slate-500">
                          Ref
                        </th>
                        {solution.steps.map((st) => (
                          <th key={st.stepIdx} className="px-1.5 py-1 font-bold">
                            {st.page}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {Array.from({ length: effTrace.frames }).map((_, fIdx) => (
                        <tr key={fIdx}>
                          <td className="pr-2 text-left font-sans text-[11px] text-slate-500">
                            F{fIdx}
                          </td>
                          {solution.steps.map((st) => (
                            <td
                              key={st.stepIdx}
                              className={`border border-slate-200 px-1.5 py-1 dark:border-slate-700 ${
                                st.fault
                                  ? 'bg-amber-50/70 text-slate-900 dark:bg-amber-950/30 dark:text-slate-100'
                                  : 'bg-slate-50/40 text-slate-400 dark:bg-slate-800/30 dark:text-slate-500'
                              }`}
                            >
                              {st.frames[fIdx] ?? '·'}
                            </td>
                          ))}
                        </tr>
                      ))}
                      <tr>
                        <td className="pr-2 pt-1 text-left font-sans text-[11px] text-slate-500">
                          Res
                        </td>
                        {solution.steps.map((st) => (
                          <td
                            key={st.stepIdx}
                            title={st.reason}
                            className={`pt-1 text-[10px] font-bold ${
                              st.fault
                                ? 'text-crimson-700 dark:text-crimson-400'
                                : 'text-emerald-600 dark:text-emerald-400'
                            }`}
                          >
                            {st.fault ? 'PF' : 'Hit'}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {CH10_CALC_DRILLS.map((drill) => {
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
      )}
    </div>
  );
};
