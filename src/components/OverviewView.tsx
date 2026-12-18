import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardCheck,
  FilePenLine,
  FlaskConical,
  GraduationCap,
  ListChecks,
} from 'lucide-react';
import { DIRECT_ANSWER_BANK } from '../data/directAnswerBank';
import { ESSAY_BANK } from '../data/essayBank';
import { GLOSSARY_BANK } from '../data/glossaryBank';
import { LESSONS_BANK } from '../data/lessonsBank';
import { CHAPTER_META, MCQ_BANK } from '../data/mcqBank';
import { TopicId } from '../types/exam';
import { NavSection } from './Header';
import { LabModuleId } from './LaboratoryView';

interface OverviewViewProps {
  reviewedLessonIds: string[];
  mcqStats: { attempted: number; correct: number };
  missedCount: number;
  directStats: { attempted: number; correct: number };
  solvedSchedIds: string[];
  essayDrafts: Record<string, string>;
  onNavigate: (section: NavSection) => void;
  onOpenDirectDrill: () => void;
  onOpenLab: (labId: LabModuleId) => void;
  onOpenLesson: (lessonId: string) => void;
}

const UNIT_45_TOPICS = new Set<TopicId>(['ch8', 'ch9', 'ch10', 'ch11', 'ch12']);

const TOPICS_OVERVIEW: {
  id: TopicId;
  chapters: string;
  focus: string;
  firstLessonId: string;
  labId?: LabModuleId;
}[] = [
  {
    id: 'ch8',
    chapters: 'OSC Ch 8 · Deadlocks (Unit 4)',
    focus:
      'Four necessary deadlock conditions (mutual exclusion, hold and wait, no preemption, circular wait), livelock vs. deadlock, resource-allocation & wait-for graphs, lock ordering, Banker’s safety & resource-request algorithms, detection, and termination/preemption recovery.',
    firstLessonId: 'deadlock-char',
    labId: 'deadlocks',
  },
  {
    id: 'ch9',
    chapters: 'OSC Ch 9 · Main Memory (Unit 5 · Part A)',
    focus:
      'Base/limit hardware protection, compile/load/execution address binding, MMU dynamic relocation, contiguous allocation (first/best/worst fit), 50-percent rule, external vs. internal fragmentation, compaction, paging hardware, TLB hit/miss EAT, hierarchical/hashed/inverted page tables, and swapping.',
    firstLessonId: 'mem-binding-contig',
    labId: 'memory',
  },
  {
    id: 'ch10',
    chapters: 'OSC Ch 10 · Virtual Memory (Unit 5 · Part B)',
    focus:
      'Demand paging, 6-step page-fault handling, effective access time slowdown, copy-on-write & vfork, FIFO & Belady’s anomaly, OPT, LRU & Second-Chance (Clock) enhanced (ref, modify), equal/proportional frame allocation, global vs. local replacement, thrashing, working-set & PFF, and buddy/slab kernel allocators.',
    firstLessonId: 'vm-demand-cow',
    labId: 'virtual-memory',
  },
  {
    id: 'ch11',
    chapters: 'OSC Ch 11 · Mass-Storage Structure (Unit 5 · Part C)',
    focus:
      'HDD geometry (platters/tracks/sectors/cylinders, seek + rotational latency), NAND flash SSDs (FTL, garbage collection, over-provisioning, wear leveling, write amplification, DWPD), FCFS/SCAN/C-SCAN & Linux Deadline/CFQ/NOOP, ECC & formatting, MBR boot blocks, sector sparing/slipping, swap space, NAS/SAN/iSCSI/cloud, and RAID 0/1/4/5/6/0+1/1+0.',
    firstLessonId: 'storage-hw-geom',
    labId: 'storage-raid',
  },
  {
    id: 'ch12',
    chapters: 'OSC Ch 12 · I/O Systems (Unit 5 · Part C)',
    focus:
      'PCIe buses & host/device controllers, memory-mapped I/O & status/control/data registers, polling vs. interrupts (FLIH/SLIH, maskable/nonmaskable), DMA & DVMA, block/char/socket interfaces, select() & vectored scatter-gather I/O, nonblocking vs. async I/O, double buffering & copy semantics, caching vs. spooling, STREAMS, and power collapse/wakelocks.',
    firstLessonId: 'io-hardware-app',
    labId: 'storage-raid',
  },
  {
    id: 'ch1',
    chapters: 'OSC Ch 1 · Introduction (Unit 1)',
    focus:
      'User vs. system views, hardware interrupts vs. traps, Intel interrupt vectors, storage hierarchy & cache coherency, DMA, SMP/NUMA/clustering, dual-mode (0/1) & timer, virtualization, kernel data structures, and FOSS.',
    firstLessonId: 'os-intro',
  },
  {
    id: 'ch2',
    chapters: 'OSC Ch 2 · OS Structures (Unit 1)',
    focus:
      'OS services, API vs. system call, 3 parameter-passing methods, 6 syscall categories, linkers/loaders, monolithic/layered/microkernel/LKM/hybrid kernels, UEFI/GRUB/systemd boot, core dumps, /proc, and eBPF.',
    firstLessonId: 'os-structures',
  },
  {
    id: 'ch3',
    chapters: 'OSC Ch 3 · Processes (Unit 2)',
    focus:
      'Process memory layout (text/data/heap/stack), PCB, 5-state lifecycle & context switches, fork()/exec()/wait()/exit(), zombie vs. orphan, Android & Chrome process models, shared memory circular buffer, pipes, sockets & RPC.',
    firstLessonId: 'proc-concepts',
  },
  {
    id: 'ch4',
    chapters: 'OSC Ch 4 · Threads & Concurrency (Unit 2)',
    focus:
      'Per-thread private vs. shared state, concurrency vs. parallelism, Amdahl’s Law, Many-to-One/One-to-One/Many-to-Many mappings, Pthreads/Windows/Java APIs, thread pools/Fork-Join/OpenMP/GCD, fork() in threads, cancellation, TLS & clone().',
    firstLessonId: 'threads-models',
  },
  {
    id: 'ch5',
    chapters: 'OSC Ch 5 · CPU Scheduling (Unit 3)',
    focus:
      'CPU–I/O bursts, dispatcher latency, FCFS & convoy effect, SJF/SRTF & exponential burst averaging, Priority & aging, Round Robin & context-switch overhead, MLQ/MLFQ, PCS/SCS, affinity, RM/EDF, Linux CFS, and Little’s Law.',
    firstLessonId: 'sched-basics',
    labId: 'cpu-scheduling',
  },
  {
    id: 'ch6',
    chapters: 'OSC Ch 6 · Synchronization Tools (Unit 2)',
    focus:
      'Race conditions, critical-section problem (mutual exclusion, progress, bounded waiting), Peterson reordering, memory barriers, test_and_set & CAS, atomic variables, mutex spinlocks, counting/binary semaphores, monitors, condition variables, and priority inheritance.',
    firstLessonId: 'sync-tools',
  },
  {
    id: 'ch7',
    chapters: 'OSC Ch 7 · Synchronization Examples (Unit 2)',
    focus:
      'Bounded-Buffer (mutex/empty/full & wait ordering), First vs. Second Readers–Writers, Dining Philosophers deadlock & monitor solution, Windows dispatcher objects, Linux spinlocks & seqlocks, POSIX named/unnamed semaphores & condvars, Java synchronized & ReentrantLock, and STM/HTM.',
    firstLessonId: 'sync-classic',
  },
];

export const OverviewView: React.FC<OverviewViewProps> = ({
  reviewedLessonIds,
  mcqStats,
  missedCount,
  directStats,
  solvedSchedIds,
  essayDrafts,
  onNavigate,
  onOpenDirectDrill,
  onOpenLab,
  onOpenLesson,
}) => {
  const [blueprintScope, setBlueprintScope] = useState<'u45' | 'all'>('u45');

  const accuracy =
    mcqStats.attempted > 0
      ? Math.round((mcqStats.correct / mcqStats.attempted) * 100)
      : 0;

  const u45Lessons = LESSONS_BANK.filter((l) => UNIT_45_TOPICS.has(l.topic));
  const u45Reviewed = u45Lessons.filter((l) => reviewedLessonIds.includes(l.id)).length;
  const u45McqCount = MCQ_BANK.filter((q) => UNIT_45_TOPICS.has(q.topic)).length;
  const u45DirectCount = DIRECT_ANSWER_BANK.filter((q) => UNIT_45_TOPICS.has(q.topic)).length;
  const u45Essays = ESSAY_BANK.filter((e) => UNIT_45_TOPICS.has(e.topic));
  const u45Drafted = u45Essays.filter((e) => (essayDrafts[e.id] || '').trim().length > 0).length;

  const visibleBlueprint =
    blueprintScope === 'u45'
      ? TOPICS_OVERVIEW.filter((t) => UNIT_45_TOPICS.has(t.id))
      : TOPICS_OVERVIEW;

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-crimson-700 dark:text-crimson-400">
          Units 4 &amp; 5 Focus · OSC Chapters 8–12 (Deadlocks, Memory, Virtual Memory, Storage &amp; I/O)
        </p>
        <div className="mt-2 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              Units 4 &amp; 5 Mastery &amp; Problem-Solving Lab
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Focused exam preparation for OSC Chapters 8–12 with interactive Banker&rsquo;s
              Algorithm, RAG cycle diagnosis, First/Best/Worst-Fit allocation, Paging translation,
              Page Replacement (FIFO/OPT/LRU), Disk Scheduling, and RAID labs. Earlier Units 1–3
              remain available via chapter filters.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('laboratory')}
              className="inline-flex items-center gap-2 rounded-md border border-crimson-300 bg-crimson-50 px-4 py-2 text-sm font-semibold text-crimson-900 hover:bg-crimson-100 dark:border-crimson-800 dark:bg-crimson-950/50 dark:text-crimson-200 dark:hover:bg-crimson-900/60"
            >
              <FlaskConical className="h-4 w-4" />
              <span>Units 4–5 Problem Lab</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('lessons')}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Study Lessons</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mock')}
              className="inline-flex items-center gap-2 rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>Units 4–5 Mock Exam</span>
            </button>
          </div>
        </div>

        {/* Readiness Strip */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Units 4–5 Lessons Reviewed
            </div>
            <div className="mt-1 flex items-baseline justify-between tabular-nums">
              <span className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {u45Reviewed}/{u45Lessons.length}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {reviewedLessonIds.length}/{LESSONS_BANK.length} total Ch. 1–12
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Units 4–5 Question Bank
            </div>
            <div className="mt-1 flex items-baseline justify-between tabular-nums">
              <span className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {mcqStats.attempted > 0 ? `${accuracy}%` : `${u45McqCount + u45DirectCount} Qs`}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {mcqStats.attempted} MCQs ({missedCount} missed) · {directStats.attempted}/
                {DIRECT_ANSWER_BANK.length} direct
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Problem-Solving Drills Solved
            </div>
            <div className="mt-1 flex items-baseline justify-between tabular-nums">
              <span className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {solvedSchedIds.length}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Deadlocks · Mem · VM · Disk · CPU
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Units 4–5 Essay Prompts
            </div>
            <div className="mt-1 flex items-baseline justify-between tabular-nums">
              <span className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {u45Drafted}/{u45Essays.length}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {ESSAY_BANK.length} total Ch. 1–12
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Launch: Units 4 & 5 Problem-Solving Labs */}
      <section className="rounded-lg border border-crimson-200 bg-crimson-50/40 p-5 dark:border-crimson-900/60 dark:bg-crimson-950/15">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-crimson-700 dark:text-crimson-300">
              Laboratory · Units 4 &amp; 5 Quantitative &amp; Trace Solvers
            </div>
            <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Jump Directly Into Problem-Solving Practice
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenLab('cpu-scheduling')}
            className="text-xs font-semibold text-sky-700 hover:underline dark:text-sky-400"
          >
            Need Unit 3 CPU Scheduling Lab? Open Lab 05 →
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              id: 'deadlocks' as LabModuleId,
              unit: 'Unit 4 · Ch. 8',
              title: "Banker's, Detection & RAG",
              detail: 'Need = Max − Alloc, Safety trace, Request checks, §8.7.2 detection, RAG cycles.',
            },
            {
              id: 'memory' as LabModuleId,
              unit: 'Unit 5 Part A · Ch. 9',
              title: 'Contiguous Fit & Paging',
              detail: 'First/Best/Worst-Fit tables, (p, d) → physical translation & TLB EAT.',
            },
            {
              id: 'virtual-memory' as LabModuleId,
              unit: 'Unit 5 Part B · Ch. 10',
              title: 'Page Replacement & EAT',
              detail: "FIFO, OPT, LRU grids, Belady's 3 vs. 4 frames, Demand Paging EAT & allocation.",
            },
            {
              id: 'storage-raid' as LabModuleId,
              unit: 'Unit 5 Part C · Ch. 11–12',
              title: 'Disk Scheduling & RAID',
              detail: 'FCFS, SCAN, C-SCAN movement & trajectory SVG, RAID fault tester & MTBF/MTTDL.',
            },
          ].map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onOpenLab(card.id)}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 text-left transition-colors hover:border-crimson-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-crimson-500"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-crimson-700 dark:text-crimson-400">
                  {card.unit}
                </div>
                <div className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {card.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {card.detail}
                </p>
              </div>
              <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-crimson-700 dark:text-crimson-300">
                <span>Solve Problems</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Learning & Exam Modules */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex min-w-0 flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <GraduationCap className="h-4 w-4" />
              <span>Learn · Units 4–5 First</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {u45Lessons.length} Core Lessons ({LESSONS_BANK.length} Total)
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Plain-English explanations, diagrams, and interactive traces starting in Unit 4
              (Ch. 8) and Unit 5 (Ch. 9–12), with full Ch. 1–7 access.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('lessons')}
            className="mt-5 inline-flex items-center justify-between rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 hover:border-slate-400 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <span>Open Unit 4–5 Lessons</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex min-w-0 flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <ListChecks className="h-4 w-4" />
              <span>Exam · Concepts</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {u45McqCount} Concept + {u45DirectCount} Direct IDs
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Quizzes open pre-scoped to Chapters 8–12 ({u45McqCount + u45DirectCount} Units 4–5
              questions), with one-click switching to All 12 chapters.
            </p>
          </div>
          <div className="mt-5 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center justify-between rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 hover:border-slate-400 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <span>Start Units 4–5 Quiz</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onOpenDirectDrill}
              className="inline-flex items-center justify-between rounded-md border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-sky-700 hover:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-sky-400"
            >
              <span>Direct ID Drills ({u45DirectCount} U4–5 / {DIRECT_ANSWER_BANK.length} all)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <Calculator className="h-4 w-4" />
              <span>Exam · Laboratory</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              5 Interactive OS Labs
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              4 problem-solving labs dedicated to Units 4 &amp; 5 (Banker&rsquo;s, Contiguous Fit,
              Paging, Page Replacement, Disk Scheduling, RAID) plus CPU Scheduling.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('laboratory')}
            className="mt-5 inline-flex items-center justify-between rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 hover:border-slate-400 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <span>Open Full Laboratory</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex min-w-0 flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <FilePenLine className="h-4 w-4" />
              <span>Exam · Essays</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {u45Essays.length} Units 4–5 Essays ({ESSAY_BANK.length} Total)
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Draft written responses for Deadlock Avoidance vs. Detection, Paging/TLB, Replacement,
              RAID, and I/O DMA with self-check rubrics.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('essay')}
            className="mt-5 inline-flex items-center justify-between rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 hover:border-slate-400 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <span>Open Essay Prompts</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Syllabus Map */}
      <section className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Exam Coverage Blueprint
            </h2>
            <div className="inline-flex rounded-md border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setBlueprintScope('u45')}
                className={`rounded px-2.5 py-1 transition-colors ${
                  blueprintScope === 'u45'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Units 4–5 Focus (Ch. 8–12)
              </button>
              <button
                type="button"
                onClick={() => setBlueprintScope('all')}
                className={`rounded px-2.5 py-1 transition-colors ${
                  blueprintScope === 'all'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                All Units 1–5 (Ch. 1–12)
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('quicksheet')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Quick Sheet ({GLOSSARY_BANK.length})</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('formulas')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>View Formula Sheet</span>
            </button>
          </div>
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {visibleBlueprint.map((item) => {
            const mcqCount = MCQ_BANK.filter((q) => q.topic === item.id).length;
            const lessonCount = LESSONS_BANK.filter((l) => l.topic === item.id).length;
            const meta = CHAPTER_META[item.id];
            const isU45 = UNIT_45_TOPICS.has(item.id);
            return (
              <div
                key={item.id}
                className={`grid gap-2 px-5 py-3.5 sm:grid-cols-12 sm:items-start ${
                  isU45 ? 'bg-crimson-50/35 dark:bg-crimson-950/15' : ''
                }`}
              >
                <div className="min-w-0 sm:col-span-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-wider ${
                        isU45
                          ? 'text-crimson-700 dark:text-crimson-300'
                          : 'text-sky-700 dark:text-sky-400'
                      }`}
                    >
                      {meta.unitShort} · {meta.unitTitle}
                    </span>
                  </div>
                  <div className="mt-0.5 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                    {meta.chapterTitle}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.chapters} · {lessonCount} lessons · {mcqCount} MCQs
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-3 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(item.firstLessonId)}
                      className="text-sky-700 hover:underline dark:text-sky-400"
                    >
                      Read Lesson →
                    </button>
                    {item.labId && (
                      <button
                        type="button"
                        onClick={() => onOpenLab(item.labId!)}
                        className="text-crimson-700 hover:underline dark:text-crimson-300"
                      >
                        Open Lab →
                      </button>
                    )}
                  </div>
                </div>
                <p className="min-w-0 text-sm leading-relaxed text-slate-600 sm:col-span-8 dark:text-slate-300">
                  {item.focus}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
