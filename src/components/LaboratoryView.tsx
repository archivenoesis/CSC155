import React, { useEffect, useMemo, useState } from 'react';
import {
  Calculator,
  Cpu,
  FlaskConical,
  HardDrive,
  Layers,
  Lock,
  MemoryStick,
} from 'lucide-react';
import { SCHED_PRESET_PROBLEMS } from '../data/schedProblems';
import {
  BANKER_PRESET_PROBLEMS,
  CH9_CALC_DRILLS,
  CH10_CALC_DRILLS,
  CH11_12_CALC_DRILLS,
  CONTIGUOUS_PRESETS,
  DISK_SCHED_PRESETS,
  PAGE_REPLACE_PRESETS,
  PAGING_PRESETS,
  RAG_DRILL_PROBLEMS,
} from '../data/unit45Problems';
import { SchedAlg } from '../types/exam';
import { DeadlockLabView } from './labs/DeadlockLabView';
import { MemoryLabView } from './labs/MemoryLabView';
import { StorageIoLabView } from './labs/StorageIoLabView';
import { VirtualMemoryLabView } from './labs/VirtualMemoryLabView';
import { SchedulingPracticeView } from './SchedulingPracticeView';

export type LabModuleId =
  | 'deadlocks'
  | 'memory'
  | 'virtual-memory'
  | 'storage-raid'
  | 'cpu-scheduling';

interface LabDefinition {
  id: LabModuleId;
  number: string;
  unitLabel: string;
  title: string;
  summary: string;
  metaLabel: string;
  isUnit45: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

const LAB_MODULES: LabDefinition[] = [
  {
    id: 'deadlocks',
    number: '01',
    unitLabel: 'Unit 4 · Ch. 8 · Deadlocks',
    title: "Banker's, Detection & RAG",
    summary:
      "Interactive Need matrix & Banker's Safety / Resource-Request solver, §8.7.2 deadlock detection, and Resource-Allocation Graph cycle drills.",
    metaLabel: `${BANKER_PRESET_PROBLEMS.length + RAG_DRILL_PROBLEMS.length} presets + generator`,
    isUnit45: true,
    icon: Lock,
  },
  {
    id: 'memory',
    number: '02',
    unitLabel: 'Unit 5 Part A · Ch. 9 · Memory',
    title: 'Contiguous Fit, Paging & TLB',
    summary:
      'First / Best / Worst-Fit hole allocator, logical (p, d) → physical frame translator, and TLB Effective Access Time & Inverted PT drills.',
    metaLabel: `${CONTIGUOUS_PRESETS.length + PAGING_PRESETS.length + CH9_CALC_DRILLS.length} drills + custom`,
    isUnit45: true,
    icon: MemoryStick,
  },
  {
    id: 'virtual-memory',
    number: '03',
    unitLabel: 'Unit 5 Part B · Ch. 10 · Virtual Memory',
    title: 'Page Replacement & EAT',
    summary:
      "Interactive FIFO, OPT, and LRU frame trace & PF/Hit solver (including Belady's anomaly), plus Demand-Paging EAT & allocation drills.",
    metaLabel: `${PAGE_REPLACE_PRESETS.length + CH10_CALC_DRILLS.length} drills + custom`,
    isUnit45: true,
    icon: Layers,
  },
  {
    id: 'storage-raid',
    number: '04',
    unitLabel: 'Unit 5 Part C · Ch. 11–12 · Storage & I/O',
    title: 'Disk Scheduling & RAID',
    summary:
      'FCFS, SCAN, and C-SCAN head-movement solver with SVG trajectory plot, live RAID 0–1+0 failure tester, and MTBF / MTTDL / striping drills.',
    metaLabel: `${DISK_SCHED_PRESETS.length + CH11_12_CALC_DRILLS.length} drills + RAID`,
    isUnit45: true,
    icon: HardDrive,
  },
  {
    id: 'cpu-scheduling',
    number: '05',
    unitLabel: 'Unit 3 · Ch. 5 · CPU Scheduling',
    title: 'CPU Scheduling & Unit 3 Drills',
    summary:
      'Interactive Gantt builder and CT/TAT/WT/RT solver across FCFS, SJF, SRTF, PNP, PP, and RR, plus Amdahl, burst prediction, and Little’s Law.',
    metaLabel: `${SCHED_PRESET_PROBLEMS.length} presets · 6 algs`,
    isUnit45: false,
    icon: Cpu,
  },
];

interface LaboratoryViewProps {
  solvedProblemIds: string[];
  initialLab?: LabModuleId;
  initialAlg?: SchedAlg;
  onMarkProblemSolved: (problemId: string) => void;
}

export const LaboratoryView: React.FC<LaboratoryViewProps> = ({
  solvedProblemIds,
  initialLab = 'deadlocks',
  initialAlg = 'FCFS',
  onMarkProblemSolved,
}) => {
  const [activeLab, setActiveLab] = useState<LabModuleId>(initialLab);

  useEffect(() => {
    setActiveLab(initialLab);
  }, [initialLab]);

  const unit45SolvedCount = useMemo(() => {
    const u45Prefixes = [
      'banker-',
      'detect-',
      'rag-',
      'contig-',
      'paging-',
      'vm-',
      'disk-',
      'u5-',
    ];
    return solvedProblemIds.filter((id) =>
      u45Prefixes.some((prefix) => id.startsWith(prefix))
    ).length;
  }, [solvedProblemIds]);

  const schedSolvedCount = SCHED_PRESET_PROBLEMS.filter((p) =>
    solvedProblemIds.includes(p.id)
  ).length;

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-crimson-700 dark:text-crimson-400">
              <FlaskConical className="h-4 w-4" />
              <span>Units 4 &amp; 5 Problem-Solving Laboratory (+ Unit 3 CPU)</span>
            </div>
            <h1 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100">
              Interactive Problem-Solving Laboratory
            </h1>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Practice quantitative traces and step-by-step problem solving across Unit 4 Deadlocks,
              Unit 5 Memory / Page Replacement / Disk Scheduling / RAID, and Unit 3 CPU Scheduling.
            </p>
          </div>
          <div className="shrink-0 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
            Units 4–5 solved: {unit45SolvedCount} · CPU solved: {schedSolvedCount}/
            {SCHED_PRESET_PROBLEMS.length}
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {LAB_MODULES.map((lab) => {
            const isSelected = activeLab === lab.id;
            const Icon = lab.icon;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => setActiveLab(lab.id)}
                aria-pressed={isSelected}
                className={`flex flex-col justify-between rounded-lg border p-3.5 text-left transition-colors ${
                  isSelected
                    ? lab.isUnit45
                      ? 'border-crimson-600 bg-crimson-50/70 ring-1 ring-crimson-600/20 dark:border-crimson-500 dark:bg-crimson-950/35 dark:ring-crimson-500/20'
                      : 'border-sky-600 bg-sky-50/70 ring-1 ring-sky-600/20 dark:border-sky-500 dark:bg-sky-950/40 dark:ring-sky-500/20'
                    : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-slate-700 dark:hover:bg-slate-900'
                }`}
              >
                <div>
                  <div
                    className={`flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider ${
                      lab.isUnit45
                        ? 'text-crimson-700 dark:text-crimson-400'
                        : 'text-sky-700 dark:text-sky-400'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1">
                      <Icon className="h-3.5 w-3.5" />
                      Lab {lab.number}
                    </span>
                    <span className="font-mono text-[10px] tabular-nums text-slate-500 dark:text-slate-400">
                      {lab.metaLabel}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                    {lab.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {lab.summary}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-200/80 pt-2 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  <span className="truncate">{lab.unitLabel}</span>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 font-semibold ${
                      lab.isUnit45
                        ? 'text-crimson-700 dark:text-crimson-400'
                        : 'text-sky-700 dark:text-sky-400'
                    }`}
                  >
                    <Calculator className="h-3 w-3" />
                    {isSelected ? 'Open' : 'Load'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {activeLab === 'deadlocks' && (
        <DeadlockLabView
          solvedProblemIds={solvedProblemIds}
          onMarkProblemSolved={onMarkProblemSolved}
        />
      )}

      {activeLab === 'memory' && (
        <MemoryLabView
          solvedProblemIds={solvedProblemIds}
          onMarkProblemSolved={onMarkProblemSolved}
        />
      )}

      {activeLab === 'virtual-memory' && (
        <VirtualMemoryLabView
          solvedProblemIds={solvedProblemIds}
          onMarkProblemSolved={onMarkProblemSolved}
        />
      )}

      {activeLab === 'storage-raid' && (
        <StorageIoLabView
          solvedProblemIds={solvedProblemIds}
          onMarkProblemSolved={onMarkProblemSolved}
        />
      )}

      {activeLab === 'cpu-scheduling' && (
        <SchedulingPracticeView
          solvedProblemIds={solvedProblemIds}
          initialAlg={initialAlg}
          onMarkProblemSolved={onMarkProblemSolved}
        />
      )}
    </div>
  );
};
