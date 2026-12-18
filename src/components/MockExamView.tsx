import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  RefreshCw,
  Send,
  XCircle,
} from 'lucide-react';
import { ESSAY_BANK } from '../data/essayBank';
import { MCQ_BANK, TOPIC_LABELS } from '../data/mcqBank';
import {
  BANKER_PRESET_PROBLEMS,
  CONTIGUOUS_PRESETS,
  DISK_SCHED_PRESETS,
  PAGE_REPLACE_PRESETS,
} from '../data/unit45Problems';
import { generateRandomSchedulingProblem, SCHED_ALG_SHORT } from '../lib/scheduler';
import {
  BankerProblem,
  DiskAlgo,
  PageReplaceAlgo,
  solveBankerProblem,
  solveContiguousAllocation,
  solveDiskScheduling,
  solvePageReplacement,
} from '../lib/unit45Solvers';
import {
  EssayPrompt,
  McqQuestion,
  SchedAlg,
  SchedPresetProblem,
  TopicId,
} from '../types/exam';
import { SchedulingSolverCard } from './SchedulingSolverCard';

interface MockExamViewProps {
  onRecordMcqAttempt: (results: { id: string; correct: boolean; topic: TopicId }[]) => void;
}

interface ShuffledExamMcq {
  original: McqQuestion;
  options: string[];
  correctIdx: number;
}

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

type MockExamSize = 'u45' | 'standard' | 'extended';

interface Unit45ExamProblems {
  banker: BankerProblem;
  pageTrace: (typeof PAGE_REPLACE_PRESETS)[number];
  pageAlgo: PageReplaceAlgo;
  diskPreset: (typeof DISK_SCHED_PRESETS)[number];
  diskAlgo: DiskAlgo;
  contigPreset: (typeof CONTIGUOUS_PRESETS)[number];
}

function createMockExamPaper(size: MockExamSize = 'u45'): {
  mcqs: ShuffledExamMcq[];
  schedProblems: SchedPresetProblem[];
  u45Problems: Unit45ExamProblems;
  essay: EssayPrompt;
} {
  const perTopic = size === 'extended' ? 3 : size === 'u45' ? 3 : 2;
  const topics: TopicId[] =
    size === 'u45'
      ? ['ch8', 'ch9', 'ch10', 'ch11', 'ch12']
      : ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10', 'ch11', 'ch12'];
  const selectedMcqs = topics.flatMap((t) =>
    shuffleArr(MCQ_BANK.filter((q) => q.topic === t)).slice(0, perTopic)
  );
  const mcqs: ShuffledExamMcq[] = shuffleArr(selectedMcqs).map((q) => {
    const tagged = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffledOpts = shuffleArr(tagged);
    return {
      original: q,
      options: shuffledOpts.map((o) => o.text),
      correctIdx: shuffledOpts.findIndex((o) => o.isCorrect),
    };
  });

  // Pick distinct scheduling algorithms (for standard/extended full-course mocks)
  const firstPool: SchedAlg[] = ['SRTF', 'PP', 'SJF', 'PNP'];
  const alg1 = firstPool[Math.floor(Math.random() * firstPool.length)];
  const alg2: SchedAlg = Math.random() > 0.25 ? 'RR' : 'FCFS';
  const schedProblems = [
    generateRandomSchedulingProblem(alg1),
    generateRandomSchedulingProblem(alg2),
  ];

  if (size === 'extended') {
    const remaining = (['FCFS', 'SJF', 'SRTF', 'PNP', 'PP', 'RR'] as SchedAlg[]).filter(
      (a) => a !== alg1 && a !== alg2
    );
    const alg3 = remaining[Math.floor(Math.random() * remaining.length)];
    schedProblems.push(generateRandomSchedulingProblem(alg3));
  }

  // Unit 4-5 quantitative problem set for 'u45' mock exam
  const bankerPool = BANKER_PRESET_PROBLEMS.filter((p) => p.mode !== 'detect');
  const banker = bankerPool[Math.floor(Math.random() * bankerPool.length)];
  const pageTrace =
    PAGE_REPLACE_PRESETS[Math.floor(Math.random() * PAGE_REPLACE_PRESETS.length)];
  const pageAlgos: PageReplaceAlgo[] = ['FIFO', 'OPT', 'LRU'];
  const pageAlgo = pageAlgos[Math.floor(Math.random() * pageAlgos.length)];
  const diskPreset = DISK_SCHED_PRESETS[0];
  const diskAlgos: DiskAlgo[] = ['fcfs', 'scan-0', 'scan-max', 'cscan'];
  const diskAlgo = diskAlgos[Math.floor(Math.random() * diskAlgos.length)];
  const contigPreset =
    CONTIGUOUS_PRESETS[Math.floor(Math.random() * CONTIGUOUS_PRESETS.length)];

  // Pick 1 random essay prompt (filter to Units 4–5 when u45 scope is active)
  const essayPool =
    size === 'u45' ? ESSAY_BANK.filter((e) => topics.includes(e.topic)) : ESSAY_BANK;
  const activeEssayPool = essayPool.length > 0 ? essayPool : ESSAY_BANK;
  const essay = activeEssayPool[Math.floor(Math.random() * activeEssayPool.length)];

  return {
    mcqs,
    schedProblems,
    u45Problems: { banker, pageTrace, pageAlgo, diskPreset, diskAlgo, contigPreset },
    essay,
  };
}

export const MockExamView: React.FC<MockExamViewProps> = ({ onRecordMcqAttempt }) => {
  const [examSize, setExamSize] = useState<MockExamSize>('u45');
  const [paper, setPaper] = useState(() => createMockExamPaper('u45'));
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [essayResponse, setEssayResponse] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(45 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [activePart, setActivePart] = useState<'all' | 'part1' | 'part2' | 'part3'>('all');

  // Unit 4-5 Part II student inputs
  const [u45BankerVerdict, setU45BankerVerdict] = useState('');
  const [u45PageFaults, setU45PageFaults] = useState('');
  const [u45DiskCyls, setU45DiskCyls] = useState('');
  const [u45BestFitPlaced, setU45BestFitPlaced] = useState('');

  useEffect(() => {
    if (!timerRunning || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, submitted]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const mcqScore = useMemo(() => {
    let right = 0;
    paper.mcqs.forEach((q) => {
      if (mcqAnswers[q.original.id] === q.correctIdx) right++;
    });
    return right;
  }, [paper.mcqs, mcqAnswers]);

  // Exact solutions for Unit 4-5 Part II problems
  const u45Solutions = useMemo(() => {
    const bankerSol = solveBankerProblem(paper.u45Problems.banker);
    const expectedBankerVerdict =
      paper.u45Problems.banker.mode === 'request'
        ? bankerSol.requestVerdict === 'grant_safe'
          ? 'safe'
          : 'unsafe'
        : bankerSol.isSafeOrDeadlockFree
          ? 'safe'
          : 'unsafe';
    const pageSol = solvePageReplacement(
      paper.u45Problems.pageTrace.refs,
      paper.u45Problems.pageTrace.frames,
      paper.u45Problems.pageAlgo
    );
    const diskSol = solveDiskScheduling(
      paper.u45Problems.diskPreset.headStart,
      paper.u45Problems.diskPreset.queue,
      paper.u45Problems.diskPreset.maxCylinder,
      paper.u45Problems.diskAlgo
    );
    const contigSol = solveContiguousAllocation(
      paper.u45Problems.contigPreset.holes,
      paper.u45Problems.contigPreset.requests,
      'best'
    );
    return { bankerSol, expectedBankerVerdict, pageSol, diskSol, contigSol };
  }, [paper.u45Problems]);

  const u45Part2Score = useMemo(() => {
    let ok = 0;
    if (u45BankerVerdict === u45Solutions.expectedBankerVerdict) ok++;
    if (u45PageFaults.trim() === String(u45Solutions.pageSol.faults)) ok++;
    const diskNum = Number(u45DiskCyls.trim());
    if (
      u45DiskCyls.trim() !== '' &&
      (diskNum === u45Solutions.diskSol.totalMovement ||
        (u45Solutions.diskSol.serviceOnlyMovement !== undefined &&
          diskNum === u45Solutions.diskSol.serviceOnlyMovement))
    ) {
      ok++;
    }
    if (u45BestFitPlaced.trim() === String(u45Solutions.contigSol.placedCount)) ok++;
    return ok;
  }, [
    u45BankerVerdict,
    u45PageFaults,
    u45DiskCyls,
    u45BestFitPlaced,
    u45Solutions,
  ]);

  const handleResetExam = (nextSize: MockExamSize = examSize) => {
    setExamSize(nextSize);
    setPaper(createMockExamPaper(nextSize));
    setMcqAnswers({});
    setEssayResponse('');
    setU45BankerVerdict('');
    setU45PageFaults('');
    setU45DiskCyls('');
    setU45BestFitPlaced('');
    setSubmitted(false);
    setSecondsLeft(nextSize === 'extended' ? 90 * 60 : nextSize === 'u45' ? 45 * 60 : 60 * 60);
    setTimerRunning(false);
    setActivePart('all');
  };

  const handleSubmitExam = () => {
    setSubmitted(true);
    setTimerRunning(false);
    setActivePart('all');
    onRecordMcqAttempt(
      paper.mcqs.map((q) => ({
        id: q.original.id,
        correct: mcqAnswers[q.original.id] === q.correctIdx,
        topic: q.original.topic,
      }))
    );
  };

  const letters = ['A', 'B', 'C', 'D'];
  const answeredMcqs = Object.keys(mcqAnswers).length;
  const essayWords = essayResponse.trim() ? essayResponse.trim().split(/\s+/).length : 0;

  return (
    <div className="min-w-0 space-y-6">
      {/* Exam Header */}
      <div className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-crimson-700 dark:text-crimson-400">
              {examSize === 'u45'
                ? 'Simulated Units 4–5 Exam · OSC Chapters 8–12'
                : 'Full Simulated Exam · Units 1–5 · OSC Chapters 1–12'}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
              {examSize === 'u45'
                ? 'Units 4 & 5 Practice Mock Exam'
                : 'CSC155 Comprehensive Mock Exam'}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {examSize === 'u45'
                ? `${paper.mcqs.length} Units 4–5 MCQs (3 per ch. 8–12) · 4 quantitative problem-solving items (Banker's, Best-Fit, Page Replacement, Disk Scheduling) · 1 Units 4–5 essay.`
                : `${paper.mcqs.length} close-distractor concept MCQs · ${paper.schedProblems.length} CPU scheduling problem-solving tables (${paper.schedProblems.map((p) => SCHED_ALG_SHORT[p.alg]).join(' & ')}) · 1 written essay prompt.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="grid grid-cols-3 rounded-md border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => handleResetExam('u45')}
                className={`whitespace-nowrap rounded px-2.5 py-1 transition-colors ${
                  examSize === 'u45'
                    ? 'bg-crimson-700 text-white shadow-xs dark:bg-crimson-600'
                    : 'text-crimson-700 hover:text-crimson-900 dark:text-crimson-300 dark:hover:text-crimson-100'
                }`}
              >
                Units 4–5 (15 + 4)
              </button>
              <button
                type="button"
                onClick={() => handleResetExam('standard')}
                className={`whitespace-nowrap rounded px-2.5 py-1 transition-colors ${
                  examSize === 'standard'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
                }`}
              >
                Full Std (24 + 2)
              </button>
              <button
                type="button"
                onClick={() => handleResetExam('extended')}
                className={`whitespace-nowrap rounded px-2.5 py-1 transition-colors ${
                  examSize === 'extended'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
                }`}
              >
                Full Ext (36 + 3)
              </button>
            </div>

            <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-sm font-semibold text-slate-800 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
              <Clock className="h-4 w-4 text-slate-500 dark:text-slate-400" />
              <span>{formatTimer(secondsLeft)}</span>
              {!submitted && (
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="ml-1 font-sans text-xs font-semibold text-sky-700 hover:underline dark:text-sky-400"
                >
                  {timerRunning ? 'Pause' : 'Start Timer'}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleResetExam()}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RefreshCw className="h-4 w-4" />
              <span>New Exam Paper</span>
            </button>
          </div>
        </div>

        {/* Section Filter & Submit */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Full Exam View' },
              { id: 'part1', label: `Part I: MCQs (${answeredMcqs}/${paper.mcqs.length})` },
              {
                id: 'part2',
                label:
                  examSize === 'u45'
                    ? 'Part II: Units 4–5 Problems (4)'
                    : `Part II: CPU Scheduling (${paper.schedProblems.length})`,
              },
              { id: 'part3', label: `Part III: Essay (${essayWords}w)` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActivePart(tab.id as typeof activePart)}
                className={`rounded-md border px-3 py-1 text-xs font-semibold transition-colors ${
                  activePart === tab.id
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {!submitted && (
            <button
              type="button"
              onClick={handleSubmitExam}
              className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
            >
              <Send className="h-4 w-4" />
              <span>Submit Full Exam</span>
            </button>
          )}
        </div>
      </div>

      {/* Submitted Banner */}
      {submitted && (
        <div className="rounded-lg border border-slate-300 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Exam Submitted &amp; Solutions Unlocked
          </h2>
          <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3 tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Part I · Concept MCQs
              </div>
              <div className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {mcqScore} / {paper.mcqs.length} (
                {Math.round((mcqScore / paper.mcqs.length) * 100)}%)
              </div>
            </div>
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3 tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Part II · Problem Solving
              </div>
              <div className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {examSize === 'u45'
                  ? `${u45Part2Score} / 4 exact`
                  : 'Solutions unlocked below'}
              </div>
            </div>
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Part III · Essay
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                Self-check rubric &amp; model answer unlocked below.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Part I: MCQs */}
      {(activePart === 'all' || activePart === 'part1') && (
        <section className="space-y-4">
          <div className="border-b border-slate-200 pb-2 dark:border-slate-800">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Part I · Concept Multiple Choice ({paper.mcqs.length} Questions)
            </h2>
          </div>

          {paper.mcqs.map((item, idx) => {
            const q = item.original;
            const chosen = mcqAnswers[q.id];
            const isCorrect = chosen === item.correctIdx;

            return (
              <div
                key={q.id}
                className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    <strong className="font-mono text-slate-800 dark:text-slate-200">
                      Q{idx + 1}
                    </strong>{' '}
                    · {TOPIC_LABELS[q.topic]} · {q.subtopic}
                  </span>
                  {submitted && (
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-red-700 dark:text-red-400'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Correct</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Incorrect</span>
                        </>
                      )}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 break-words text-base font-semibold text-slate-900 dark:text-slate-100">
                  {q.question}
                </h3>

                <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                  {item.options.map((optText, oIdx) => {
                    const isChosen = chosen === oIdx;
                    const isRight = oIdx === item.correctIdx;
                    let cls =
                      'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-400 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                    if (submitted) {
                      if (isRight) {
                        cls =
                          'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-200';
                      } else if (isChosen && !isRight) {
                        cls =
                          'border-red-400 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/50 dark:text-red-200';
                      } else {
                        cls =
                          'border-slate-200 bg-slate-50/40 text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-500';
                      }
                    } else if (isChosen) {
                      cls =
                        'border-sky-600 bg-sky-50 text-slate-950 ring-1 ring-sky-600 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100 dark:ring-sky-400';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setMcqAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                        }
                        className={`flex min-w-0 items-start gap-2.5 rounded-md border px-3.5 py-2.5 text-left text-sm transition-colors ${cls}`}
                      >
                        <span className="mt-0.5 shrink-0 font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                          {letters[oIdx]}.
                        </span>
                        <span className="min-w-0 break-words">{optText}</span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <p className="mt-3 border-t border-slate-100 pt-2.5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-slate-100">Why: </strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* Part II: Units 4-5 Quantitative Problems OR Full-Course CPU Scheduling */}
      {(activePart === 'all' || activePart === 'part2') && (
        <section className="space-y-4">
          <div className="border-b border-slate-200 pb-2 dark:border-slate-800">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {examSize === 'u45'
                ? 'Part II · Units 4 & 5 Quantitative Problem Solving (4 Problems)'
                : `Part II · CPU Scheduling Problem Solving (${paper.schedProblems.length} Problems)`}
            </h2>
          </div>

          {examSize === 'u45' ? (
            <div className="grid gap-4 md:grid-cols-2">
              {/* Problem 1: Banker's Safe / Request Decision */}
              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs font-semibold uppercase tracking-wider text-crimson-700 dark:text-crimson-400">
                  Problem 1 · Unit 4 (Ch. 8) · Banker&rsquo;s Algorithm
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {paper.u45Problems.banker.title}
                </h3>
                <div className="mt-2 overflow-x-auto rounded border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left font-mono text-[11px] tabular-nums">
                    <thead className="bg-slate-50 dark:bg-slate-800">
                      <tr>
                        <th className="px-2 py-1">T</th>
                        <th className="px-2 py-1">Alloc</th>
                        <th className="px-2 py-1">Max</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {paper.u45Problems.banker.alloc.map((row, i) => (
                        <tr key={i}>
                          <td className="px-2 py-1 font-bold">T{i}</td>
                          <td className="px-2 py-1">({row.join(',')})</td>
                          <td className="px-2 py-1">
                            ({paper.u45Problems.banker.maxOrReq[i].join(',')})
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-2 font-mono text-xs text-slate-700 dark:text-slate-300">
                  Avail = ({paper.u45Problems.banker.avail.join(', ')})
                  {paper.u45Problems.banker.request &&
                    ` · Req_T${paper.u45Problems.banker.request.threadIdx} = (${paper.u45Problems.banker.request.vector.join(', ')})`}
                </div>
                <div className="mt-3 flex gap-2">
                  {[
                    { id: 'safe', label: 'Safe / Grant' },
                    { id: 'unsafe', label: 'Unsafe / Wait' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => setU45BankerVerdict(opt.id)}
                      className={`flex-1 rounded border px-2.5 py-1.5 text-xs font-semibold ${
                        submitted && opt.id === u45Solutions.expectedBankerVerdict
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                          : u45BankerVerdict === opt.id
                            ? 'border-sky-600 bg-sky-50 text-sky-900 dark:bg-sky-950/50 dark:text-sky-200'
                            : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {submitted && (
                  <p className="mt-2 text-xs font-mono text-slate-600 dark:text-slate-300">
                    Answer: {u45Solutions.expectedBankerVerdict.toUpperCase()}
                    {u45Solutions.bankerSol.isSafeOrDeadlockFree &&
                      ` <${u45Solutions.bankerSol.safeSequence.map((t) => `T${t}`).join(', ')}>`}
                  </p>
                )}
              </div>

              {/* Problem 2: Contiguous Best-Fit Placement Count */}
              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs font-semibold uppercase tracking-wider text-crimson-700 dark:text-crimson-400">
                  Problem 2 · Unit 5 Part A (Ch. 9) · Best-Fit Allocation
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  How Many Requests Succeed Under Best Fit?
                </h3>
                <div className="mt-2 space-y-1 rounded border border-slate-200 bg-slate-50 p-2.5 font-mono text-xs tabular-nums dark:border-slate-800 dark:bg-slate-800/50">
                  <div>Holes: [{paper.u45Problems.contigPreset.holes.join(', ')}] KB</div>
                  <div>Requests: [{paper.u45Problems.contigPreset.requests.join(', ')}] KB</div>
                </div>
                <label className="mt-3 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Requests successfully placed (out of {paper.u45Problems.contigPreset.requests.length}):
                  <input
                    type="number"
                    disabled={submitted}
                    value={u45BestFitPlaced}
                    onChange={(e) => setU45BestFitPlaced(e.target.value)}
                    placeholder="e.g. 4"
                    className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm tabular-nums dark:border-slate-700 dark:bg-slate-950"
                  />
                </label>
                {submitted && (
                  <p className="mt-2 text-xs font-mono text-slate-600 dark:text-slate-300">
                    Exact Best Fit: {u45Solutions.contigSol.placedCount}/
                    {paper.u45Problems.contigPreset.requests.length} placed (Final holes: [
                    {u45Solutions.contigSol.finalHoles.join(', ')}])
                  </p>
                )}
              </div>

              {/* Problem 3: Page Replacement Total Faults */}
              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs font-semibold uppercase tracking-wider text-crimson-700 dark:text-crimson-400">
                  Problem 3 · Unit 5 Part B (Ch. 10) · Page Replacement ({paper.u45Problems.pageAlgo})
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Compute Total Page Faults ({paper.u45Problems.pageTrace.frames} Frames)
                </h3>
                <div className="mt-2 rounded border border-slate-200 bg-slate-50 p-2.5 font-mono text-xs tabular-nums dark:border-slate-800 dark:bg-slate-800/50">
                  Trace: {paper.u45Problems.pageTrace.refs.join(', ')}
                </div>
                <label className="mt-3 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Total Page Faults under {paper.u45Problems.pageAlgo}:
                  <input
                    type="number"
                    disabled={submitted}
                    value={u45PageFaults}
                    onChange={(e) => setU45PageFaults(e.target.value)}
                    placeholder="e.g. 12"
                    className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm tabular-nums dark:border-slate-700 dark:bg-slate-950"
                  />
                </label>
                {submitted && (
                  <p className="mt-2 text-xs font-mono text-slate-600 dark:text-slate-300">
                    Exact {paper.u45Problems.pageAlgo}: {u45Solutions.pageSol.faults} page faults (
                    {u45Solutions.pageSol.hits} hits)
                  </p>
                )}
              </div>

              {/* Problem 4: Disk Scheduling Head Movement */}
              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs font-semibold uppercase tracking-wider text-crimson-700 dark:text-crimson-400">
                  Problem 4 · Unit 5 Part C (Ch. 11) · Disk Scheduling (
                  {paper.u45Problems.diskAlgo.toUpperCase()})
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Compute Total Cylinder Head Movement
                </h3>
                <div className="mt-2 space-y-1 rounded border border-slate-200 bg-slate-50 p-2.5 font-mono text-xs tabular-nums dark:border-slate-800 dark:bg-slate-800/50">
                  <div>
                    0–{paper.u45Problems.diskPreset.maxCylinder} · Start ={' '}
                    {paper.u45Problems.diskPreset.headStart}
                  </div>
                  <div>Queue: {paper.u45Problems.diskPreset.queue.join(', ')}</div>
                </div>
                <label className="mt-3 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Total Head Movement (cylinders):
                  <input
                    type="number"
                    disabled={submitted}
                    value={u45DiskCyls}
                    onChange={(e) => setU45DiskCyls(e.target.value)}
                    placeholder="e.g. 331"
                    className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm tabular-nums dark:border-slate-700 dark:bg-slate-950"
                  />
                </label>
                {submitted && (
                  <p className="mt-2 text-xs font-mono text-slate-600 dark:text-slate-300">
                    Exact Total: {u45Solutions.diskSol.totalMovement} cylinders (
                    {u45Solutions.diskSol.points.join(' → ')})
                  </p>
                )}
              </div>
            </div>
          ) : (
            paper.schedProblems.map((prob, idx) => (
              <SchedulingSolverCard
                key={prob.id}
                problemId={prob.id}
                title={`Scheduling Problem ${idx + 1}: ${SCHED_ALG_SHORT[prob.alg]}`}
                subtitle={prob.sourceNote}
                procs={prob.procs}
                opt={prob.opt}
                examMode
                forceReveal={submitted}
              />
            ))
          )}
        </section>
      )}

      {/* Part III: Essay */}
      {(activePart === 'all' || activePart === 'part3') && (
        <section className="space-y-4">
          <div className="border-b border-slate-200 pb-2 dark:border-slate-800">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Part III · Written Essay Question
            </h2>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {TOPIC_LABELS[paper.essay.topic]} · {paper.essay.subtopic}
            </div>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {paper.essay.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {paper.essay.prompt}
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
              {paper.essay.subquestions.map((sq, i) => (
                <li key={i}>{sq}</li>
              ))}
            </ul>

            <textarea
              rows={8}
              disabled={submitted}
              value={essayResponse}
              onChange={(e) => setEssayResponse(e.target.value)}
              placeholder="Write your complete exam essay response here..."
              className="mt-4 w-full rounded-md border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:disabled:bg-slate-900/50"
            />

            {submitted && (
              <div className="mt-5 space-y-4 border-t border-slate-200 pt-4 dark:border-slate-800">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Grading Rubric Checkpoints
                  </h4>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {paper.essay.rubricPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Model Essay Answer
                  </div>
                  {paper.essay.modelAnswer.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {!submitted && (
        <div className="flex justify-end border-t border-slate-200 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={handleSubmitExam}
            className="inline-flex items-center gap-2 rounded-md bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
          >
            <Send className="h-4 w-4" />
            <span>Submit Full Mock Exam</span>
          </button>
        </div>
      )}
    </div>
  );
};
