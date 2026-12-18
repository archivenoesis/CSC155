import React, { useState } from 'react';
import { Calculator, Cpu, FlaskConical } from 'lucide-react';
import { SCHED_PRESET_PROBLEMS } from '../data/schedProblems';
import { SchedAlg } from '../types/exam';
import { SchedulingPracticeView } from './SchedulingPracticeView';

export type LabModuleId = 'cpu-scheduling';

interface LabDefinition {
  id: LabModuleId;
  number: string;
  unitLabel: string;
  title: string;
  summary: string;
  algorithmsCount: number;
}

const LAB_MODULES: LabDefinition[] = [
  {
    id: 'cpu-scheduling',
    number: '01',
    unitLabel: 'Topic 3 · Ch. 5 · CPU Scheduling',
    title: 'CPU Scheduling & Formula Drills',
    summary:
      'Interactive Gantt chart builder, CT/TAT/WT/RT solver across FCFS, SJF, SRTF, PNP, PP, and RR, plus Amdahl, burst prediction, fork(), and Little’s Law calculations.',
    algorithmsCount: 6,
  },
];

interface LaboratoryViewProps {
  solvedProblemIds: string[];
  initialAlg?: SchedAlg;
  onMarkProblemSolved: (problemId: string) => void;
}

export const LaboratoryView: React.FC<LaboratoryViewProps> = ({
  solvedProblemIds,
  initialAlg = 'FCFS',
  onMarkProblemSolved,
}) => {
  const [activeLab, setActiveLab] = useState<LabModuleId>('cpu-scheduling');

  const solvedPresetCount = SCHED_PRESET_PROBLEMS.filter((p) =>
    solvedProblemIds.includes(p.id)
  ).length;

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <FlaskConical className="h-4 w-4" />
              <span>Hands-On Systems Labs</span>
            </div>
            <h1 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100">
              Interactive Laboratory
            </h1>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Select a laboratory module below to trace and verify OS algorithms step by step. CPU Scheduling is active now; additional labs for later units can be added here cleanly.
            </p>
          </div>
          <div className="shrink-0 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
            {LAB_MODULES.length} active lab · {solvedPresetCount}/{SCHED_PRESET_PROBLEMS.length} presets solved
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LAB_MODULES.map((lab) => {
            const isSelected = activeLab === lab.id;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => setActiveLab(lab.id)}
                aria-pressed={isSelected}
                className={`flex flex-col justify-between rounded-lg border p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-sky-600 bg-sky-50/70 ring-1 ring-sky-600/20 dark:border-sky-500 dark:bg-sky-950/40 dark:ring-sky-500/20'
                    : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-slate-700 dark:hover:bg-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Cpu className="h-3.5 w-3.5" />
                      Lab {lab.number}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                      {lab.algorithmsCount} algorithms
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {lab.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {lab.summary}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-200/80 pt-2.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  <span>{lab.unitLabel}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-sky-700 dark:text-sky-400">
                    <Calculator className="h-3.5 w-3.5" />
                    {isSelected ? 'Loaded' : 'Open'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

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
