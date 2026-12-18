import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import { BANKER_PRESET_PROBLEMS, RAG_DRILL_PROBLEMS } from '../../data/unit45Problems';
import {
  BankerProblem,
  BankerRequestVerdict,
  generateRandomBankerProblem,
  solveBankerProblem,
} from '../../lib/unit45Solvers';
import { CustomSelect, CustomSelectOption } from '../CustomSelect';

interface DeadlockLabViewProps {
  solvedProblemIds: string[];
  onMarkProblemSolved: (problemId: string) => void;
}

type DeadlockTab = 'banker' | 'detect' | 'rag';

function validateStudentSafeSequence(
  seq: number[],
  needOrReq: number[][],
  alloc: number[][],
  startAvail: number[],
  isDetectMode: boolean
): { valid: boolean; reason: string; finalWork: number[] } {
  const n = alloc.length;
  const finish = alloc.map((row) =>
    isDetectMode ? row.every((v) => v === 0) : false
  );
  let work = [...startAvail];

  const expectedRemaining = finish.filter((f) => !f).length;
  if (seq.length !== expectedRemaining && !isDetectMode) {
    return {
      valid: false,
      reason: `Expected ${n} threads in safe sequence, got ${seq.length}.`,
      finalWork: work,
    };
  }

  const seen = new Set<number>();
  for (const tIdx of seq) {
    if (seen.has(tIdx)) {
      return { valid: false, reason: `Duplicate T${tIdx} in sequence.`, finalWork: work };
    }
    if (finish[tIdx]) {
      return {
        valid: false,
        reason: `T${tIdx} already has Allocation = 0 (starts finished).`,
        finalWork: work,
      };
    }
    seen.add(tIdx);
    const fits = needOrReq[tIdx].every((val, j) => val <= work[j]);
    if (!fits) {
      return {
        valid: false,
        reason: `At T${tIdx}, (${needOrReq[tIdx].join(', ')}) > Work (${work.join(', ')}).`,
        finalWork: work,
      };
    }
    work = work.map((w, j) => w + alloc[tIdx][j]);
    finish[tIdx] = true;
  }

  if (finish.every(Boolean)) {
    return { valid: true, reason: 'Valid safe execution sequence.', finalWork: work };
  }
  return {
    valid: false,
    reason: 'Sequence did not finish all threads.',
    finalWork: work,
  };
}

export const DeadlockLabView: React.FC<DeadlockLabViewProps> = ({
  solvedProblemIds,
  onMarkProblemSolved,
}) => {
  const [subTab, setSubTab] = useState<DeadlockTab>('banker');
  const [generatedList, setGeneratedList] = useState<BankerProblem[]>([]);

  const bankerPool = useMemo(() => {
    const all = [...BANKER_PRESET_PROBLEMS, ...generatedList];
    return subTab === 'detect'
      ? all.filter((p) => p.mode === 'detect')
      : all.filter((p) => p.mode !== 'detect');
  }, [subTab, generatedList]);

  const [selectedId, setSelectedId] = useState<string>(BANKER_PRESET_PROBLEMS[0].id);

  const activeProb = useMemo(() => {
    return bankerPool.find((p) => p.id === selectedId) || bankerPool[0];
  }, [bankerPool, selectedId]);

  // Custom editor state
  const [customMode, setCustomMode] = useState(false);
  const [customAvailText, setCustomAvailText] = useState('3, 3, 2');
  const [customAllocRows, setCustomAllocRows] = useState<string[]>([
    '0, 1, 0',
    '2, 0, 0',
    '3, 0, 2',
    '2, 1, 1',
    '0, 0, 2',
  ]);
  const [customMaxRows, setCustomMaxRows] = useState<string[]>([
    '7, 5, 3',
    '3, 2, 2',
    '9, 0, 2',
    '2, 2, 2',
    '4, 3, 3',
  ]);

  const parseVec = (txt: string, len: number): number[] => {
    const nums = txt
      .split(/[\s,]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && n >= 0);
    return Array.from({ length: len }, (_, i) => nums[i] ?? 0);
  };

  const effectiveProb: BankerProblem = useMemo(() => {
    if (!customMode) return activeProb;
    const m = activeProb.resources.length;
    return {
      ...activeProb,
      id: `${activeProb.id}-custom`,
      title: `Custom ${activeProb.mode === 'detect' ? 'Detection' : 'Banker'} Problem`,
      request: undefined,
      mode: activeProb.mode === 'detect' ? 'detect' : 'safety',
      avail: parseVec(customAvailText, m),
      alloc: activeProb.alloc.map((_, i) => parseVec(customAllocRows[i] || '', m)),
      maxOrReq: activeProb.maxOrReq.map((_, i) => parseVec(customMaxRows[i] || '', m)),
    };
  }, [customMode, activeProb, customAvailText, customAllocRows, customMaxRows]);

  const solution = useMemo(() => solveBankerProblem(effectiveProb), [effectiveProb]);

  // Student answer state
  const [needInputs, setNeedInputs] = useState<Record<string, string>>({});
  const [verdictPick, setVerdictPick] = useState<string>('');
  const [seqDraft, setSeqDraft] = useState<number[]>([]);
  const [deadlockedDraft, setDeadlockedDraft] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // RAG drill state
  const [ragIdx, setRagIdx] = useState(0);
  const [ragSinglePick, setRagSinglePick] = useState<'single' | 'multi' | ''>('');
  const [ragCyclePick, setRagCyclePick] = useState<'yes' | 'no' | ''>('');
  const [ragVerdictPick, setRagVerdictPick] = useState<'deadlocked' | 'safe' | ''>('');
  const [ragChecked, setRagChecked] = useState(false);

  const solvedSet = useMemo(() => new Set(solvedProblemIds), [solvedProblemIds]);

  const resetInputs = () => {
    setNeedInputs({});
    setVerdictPick('');
    setSeqDraft([]);
    setDeadlockedDraft([]);
    setChecked(false);
    setRevealed(false);
  };

  const selectProblem = (prob: BankerProblem) => {
    setSelectedId(prob.id);
    setCustomMode(false);
    setCustomAvailText(prob.avail.join(', '));
    setCustomAllocRows(prob.alloc.map((r) => r.join(', ')));
    setCustomMaxRows(prob.maxOrReq.map((r) => r.join(', ')));
    resetInputs();
  };

  const handleSwitchTab = (next: DeadlockTab) => {
    setSubTab(next);
    setCustomMode(false);
    resetInputs();
    if (next === 'banker') {
      const first = BANKER_PRESET_PROBLEMS.find((p) => p.mode !== 'detect')!;
      setSelectedId(first.id);
    } else if (next === 'detect') {
      const first = BANKER_PRESET_PROBLEMS.find((p) => p.mode === 'detect')!;
      setSelectedId(first.id);
    }
  };

  const handleGenerate = () => {
    const mode = subTab === 'detect' ? 'detect' : Math.random() > 0.45 ? 'request' : 'safety';
    const prob = generateRandomBankerProblem(mode);
    setGeneratedList((prev) => [...prev, prob]);
    selectProblem(prob);
  };

  const selectOptions: CustomSelectOption[] = useMemo(() => {
    return bankerPool.map((p, idx) => ({
      value: p.id,
      label: `${idx + 1}. ${p.title}`,
      sublabel: p.sourceNote,
      meta: `${p.alloc.length} threads`,
      badge: solvedSet.has(p.id) ? 'Solved' : undefined,
      group: p.id.includes('-gen-') ? 'Generated Practice' : 'Textbook & Slide Presets',
    }));
  }, [bankerPool, solvedSet]);

  const fillComputedNeed = () => {
    const next: Record<string, string> = {};
    solution.needMatrix.forEach((row, i) => {
      row.forEach((val, j) => {
        next[`${i}-${j}`] = String(val);
      });
    });
    setNeedInputs(next);
  };

  // Grading calculations
  const needChecks = useMemo(() => {
    if (effectiveProb.mode === 'detect') return { total: 0, right: 0 };
    let total = 0;
    let right = 0;
    solution.needMatrix.forEach((row, i) => {
      row.forEach((expected, j) => {
        total++;
        const raw = (needInputs[`${i}-${j}`] ?? '').trim();
        if (raw !== '' && Number(raw) === expected) right++;
      });
    });
    return { total, right };
  }, [effectiveProb.mode, solution.needMatrix, needInputs]);

  const seqValidation = useMemo(() => {
    if (!solution.isSafeOrDeadlockFree) return { valid: true, reason: '', finalWork: [] };
    return validateStudentSafeSequence(
      seqDraft,
      solution.trialNeedOrReq,
      solution.trialAlloc,
      solution.trialAvail,
      effectiveProb.mode === 'detect'
    );
  }, [seqDraft, solution, effectiveProb.mode]);

  const expectedVerdict: string = useMemo(() => {
    if (effectiveProb.mode === 'request') {
      return solution.requestVerdict || 'grant_safe';
    }
    if (effectiveProb.mode === 'detect') {
      return solution.isSafeOrDeadlockFree ? 'free' : 'deadlocked';
    }
    return solution.isSafeOrDeadlockFree ? 'safe' : 'unsafe';
  }, [effectiveProb.mode, solution]);

  const verdictCorrect = verdictPick === expectedVerdict;

  const deadlockSetCorrect = useMemo(() => {
    if (effectiveProb.mode !== 'detect' || solution.isSafeOrDeadlockFree) return true;
    const expected = [...solution.deadlockedThreads].sort((a, b) => a - b);
    const actual = [...deadlockedDraft].sort((a, b) => a - b);
    return (
      expected.length === actual.length && expected.every((v, idx) => v === actual[idx])
    );
  }, [effectiveProb.mode, solution.isSafeOrDeadlockFree, solution.deadlockedThreads, deadlockedDraft]);

  const handleCheckBanker = () => {
    setChecked(true);
    const needOk = effectiveProb.mode === 'detect' || needChecks.right === needChecks.total;
    const seqOk = !solution.isSafeOrDeadlockFree || seqValidation.valid;
    const allOk = needOk && verdictCorrect && seqOk && deadlockSetCorrect;
    if (allOk && !customMode) {
      onMarkProblemSolved(effectiveProb.id);
    }
  };

  const activeRag = RAG_DRILL_PROBLEMS[ragIdx];
  const ragAllCorrect =
    ragSinglePick === (activeRag.singleInstance ? 'single' : 'multi') &&
    ragCyclePick === (activeRag.hasCycle ? 'yes' : 'no') &&
    ragVerdictPick === activeRag.verdict;

  const handleCheckRag = () => {
    setRagChecked(true);
    if (ragAllCorrect) {
      onMarkProblemSolved(activeRag.id);
    }
  };

  const switchRag = (nextIdx: number) => {
    setRagIdx(nextIdx);
    setRagSinglePick('');
    setRagCyclePick('');
    setRagVerdictPick('');
    setRagChecked(false);
  };

  const verdictOptions: { id: string; label: string }[] =
    effectiveProb.mode === 'request'
      ? [
          { id: 'grant_safe', label: 'Grant Request (Resulting State is Safe)' },
          { id: 'wait_unsafe', label: 'Deny / Wait (Resulting State is Unsafe)' },
          { id: 'wait_insufficient', label: 'Wait (Request > Available)' },
          { id: 'error_exceeds_need', label: 'Error (Request > Need Claim)' },
        ]
      : effectiveProb.mode === 'detect'
        ? [
            { id: 'free', label: 'No Deadlock Detected (All Finish)' },
            { id: 'deadlocked', label: 'Deadlock Detected' },
          ]
        : [
            { id: 'safe', label: 'Safe State (Safe Sequence Exists)' },
            { id: 'unsafe', label: 'Unsafe State (No Safe Sequence)' },
          ];

  return (
    <div className="min-w-0 space-y-5">
      {/* Module Header & Sub-Tabs */}
      <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-crimson-700 dark:text-crimson-400">
          Unit 4 · OSC Chapter 8 · Interactive Deadlock &amp; Resource Solver
        </p>
        <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-50">
          Banker&rsquo;s Algorithm, Deadlock Detection &amp; RAG Diagnosis
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          Compute Need matrices, test Resource-Request safety, detect deadlocked thread sets, and
          diagnose Resource-Allocation Graph cycles.
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {[
            { id: 'banker', label: "Banker's Safety & Request" },
            { id: 'detect', label: 'Multi-Instance Detection (§8.7.2)' },
            { id: 'rag', label: `RAG Cycle Drills (${RAG_DRILL_PROBLEMS.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleSwitchTab(t.id as DeadlockTab)}
              className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                subTab === t.id
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subTab !== 'rag' ? (
        <div className="space-y-4">
          {/* Preset Picker & Generators */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <div className="min-w-0 flex-1 sm:max-w-lg">
                <CustomSelect
                  ariaLabel="Choose Deadlock Problem"
                  value={activeProb.id}
                  options={selectOptions}
                  onChange={(id) => {
                    const found = bankerPool.find((p) => p.id === id);
                    if (found) selectProblem(found);
                  }}
                />
              </div>
              {bankerPool.length > 1 && (
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    aria-label="Previous problem"
                    onClick={() => {
                      const idx = bankerPool.findIndex((p) => p.id === activeProb.id);
                      selectProblem(
                        bankerPool[(idx - 1 + bankerPool.length) % bankerPool.length]
                      );
                    }}
                    className="rounded-lg border border-slate-300 bg-white p-2.5 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next problem"
                    onClick={() => {
                      const idx = bankerPool.findIndex((p) => p.id === activeProb.id);
                      selectProblem(bankerPool[(idx + 1) % bankerPool.length]);
                    }}
                    className="rounded-lg border border-slate-300 bg-white p-2.5 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleGenerate}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Random Problem</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCustomAvailText(activeProb.avail.join(', '));
                  setCustomAllocRows(activeProb.alloc.map((r) => r.join(', ')));
                  setCustomMaxRows(activeProb.maxOrReq.map((r) => r.join(', ')));
                  setCustomMode((v) => !v);
                  resetInputs();
                }}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  customMode
                    ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-400 dark:bg-sky-950/50 dark:text-sky-200'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{customMode ? 'Editing Custom' : 'Custom Matrix'}</span>
              </button>
            </div>
          </div>

          {/* Custom Matrix Editor */}
          {customMode && (
            <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-4 text-xs dark:border-sky-900/60 dark:bg-sky-950/20">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  Edit Available &amp; Matrix Vectors ({activeProb.resources.join(', ')})
                </span>
                <label className="flex items-center gap-2 font-mono">
                  <span className="font-sans font-semibold text-slate-600 dark:text-slate-300">
                    Available:
                  </span>
                  <input
                    type="text"
                    value={customAvailText}
                    onChange={(e) => {
                      setCustomAvailText(e.target.value);
                      resetInputs();
                    }}
                    className="w-28 rounded border border-slate-300 bg-white px-2 py-1 font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </label>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {activeProb.alloc.map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded border border-slate-200 bg-white px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
                      T{i}
                    </span>
                    <input
                      type="text"
                      aria-label={`T${i} Allocation`}
                      value={customAllocRows[i] ?? ''}
                      onChange={(e) => {
                        const copy = [...customAllocRows];
                        copy[i] = e.target.value;
                        setCustomAllocRows(copy);
                        resetInputs();
                      }}
                      placeholder="Alloc"
                      className="w-20 rounded border border-slate-300 px-1.5 py-0.5 font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    <input
                      type="text"
                      aria-label={`T${i} Max or Request`}
                      value={customMaxRows[i] ?? ''}
                      onChange={(e) => {
                        const copy = [...customMaxRows];
                        copy[i] = e.target.value;
                        setCustomMaxRows(copy);
                        resetInputs();
                      }}
                      placeholder={activeProb.mode === 'detect' ? 'Req' : 'Max'}
                      className="w-20 rounded border border-slate-300 px-1.5 py-0.5 font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Main Interactive Problem Card */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {effectiveProb.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {effectiveProb.sourceNote}
                </p>
              </div>
              <div className="rounded border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold tabular-nums text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                Available ({effectiveProb.resources.join(', ')}) = (
                {effectiveProb.avail.join(', ')})
              </div>
            </div>

            {effectiveProb.focusTip && (
              <div className="mt-3 rounded-md border border-sky-200 bg-sky-50/70 px-3.5 py-2 text-xs text-sky-950 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200">
                <strong className="font-semibold">Method Hint: </strong>
                {effectiveProb.focusTip}
              </div>
            )}

            {effectiveProb.mode === 'request' && effectiveProb.request && (
              <div className="mt-3 rounded-md border border-amber-300 bg-amber-50/75 px-3.5 py-2.5 text-xs font-medium text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-200">
                <strong>Incoming Request:</strong> Thread{' '}
                <span className="font-mono font-bold">
                  T{effectiveProb.request.threadIdx}
                </span>{' '}
                requests{' '}
                <code className="font-mono font-bold tabular-nums">
                  ({effectiveProb.request.vector.join(', ')})
                </code>
                . First compute the baseline Need matrix, then apply the 4-step Resource-Request
                check.
              </div>
            )}

            {/* Given Matrix + Interactive Need Inputs */}
            <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                    <th className="px-3 py-2 font-semibold">Thread</th>
                    <th className="px-3 py-2 font-semibold">
                      Allocation ({effectiveProb.resources.join(' ')})
                    </th>
                    <th className="px-3 py-2 font-semibold">
                      {effectiveProb.mode === 'detect'
                        ? `Request (${effectiveProb.resources.join(' ')})`
                        : `Max (${effectiveProb.resources.join(' ')})`}
                    </th>
                    {effectiveProb.mode !== 'detect' && (
                      <th className="px-3 py-2 font-semibold">
                        <div className="flex items-center justify-between gap-2">
                          <span>Your Need = Max − Alloc</span>
                          <button
                            type="button"
                            onClick={fillComputedNeed}
                            className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                          >
                            Auto-fill Need
                          </button>
                        </div>
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {effectiveProb.alloc.map((allocRow, i) => (
                    <tr key={i} className="bg-white dark:bg-slate-900">
                      <td className="px-3 py-2 font-mono font-bold text-slate-900 dark:text-slate-100">
                        T<sub>{i}</sub>
                      </td>
                      <td className="px-3 py-2 font-mono text-slate-700 dark:text-slate-300">
                        ({allocRow.join(', ')})
                      </td>
                      <td className="px-3 py-2 font-mono text-slate-700 dark:text-slate-300">
                        ({effectiveProb.maxOrReq[i].join(', ')})
                      </td>
                      {effectiveProb.mode !== 'detect' && (
                        <td className="px-3 py-2">
                          <div className="flex items-center gap-1.5">
                            {effectiveProb.resources.map((resName, j) => {
                              const key = `${i}-${j}`;
                              const val = needInputs[key] ?? '';
                              const expected = solution.needMatrix[i][j];
                              const isOk = val.trim() !== '' && Number(val) === expected;
                              return (
                                <input
                                  key={resName}
                                  type="number"
                                  aria-label={`T${i} Need ${resName}`}
                                  placeholder={resName}
                                  value={val}
                                  onChange={(e) => {
                                    setNeedInputs((prev) => ({ ...prev, [key]: e.target.value }));
                                    setChecked(false);
                                  }}
                                  className={`w-12 rounded border px-1.5 py-1 text-center font-mono text-xs tabular-nums focus:outline-none ${
                                    checked
                                      ? isOk
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200'
                                        : 'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/40 dark:text-red-200'
                                      : 'border-slate-300 bg-white text-slate-900 focus:border-sky-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
                                  }`}
                                />
                              );
                            })}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Step 2: Verdict Selection */}
            <div className="mt-4 space-y-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {effectiveProb.mode === 'request'
                    ? 'Step 2 · Request Decision'
                    : effectiveProb.mode === 'detect'
                      ? 'Step 1 · Deadlock Diagnosis'
                      : 'Step 2 · System State Verdict'}
                </div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {verdictOptions.map((opt) => {
                    const isSelected = verdictPick === opt.id;
                    const isRightOpt = opt.id === expectedVerdict;
                    let cls =
                      'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-400 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200';
                    if (checked) {
                      if (isRightOpt) {
                        cls =
                          'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-200';
                      } else if (isSelected && !isRightOpt) {
                        cls =
                          'border-red-400 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/50 dark:text-red-200';
                      }
                    } else if (isSelected) {
                      cls =
                        'border-sky-600 bg-sky-50 text-slate-950 ring-1 ring-sky-600 dark:border-sky-400 dark:bg-sky-950/50 dark:text-sky-100';
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setVerdictPick(opt.id);
                          setChecked(false);
                        }}
                        className={`rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${cls}`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Safe Sequence Builder (when safe / deadlock-free) OR Deadlocked Threads Picker */}
              {effectiveProb.mode === 'detect' ? (
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      Step 2 · Identify Deadlocked Threads (or click completion order if none)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSeqDraft([]);
                        setDeadlockedDraft([]);
                        setChecked(false);
                      }}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                    >
                      Clear Picks
                    </button>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {effectiveProb.alloc.map((_, tIdx) => {
                      const inSeq = seqDraft.includes(tIdx);
                      const inDead = deadlockedDraft.includes(tIdx);
                      return (
                        <div
                          key={tIdx}
                          className="flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-900"
                        >
                          <span className="font-mono font-bold text-slate-800 dark:text-slate-100">
                            T{tIdx}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setDeadlockedDraft((prev) => prev.filter((x) => x !== tIdx));
                              setSeqDraft((prev) =>
                                prev.includes(tIdx)
                                  ? prev.filter((x) => x !== tIdx)
                                  : [...prev, tIdx]
                              );
                              setChecked(false);
                            }}
                            className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${
                              inSeq
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            Finishes
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSeqDraft((prev) => prev.filter((x) => x !== tIdx));
                              setDeadlockedDraft((prev) =>
                                prev.includes(tIdx)
                                  ? prev.filter((x) => x !== tIdx)
                                  : [...prev, tIdx]
                              );
                              setChecked(false);
                            }}
                            className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${
                              inDead
                                ? 'bg-red-600 text-white'
                                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            Deadlocked
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      Step 3 · Build Safe Sequence (if Safe / Granted)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSeqDraft([]);
                        setChecked(false);
                      }}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                    >
                      Clear Sequence
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {effectiveProb.alloc.map((_, tIdx) => {
                      const used = seqDraft.includes(tIdx);
                      return (
                        <button
                          key={tIdx}
                          type="button"
                          onClick={() => {
                            setSeqDraft((prev) =>
                              prev.includes(tIdx)
                                ? prev.filter((x) => x !== tIdx)
                                : [...prev, tIdx]
                            );
                            setChecked(false);
                          }}
                          className={`rounded-md border px-3 py-1 font-mono text-xs font-bold transition-colors ${
                            used
                              ? 'border-sky-600 bg-sky-600 text-white'
                              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                          }`}
                        >
                          T{tIdx}
                        </button>
                      );
                    })}
                    <span className="ml-2 font-mono text-xs text-slate-700 tabular-nums dark:text-slate-300">
                      Your Sequence:{' '}
                      <strong>
                        {seqDraft.length > 0
                          ? `<${seqDraft.map((t) => `T${t}`).join(', ')}>`
                          : '(none selected — leave empty if Unsafe)'}
                      </strong>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={handleCheckBanker}
                className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Check Answer</span>
              </button>
              <button
                type="button"
                onClick={() => setRevealed((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {revealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span>{revealed ? 'Hide Solution' : 'Show Worked Solution'}</span>
              </button>
              <button
                type="button"
                onClick={resetInputs}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Feedback Banner */}
            {checked && (
              <div
                className={`mt-4 rounded-lg border p-3.5 text-xs ${
                  (effectiveProb.mode === 'detect' || needChecks.right === needChecks.total) &&
                  verdictCorrect &&
                  (!solution.isSafeOrDeadlockFree || seqValidation.valid) &&
                  deadlockSetCorrect
                    ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'border-amber-300 bg-amber-50/80 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                }`}
              >
                <div className="flex flex-wrap items-center gap-4 font-semibold">
                  {effectiveProb.mode !== 'detect' && (
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      {needChecks.right === needChecks.total ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      Need cells: {needChecks.right}/{needChecks.total}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    {verdictCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600" />
                    )}
                    Verdict: {verdictCorrect ? 'Correct' : 'Incorrect'}
                  </span>
                  {solution.isSafeOrDeadlockFree && (
                    <span className="inline-flex items-center gap-1">
                      {seqValidation.valid ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      Sequence: {seqValidation.reason}
                    </span>
                  )}
                  {effectiveProb.mode === 'detect' && !solution.isSafeOrDeadlockFree && (
                    <span className="inline-flex items-center gap-1">
                      {deadlockSetCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      Deadlocked Set: {deadlockSetCorrect ? 'Exact match' : 'Mismatch'}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Worked Solution */}
            {revealed && (
              <div className="mt-4 space-y-3 rounded-lg border border-slate-200 bg-slate-50/80 p-4 text-xs dark:border-slate-700 dark:bg-slate-800/50">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                  {solution.isSafeOrDeadlockFree ? (
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <ShieldAlert className="h-4 w-4 text-rose-600" />
                  )}
                  <span>
                    {effectiveProb.mode === 'request'
                      ? solution.requestReason
                      : solution.isSafeOrDeadlockFree
                        ? effectiveProb.mode === 'detect'
                          ? `No Deadlock — Completion Order: <${solution.safeSequence.map((t) => `T${t}`).join(', ')}>`
                          : `SAFE — Valid Safe Sequence: <${solution.safeSequence.map((t) => `T${t}`).join(', ')}>`
                        : effectiveProb.mode === 'detect'
                          ? `DEADLOCKED Threads: {${solution.deadlockedThreads.map((t) => `T${t}`).join(', ')}}`
                          : 'UNSAFE — No safe sequence exists'}
                  </span>
                </div>

                {effectiveProb.mode !== 'detect' && (
                  <div className="font-mono text-slate-700 tabular-nums dark:text-slate-300">
                    Need Matrix:{' '}
                    {solution.needMatrix.map((row, i) => `T${i}=(${row.join(',')})`).join(' · ')}
                  </div>
                )}

                <div className="space-y-1 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                  <div>
                    Initial Work = ({solution.trialAvail.join(', ')})
                    {effectiveProb.mode === 'detect' &&
                      solution.initialFinishedZeroAlloc.length > 0 &&
                      ` · Finish=true initially for ${solution.initialFinishedZeroAlloc.map((t) => `T${t}`).join(', ')} (Alloc=0)`}
                  </div>
                  {solution.steps.map((st, idx) => (
                    <div key={idx}>
                      {idx + 1}. {st.note}
                    </div>
                  ))}
                  {!solution.isSafeOrDeadlockFree && solution.deadlockedThreads.length > 0 && (
                    <div className="font-semibold text-rose-700 dark:text-rose-300">
                      Stuck threads: {solution.deadlockedThreads.map((t) => `T${t}`).join(', ')}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* RAG Interactive Diagnosis Drills */
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {RAG_DRILL_PROBLEMS.map((rag, idx) => (
              <button
                key={rag.id}
                type="button"
                onClick={() => switchRag(idx)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  idx === ragIdx
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {rag.title.split('—')[0].trim()}
                {solvedSet.has(rag.id) ? ' ✓' : ''}
              </button>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Inline SVG RAG Diagram */}
            <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {activeRag.title}
                </span>
                <span className="text-slate-500 dark:text-slate-400">{activeRag.sourceNote}</span>
              </div>
              <svg
                viewBox="0 0 500 240"
                className="w-full rounded border border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60"
                role="img"
                aria-label={activeRag.title}
              >
                <defs>
                  <marker
                    id="rag-arrow-req"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" className="fill-amber-600 dark:fill-amber-400" />
                  </marker>
                  <marker
                    id="rag-arrow-assign"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" className="fill-sky-600 dark:fill-sky-400" />
                  </marker>
                </defs>

                {/* Edges */}
                {activeRag.edges.map((e, idx) => {
                  const allNodes = [
                    ...activeRag.nodes.threads.map((t) => ({ id: t.id, x: t.x, y: t.y })),
                    ...activeRag.nodes.resources.map((r) => ({ id: r.id, x: r.x, y: r.y })),
                  ];
                  const fromN = allNodes.find((n) => n.id === e.from)!;
                  const toN = allNodes.find((n) => n.id === e.to)!;
                  const dx = toN.x - fromN.x;
                  const dy = toN.y - fromN.y;
                  const dist = Math.hypot(dx, dy) || 1;
                  const padStart = 24;
                  const padEnd = 26;
                  const x1 = fromN.x + (dx / dist) * padStart;
                  const y1 = fromN.y + (dy / dist) * padStart;
                  const x2 = toN.x - (dx / dist) * padEnd;
                  const y2 = toN.y - (dy / dist) * padEnd;

                  return (
                    <line
                      key={idx}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      strokeWidth={2}
                      strokeDasharray={e.kind === 'request' ? '5 3' : undefined}
                      markerEnd={
                        e.kind === 'request' ? 'url(#rag-arrow-req)' : 'url(#rag-arrow-assign)'
                      }
                      className={
                        e.kind === 'request'
                          ? 'stroke-amber-600 dark:stroke-amber-400'
                          : 'stroke-sky-600 dark:stroke-sky-400'
                      }
                    />
                  );
                })}

                {/* Threads (circles) */}
                {activeRag.nodes.threads.map((t) => (
                  <g key={t.id}>
                    <circle
                      cx={t.x}
                      cy={t.y}
                      r={20}
                      className="fill-white stroke-slate-800 dark:fill-slate-900 dark:stroke-slate-200"
                      strokeWidth={2}
                    />
                    <text
                      x={t.x}
                      y={t.y + 4}
                      textAnchor="middle"
                      className="fill-slate-900 font-mono text-xs font-bold dark:fill-slate-100"
                    >
                      {t.id}
                    </text>
                  </g>
                ))}

                {/* Resources (rectangles with instance dots) */}
                {activeRag.nodes.resources.map((r) => (
                  <g key={r.id}>
                    <rect
                      x={r.x - 24}
                      y={r.y - 20}
                      width={48}
                      height={40}
                      rx={4}
                      className="fill-white stroke-slate-800 dark:fill-slate-900 dark:stroke-slate-200"
                      strokeWidth={2}
                    />
                    <text
                      x={r.x}
                      y={r.y + 34}
                      textAnchor="middle"
                      className="fill-slate-700 font-mono text-[11px] font-semibold dark:fill-slate-300"
                    >
                      {r.id} ({r.instances})
                    </text>
                    {Array.from({ length: r.instances }).map((_, dotIdx) => {
                      const dotX =
                        r.instances === 1 ? r.x : r.x - 8 + dotIdx * 16;
                      return (
                        <circle
                          key={dotIdx}
                          cx={dotX}
                          cy={r.y}
                          r={4.5}
                          className="fill-crimson-600 dark:fill-crimson-400"
                        />
                      );
                    })}
                  </g>
                ))}
              </svg>
              <div className="mt-2 flex flex-wrap gap-4 text-[11px] text-slate-600 dark:text-slate-400">
                <span>Solid Blue Arrow (R → T): Assigned instance</span>
                <span>Dashed Amber Arrow (T → R): Waiting request</span>
              </div>
            </div>

            {/* Diagnostic Questions */}
            <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  1. Resource Instance Structure
                </div>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  {[
                    { id: 'single', label: 'All Single-Instance (1)' },
                    { id: 'multi', label: 'Has Multi-Instance (>1)' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setRagSinglePick(opt.id as 'single' | 'multi');
                        setRagChecked(false);
                      }}
                      className={`rounded border px-2.5 py-1.5 text-xs font-semibold ${
                        ragSinglePick === opt.id
                          ? 'border-sky-600 bg-sky-50 text-sky-900 dark:bg-sky-950/50 dark:text-sky-200'
                          : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  2. Does This Graph Contain a Cycle?
                </div>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  {[
                    { id: 'yes', label: 'Yes — Cycle Exists' },
                    { id: 'no', label: 'No Cycle' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setRagCyclePick(opt.id as 'yes' | 'no');
                        setRagChecked(false);
                      }}
                      className={`rounded border px-2.5 py-1.5 text-xs font-semibold ${
                        ragCyclePick === opt.id
                          ? 'border-sky-600 bg-sky-50 text-sky-900 dark:bg-sky-950/50 dark:text-sky-200'
                          : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  3. System Deadlock Status
                </div>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  {[
                    { id: 'deadlocked', label: 'Deadlocked' },
                    { id: 'safe', label: 'Not Deadlocked (Safe)' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setRagVerdictPick(opt.id as 'deadlocked' | 'safe');
                        setRagChecked(false);
                      }}
                      className={`rounded border px-2.5 py-1.5 text-xs font-semibold ${
                        ragVerdictPick === opt.id
                          ? 'border-sky-600 bg-sky-50 text-sky-900 dark:bg-sky-950/50 dark:text-sky-200'
                          : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckRag}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Check RAG Diagnosis</span>
              </button>

              {ragChecked && (
                <div
                  className={`rounded-md border p-3 text-xs leading-relaxed ${
                    ragAllCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-1.5 font-bold">
                    {ragAllCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span>Exact RAG Diagnosis!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-red-600" />
                        <span>
                          Expected: {activeRag.singleInstance ? 'Single' : 'Multi'}-instance ·{' '}
                          {activeRag.hasCycle ? 'Cycle' : 'No cycle'} ·{' '}
                          {activeRag.verdict === 'deadlocked' ? 'Deadlocked' : 'Not deadlocked'}
                        </span>
                      </>
                    )}
                  </div>
                  <p>{activeRag.explanation}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
