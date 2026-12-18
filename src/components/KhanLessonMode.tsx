import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  PlayCircle,
  RotateCcw,
} from 'lucide-react';
import { COMPARISONS_BANK } from '../data/comparisonsBank';
import { DIRECT_ANSWER_BANK } from '../data/directAnswerBank';
import { CHAPTER_META, MCQ_BANK } from '../data/mcqBank';
import { formatNum, scheduleProcesses } from '../lib/scheduler';
import { LessonItem } from '../types/exam';
import { GanttChart } from './GanttChart';
import { hasLessonAnimation, LessonAnimationPanel } from './LessonAnimations';
import { LessonSectionDiagram } from './visualizations/LessonVectorDiagrams';

interface KhanLessonModeProps {
  lesson: LessonItem;
  isReviewed: boolean;
  onToggleReviewed: (lessonId: string) => void;
  onSwitchToFullNotes: () => void;
}

interface CheckQuestion {
  id: string;
  subtopic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hintText: string;
}

type KhanStage =
  | {
      kind: 'learn';
      id: string;
      shortLabel: string;
      title: string;
      sectionIdx: number;
    }
  | {
      kind: 'check';
      id: string;
      shortLabel: string;
      title: string;
      subtitle: string;
      questions: CheckQuestion[];
    }
  | {
      kind: 'example';
      id: string;
      shortLabel: string;
      title: string;
    }
  | {
      kind: 'sim';
      id: string;
      shortLabel: string;
      title: string;
    };

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'that',
  'this',
  'from',
  'into',
  'when',
  'what',
  'which',
  'how',
  'why',
  'unit',
  'part',
  'osc',
  'slides',
  'lesson',
  'system',
  'systems',
  'operating',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .split(' ')
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
}

function buildHint(explanation: string, subtopic: string, correctOption: string): string {
  const firstSentence = explanation.split(/(?<=[.!?])\s+/)[0] || explanation;
  // Avoid leaking the literal short option verbatim if it's very short and exact
  const cleanOpt = correctOption.trim();
  if (cleanOpt.length >= 4 && firstSentence.toLowerCase().includes(cleanOpt.toLowerCase())) {
    return `Focus on "${subtopic}": think about the mechanism described in the lesson summary rather than distractors from neighboring steps.`;
  }
  return `Focus on "${subtopic}": ${firstSentence}`;
}

function pickLessonQuestions(lesson: LessonItem): CheckQuestion[] {
  const lessonTokens = new Set(
    tokenize(
      [
        lesson.title,
        lesson.summary,
        ...lesson.sections.map((s) => s.heading),
      ].join(' ')
    )
  );

  const pool = [
    ...DIRECT_ANSWER_BANK.filter((q) => q.topic === lesson.topic).map((q) => ({
      ...q,
      weightBonus: 2,
    })),
    ...MCQ_BANK.filter((q) => q.topic === lesson.topic).map((q) => ({
      ...q,
      weightBonus: 0,
    })),
  ];

  const scored = pool.map((q, idx) => {
    const qTokens = tokenize(`${q.subtopic} ${q.question}`);
    let overlap = 0;
    for (const t of qTokens) {
      if (lessonTokens.has(t)) overlap += 1;
    }
    return {
      q,
      score: overlap * 4 + q.weightBonus,
      idx,
    };
  });

  scored.sort((a, b) => b.score - a.score || a.idx - b.idx);

  return scored.slice(0, 4).map(({ q }) => ({
    id: q.id,
    subtopic: q.subtopic,
    question: q.question,
    options: q.options,
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    hintText: buildHint(q.explanation, q.subtopic, q.options[q.correctIndex] || ''),
  }));
}

export const KhanLessonMode: React.FC<KhanLessonModeProps> = ({
  lesson,
  isReviewed,
  onToggleReviewed,
  onSwitchToFullNotes,
}) => {
  const [stageIdx, setStageIdx] = useState(0);
  const [visitedStageIds, setVisitedStageIds] = useState<string[]>([]);
  const [walkStepIdx, setWalkStepIdx] = useState(0);
  const [showVideoPanel, setShowVideoPanel] = useState(false);
  const [showCompareHook, setShowCompareHook] = useState(false);

  // Per-question check state
  const [selectedChoice, setSelectedChoice] = useState<Record<string, number>>({});
  const [checkedStatus, setCheckedStatus] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [hintShown, setHintShown] = useState<Record<string, boolean>>({});
  const [revealedSolution, setRevealedSolution] = useState<Record<string, boolean>>({});

  const lessonQuestions = useMemo(() => pickLessonQuestions(lesson), [lesson]);
  const relatedComparisons = useMemo(
    () => COMPARISONS_BANK.filter((c) => c.lessonId === lesson.id),
    [lesson.id]
  );

  const stages: KhanStage[] = useMemo(() => {
    const list: KhanStage[] = [];
    const totalSections = lesson.sections.length;
    const splitPoint = Math.max(1, Math.ceil(totalSections / 2));

    lesson.sections.forEach((sec, idx) => {
      list.push({
        kind: 'learn',
        id: `learn-${idx}`,
        shortLabel: `${idx + 1}. Concept`,
        title: sec.heading,
        sectionIdx: idx,
      });

      if (idx + 1 === splitPoint && lessonQuestions.length >= 2 && totalSections >= 2) {
        list.push({
          kind: 'check',
          id: 'check-mid',
          shortLabel: 'Quick Check',
          title: 'Check Your Understanding',
          subtitle: 'Verify the core ideas from the first half of this lesson before moving on.',
          questions: lessonQuestions.slice(0, 2),
        });
      }
    });

    if (lesson.walkthroughSteps.length > 0) {
      list.push({
        kind: 'example',
        id: 'worked-example',
        shortLabel: 'Worked Trace',
        title: lesson.walkthroughTitle,
      });
    }

    if (hasLessonAnimation(lesson)) {
      list.push({
        kind: 'sim',
        id: 'interactive-sim',
        shortLabel: 'Explore Sim',
        title: 'Interactive Concept Simulator',
      });
    }

    const masteryQuestions =
      lessonQuestions.length >= 2 && totalSections >= 2
        ? lessonQuestions.slice(2)
        : lessonQuestions;

    if (masteryQuestions.length > 0) {
      list.push({
        kind: 'check',
        id: 'check-mastery',
        shortLabel: 'Mastery Check',
        title: 'Lesson Mastery Check',
        subtitle:
          'Complete these exam-style questions to confirm mastery of this topic.',
        questions: masteryQuestions,
      });
    }

    return list;
  }, [lesson, lessonQuestions]);

  // Reset progression whenever active lesson changes
  useEffect(() => {
    setStageIdx(0);
    setVisitedStageIds(stages[0] ? [stages[0].id] : []);
    setWalkStepIdx(0);
    setShowVideoPanel(false);
    setShowCompareHook(false);
    setSelectedChoice({});
    setCheckedStatus({});
    setHintShown({});
    setRevealedSolution({});
  }, [lesson.id, stages]);

  useEffect(() => {
    const current = stages[stageIdx];
    if (!current) return;
    setVisitedStageIds((prev) =>
      prev.includes(current.id) ? prev : [...prev, current.id]
    );
    setShowVideoPanel(false);
    setShowCompareHook(false);
  }, [stageIdx, stages]);

  const activeStage = stages[stageIdx] || stages[0];
  const isLastStage = stageIdx >= stages.length - 1;

  const demoResult = useMemo(() => {
    if (!lesson.schedDemo) return null;
    return scheduleProcesses(lesson.schedDemo.procs, lesson.schedDemo.opt);
  }, [lesson]);

  const totalCheckCount = lessonQuestions.length;
  const correctCheckCount = lessonQuestions.filter(
    (q) => checkedStatus[q.id] === 'correct'
  ).length;

  const isStageComplete = (stage: KhanStage): boolean => {
    if (stage.kind === 'check') {
      return stage.questions.every((q) => checkedStatus[q.id] === 'correct');
    }
    return visitedStageIds.includes(stage.id);
  };

  const completedStagesCount = stages.filter(isStageComplete).length;
  const progressPct =
    stages.length > 0 ? Math.round((completedStagesCount / stages.length) * 100) : 0;

  const goStage = (nextIdx: number) => {
    const bounded = Math.max(0, Math.min(stages.length - 1, nextIdx));
    setStageIdx(bounded);
  };

  const handleCheckQuestion = (q: CheckQuestion) => {
    const chosen = selectedChoice[q.id];
    if (chosen === undefined) return;
    const isOk = chosen === q.correctIndex;
    setCheckedStatus((prev) => ({ ...prev, [q.id]: isOk ? 'correct' : 'wrong' }));
    if (isOk) {
      setRevealedSolution((prev) => ({ ...prev, [q.id]: true }));
    }
  };

  const handleRevealQuestion = (q: CheckQuestion) => {
    setHintShown((prev) => ({ ...prev, [q.id]: true }));
    setRevealedSolution((prev) => ({ ...prev, [q.id]: true }));
  };

  const primaryLecture = lesson.lectures?.[0];

  return (
    <div className="mt-5 space-y-5">
      {/* Khan Academy Top Mastery Progress Strip */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/75 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
            <Compass className="h-4 w-4 shrink-0" />
            <span>Khan-Style Guided Path · {CHAPTER_META[lesson.topic].chapterShort}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-300">
            <span>
              Stage {stageIdx + 1} of {stages.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Checks mastered: {correctCheckCount}/{totalCheckCount}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {progressPct}% complete
            </span>
          </div>
        </div>

        {/* Segmented Mastery Bar */}
        <div
          className="mt-3 grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}
          aria-label="Lesson progress segments"
        >
          {stages.map((st, idx) => {
            const done = isStageComplete(st);
            const isCurrent = idx === stageIdx;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => goStage(idx)}
                title={`${st.shortLabel}: ${st.title}`}
                className={`group flex flex-col gap-1 text-left focus-visible:outline-none`}
              >
                <div
                  className={`h-2 w-full rounded-full transition-colors ${
                    isCurrent
                      ? 'bg-sky-600 dark:bg-sky-400'
                      : done
                        ? 'bg-emerald-500 dark:bg-emerald-500'
                        : 'bg-slate-200 group-hover:bg-slate-300 dark:bg-slate-800 dark:group-hover:bg-slate-700'
                  }`}
                />
                <span
                  className={`hidden truncate text-[11px] font-medium sm:block ${
                    isCurrent
                      ? 'font-semibold text-sky-700 dark:text-sky-300'
                      : done
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {done && !isCurrent ? '✓ ' : ''}
                  {st.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Guided Stage */}
      {activeStage && (
        <div className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          {/* STAGE TYPE 1: LEARN CONCEPT */}
          {activeStage.kind === 'learn' &&
            (() => {
              const sec = lesson.sections[activeStage.sectionIdx];
              if (!sec) return null;
              return (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
                    <div>
                      <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                        Learn · Concept {activeStage.sectionIdx + 1} of{' '}
                        {lesson.sections.length}
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-slate-50">
                        {sec.heading}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {primaryLecture && (
                        <button
                          type="button"
                          onClick={() => setShowVideoPanel((v) => !v)}
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                        >
                          <PlayCircle className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                          <span>{showVideoPanel ? 'Hide Video' : 'Watch Explainer'}</span>
                        </button>
                      )}
                      {relatedComparisons.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setShowCompareHook((v) => !v)}
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                        >
                          <Lightbulb className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>{showCompareHook ? 'Hide Contrast' : 'Quick Contrast'}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Optional Video Drawer (Khan Watch-Along) */}
                  {showVideoPanel && primaryLecture && (
                    <div className="space-y-2.5 rounded-md border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {primaryLecture.title} · {primaryLecture.channel} ({primaryLecture.duration})
                        </span>
                        <a
                          href={primaryLecture.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:underline dark:text-sky-400"
                        >
                          <span>YouTube</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                      <div className="aspect-video w-full overflow-hidden rounded border border-slate-200 bg-slate-950 dark:border-slate-800">
                        <iframe
                          src={`https://www.youtube.com/embed/${primaryLecture.youtubeId}`}
                          title={primaryLecture.title}
                          className="h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  )}

                  {/* Optional Quick Contrast */}
                  {showCompareHook && relatedComparisons[0] && (
                    <div className="rounded-md border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs leading-relaxed text-emerald-950 dark:border-emerald-800/80 dark:bg-emerald-950/35 dark:text-emerald-100">
                      <div className="font-semibold">
                        Key Distinction · {relatedComparisons[0].title}
                      </div>
                      <p className="mt-1">{relatedComparisons[0].realDifference}</p>
                    </div>
                  )}

                  {sec.paragraphs?.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300"
                    >
                      {p}
                    </p>
                  ))}

                  {sec.example && (
                    <div className="rounded-md border border-emerald-200 bg-emerald-50/75 px-4 py-3 text-sm leading-relaxed text-emerald-950 dark:border-emerald-800/80 dark:bg-emerald-950/35 dark:text-emerald-100">
                      <div className="flex items-center gap-1.5 font-semibold text-emerald-900 dark:text-emerald-300">
                        <Lightbulb className="h-4 w-4 shrink-0" />
                        <span>Intuition · {sec.example.title}</span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm">{sec.example.text}</p>
                    </div>
                  )}

                  {sec.bullets && (
                    <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500 dark:bg-sky-400" />
                          <span>
                            {b.term && (
                              <strong className="text-slate-900 dark:text-slate-100">
                                {b.term}:{' '}
                              </strong>
                            )}
                            {b.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.table && (
                    <div className="max-w-full overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800">
                      <table className="w-full border-collapse text-left text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                            {sec.table.headers.map((h, hIdx) => (
                              <th key={hIdx} className="px-3 py-2 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="bg-white dark:bg-slate-900">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-3 py-2 leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-semibold text-slate-900 dark:text-slate-100'
                                      : 'text-slate-700 dark:text-slate-300'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.code && (
                    <pre className="max-w-full overflow-x-auto rounded-md border border-slate-200 bg-slate-900 p-3.5 font-mono text-xs leading-relaxed text-slate-100 dark:border-slate-800 dark:bg-slate-950">
                      {sec.code}
                    </pre>
                  )}

                  <LessonSectionDiagram
                    lessonId={lesson.id}
                    sectionIndex={activeStage.sectionIdx}
                  />

                  {sec.callout && (
                    <div
                      className={`rounded-md border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                        sec.callout.kind === 'warn'
                          ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800/80 dark:bg-amber-950/40 dark:text-amber-200'
                          : 'border-sky-200 bg-sky-50 text-sky-950 dark:border-sky-800/80 dark:bg-sky-950/40 dark:text-sky-200'
                      }`}
                    >
                      <strong className="font-semibold">{sec.callout.label}: </strong>
                      {sec.callout.text}
                    </div>
                  )}
                </div>
              );
            })()}

          {/* STAGE TYPE 2: WORKED EXAMPLE */}
          {activeStage.kind === 'example' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div>
                  <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                    Worked Example · Guided Trace
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                    {lesson.walkthroughTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Predict the next transformation in your head before revealing each step.
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                  Step {walkStepIdx + 1} / {lesson.walkthroughSteps.length}
                </span>
              </div>

              {lesson.schedDemo && (
                <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800">
                  <table className="w-full border-collapse text-left font-mono text-xs tabular-nums">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                        <th className="px-3 py-1.5">Process</th>
                        <th className="px-3 py-1.5">AT</th>
                        <th className="px-3 py-1.5">BT</th>
                        {(lesson.schedDemo.opt.alg === 'PP' ||
                          lesson.schedDemo.opt.alg === 'PNP') && (
                          <th className="px-3 py-1.5">Priority</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {lesson.schedDemo.procs.map((p) => (
                        <tr key={p.id}>
                          <td className="px-3 py-1.5 font-bold text-slate-900 dark:text-slate-100">
                            {p.id}
                          </td>
                          <td className="px-3 py-1.5 text-slate-700 dark:text-slate-300">{p.at}</td>
                          <td className="px-3 py-1.5 text-slate-700 dark:text-slate-300">{p.bt}</td>
                          {(lesson.schedDemo?.opt.alg === 'PP' ||
                            lesson.schedDemo?.opt.alg === 'PNP') && (
                            <td className="px-3 py-1.5 text-slate-700 dark:text-slate-300">{p.pr}</td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="space-y-2.5">
                {lesson.walkthroughSteps.slice(0, walkStepIdx + 1).map((st, idx) => {
                  const isCurrent = idx === walkStepIdx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-md border p-3.5 ${
                        st.isAnswer
                          ? 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/40'
                          : isCurrent
                            ? 'border-sky-500 bg-sky-50/70 dark:border-sky-500 dark:bg-sky-950/40'
                            : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                      }`}
                    >
                      <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                        Step {idx + 1} · {st.tag}
                        {st.isAnswer ? ' · Result' : ''}
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                        {st.line}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                        {st.why}
                      </p>
                    </div>
                  );
                })}
              </div>

              {demoResult &&
                lesson.schedDemo &&
                walkStepIdx >= lesson.walkthroughSteps.length - 1 && (
                  <div className="space-y-2 rounded-md border border-emerald-300 bg-emerald-50/40 p-3.5 dark:border-emerald-800 dark:bg-emerald-950/25">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-200">
                      <span className="font-semibold text-emerald-900 dark:text-emerald-300">
                        Final Gantt Chart
                      </span>
                      <span className="font-mono tabular-nums">
                        Avg TAT = {formatNum(demoResult.avg.tat)} · Avg WT ={' '}
                        {formatNum(demoResult.avg.wt)}
                      </span>
                    </div>
                    <GanttChart segments={demoResult.gantt} compact />
                  </div>
                )}

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={walkStepIdx >= lesson.walkthroughSteps.length - 1}
                  onClick={() =>
                    setWalkStepIdx((i) =>
                      Math.min(lesson.walkthroughSteps.length - 1, i + 1)
                    )
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40 dark:hover:bg-sky-500"
                >
                  <span>
                    {walkStepIdx >= lesson.walkthroughSteps.length - 1
                      ? 'All Steps Revealed'
                      : 'Reveal Next Step'}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setWalkStepIdx(lesson.walkthroughSteps.length - 1)}
                  className="shrink-0 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Show All
                </button>
                <button
                  type="button"
                  onClick={() => setWalkStepIdx(0)}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Restart Trace</span>
                </button>
              </div>
            </div>
          )}

          {/* STAGE TYPE 3: INTERACTIVE SIM */}
          {activeStage.kind === 'sim' && (
            <div className="space-y-4">
              <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
                <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                  Interactive Exploration
                </div>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                  Manipulate the Mechanism Before Your Mastery Check
                </h3>
              </div>
              <LessonAnimationPanel lesson={lesson} />
            </div>
          )}

          {/* STAGE TYPE 4: KHAN CHECK YOUR UNDERSTANDING */}
          {activeStage.kind === 'check' && (
            <div className="space-y-5">
              <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Practice Check · {activeStage.questions.length} Question
                  {activeStage.questions.length === 1 ? '' : 's'}
                </div>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                  {activeStage.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                  {activeStage.subtitle}
                </p>
              </div>

              <div className="space-y-5">
                {activeStage.questions.map((q, qIdx) => {
                  const chosen = selectedChoice[q.id];
                  const status = checkedStatus[q.id];
                  const showHint = hintShown[q.id];
                  const showSol = revealedSolution[q.id];
                  const letters = ['A', 'B', 'C', 'D'];

                  return (
                    <div
                      key={q.id}
                      className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold">
                          Question {qIdx + 1} of {activeStage.questions.length} · {q.subtopic}
                        </span>
                        {status === 'correct' && (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Mastered</span>
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                        {q.question}
                      </p>

                      <div className="mt-3 space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isPicked = chosen === optIdx;
                          const isCorrectOption = optIdx === q.correctIndex;
                          const showAsRight =
                            (status === 'correct' || showSol) && isCorrectOption;
                          const showAsWrong = status === 'wrong' && isPicked && !isCorrectOption;

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => {
                                setSelectedChoice((prev) => ({ ...prev, [q.id]: optIdx }));
                                if (status === 'wrong') {
                                  setCheckedStatus((prev) => {
                                    const copy = { ...prev };
                                    delete copy[q.id];
                                    return copy;
                                  });
                                }
                              }}
                              className={`flex w-full items-start gap-2.5 rounded-md border px-3 py-2 text-left text-xs transition-colors sm:text-sm ${
                                showAsRight
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100'
                                  : showAsWrong
                                    ? 'border-red-400 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/40 dark:text-red-100'
                                    : isPicked
                                      ? 'border-sky-600 bg-sky-50 text-sky-950 dark:border-sky-400 dark:bg-sky-950/40 dark:text-sky-100'
                                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700'
                              }`}
                            >
                              <span className="mt-0.5 font-mono text-xs font-bold">
                                {letters[optIdx]}.
                              </span>
                              <span className="flex-1">{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Khan Actions: Check + Use a Hint + Reveal */}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={chosen === undefined}
                          onClick={() => handleCheckQuestion(q)}
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                        >
                          <span>Check</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setHintShown((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                          }
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                        >
                          <HelpCircle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                          <span>{showHint ? 'Hide Hint' : 'Get a Hint'}</span>
                        </button>

                        {status === 'wrong' && !showSol && (
                          <button
                            type="button"
                            onClick={() => handleRevealQuestion(q)}
                            className="shrink-0 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          >
                            Show Explanation
                          </button>
                        )}
                      </div>

                      {showHint && (
                        <div className="mt-3 rounded-md border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs leading-relaxed text-amber-950 dark:border-amber-800/80 dark:bg-amber-950/35 dark:text-amber-200">
                          <strong className="font-semibold">Hint: </strong>
                          {q.hintText}
                        </div>
                      )}

                      {status === 'wrong' && !showSol && (
                        <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-red-700 dark:text-red-400">
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          <span>Not quite — check the hint above and try another option.</span>
                        </div>
                      )}

                      {(status === 'correct' || showSol) && (
                        <div className="mt-3 rounded-md border border-emerald-200 bg-emerald-50/75 px-3 py-2.5 text-xs leading-relaxed text-emerald-950 dark:border-emerald-800/80 dark:bg-emerald-950/35 dark:text-emerald-100">
                          <div className="flex items-center gap-1.5 font-semibold text-emerald-900 dark:text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                            <span>
                              {status === 'correct' ? 'Nice work!' : 'Answer Explanation'}
                            </span>
                          </div>
                          <p className="mt-1">{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Stage Navigation Footer */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={stageIdx === 0}
                onClick={() => goStage(stageIdx - 1)}
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={onSwitchToFullNotes}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>View Full Notes</span>
              </button>
            </div>

            {!isLastStage ? (
              <button
                type="button"
                onClick={() => goStage(stageIdx + 1)}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>Continue: {stages[stageIdx + 1]?.shortLabel}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                {!isReviewed ? (
                  <button
                    type="button"
                    onClick={() => onToggleReviewed(lesson.id)}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Complete &amp; Mark Reviewed</span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Lesson Completed &amp; Reviewed</span>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
