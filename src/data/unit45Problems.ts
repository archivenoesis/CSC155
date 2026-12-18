import { BankerProblem } from '../lib/unit45Solvers';

/* -------------------------------------------------------------------------- */
/* Unit 4 (Ch. 8) — Banker's Safety, Resource-Request & Detection Presets     */
/* -------------------------------------------------------------------------- */

export const BANKER_PRESET_PROBLEMS: BankerProblem[] = [
  {
    id: 'banker-osc-8633-safe',
    mode: 'safety',
    title: 'OSC §8.6.3.3 Classic 5-Thread Safety Check',
    sourceNote: 'Silberschatz OSC §8.6.3.3 (T0..T4, Resources A=10, B=5, C=7)',
    focusTip: 'Compute Need = Max − Allocation first, then scan T0..T4 for Need_i ≤ Work.',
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
    id: 'banker-osc-t1-req',
    mode: 'request',
    title: 'OSC §8.6.3.3: T1 Requests (1, 0, 2)',
    sourceNote: 'Silberschatz OSC §8.6.3.3 Resource-Request Example',
    focusTip: 'Check Request1 ≤ Need1 and Request1 ≤ Available, update Work, then find safe sequence.',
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
    request: { threadIdx: 1, vector: [1, 0, 2] },
  },
  {
    id: 'banker-osc-t0-unsafe',
    mode: 'request',
    title: 'After T1 Grant: T0 Requests (0, 2, 0)',
    sourceNote: 'Silberschatz OSC §8.6.3.3 — Unsafe Request Rejection',
    focusTip: 'Even though (0,2,0) ≤ Available (2,3,0), check if ANY remaining thread can satisfy Need with (2,1,0).',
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
    request: { threadIdx: 0, vector: [0, 2, 0] },
  },
  {
    id: 'banker-osc-t4-wait',
    mode: 'request',
    title: 'After T1 Grant: T4 Requests (3, 3, 0)',
    sourceNote: 'Silberschatz OSC §8.6.3.3 — Insufficient Available Wait',
    focusTip: 'Step 2 of Resource-Request checks Request4 ≤ Available BEFORE running Safety.',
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
    request: { threadIdx: 4, vector: [3, 3, 0] },
  },
  {
    id: 'banker-ex83-4res',
    mode: 'request',
    title: 'OSC Exercise 8.3 (4 Resources A, B, C, D)',
    sourceNote: 'Silberschatz OSC Ch. 8 Practice Exercise (Unit 4 Slide 31)',
    focusTip: 'Verify Need = Max − Alloc across all 4 columns, then evaluate Request1 = (0, 4, 2, 0).',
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
    request: { threadIdx: 1, vector: [0, 4, 2, 0] },
  },
  {
    id: 'banker-12tapes-t0',
    mode: 'safety',
    title: 'Unit 4 Slide 21: 12 Tape Drives at t0 (Safe)',
    sourceNote: 'OSC §8.6.1 Safe State Demonstration (Total = 12, Free = 3)',
    focusTip: 'T1 needs 2 (Free=3 ≥ 2), returns 2 → Free=5, then T0 needs 5, then T2 needs 7.',
    resources: ['Tape'],
    avail: [3],
    alloc: [[5], [2], [2]],
    maxOrReq: [[10], [4], [9]],
  },
  {
    id: 'banker-12tapes-t1-unsafe',
    mode: 'safety',
    title: 'Unit 4 Slide 22: 12 Tape Drives at t1 (Unsafe)',
    sourceNote: 'OSC §8.6.1 — T2 acquires 1 more tape drive (Free = 2)',
    focusTip: 'Only T1 can finish initially (Need=2), raising Work to 4 — short of T0 Need=5 and T2 Need=6!',
    resources: ['Tape'],
    avail: [2],
    alloc: [[5], [2], [3]],
    maxOrReq: [[10], [4], [9]],
  },
  {
    id: 'detect-osc-872-free',
    mode: 'detect',
    title: 'OSC §8.7.2 Detection: Snapshot Before T2 Request',
    sourceNote: 'Unit 4 Slide 28 — No Deadlock Detected',
    focusTip: 'In detection, check current Request_i (not Max − Alloc) against Work.',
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
      [0, 0, 0],
      [1, 0, 0],
      [0, 0, 2],
    ],
  },
  {
    id: 'detect-osc-872-deadlock',
    mode: 'detect',
    title: 'OSC §8.7.2 Detection: T2 Requests +1 Instance of C',
    sourceNote: 'Unit 4 Slide 29 — Deadlock {T1, T2, T3, T4}',
    focusTip: 'T0 completes and releases (0,1,0), which cannot satisfy T1..T4.',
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

/* -------------------------------------------------------------------------- */
/* Unit 4 (Ch. 8) — Resource-Allocation Graph (RAG) Diagnosis Drills          */
/* -------------------------------------------------------------------------- */

export interface RagDrillProblem {
  id: string;
  title: string;
  sourceNote: string;
  singleInstance: boolean;
  hasCycle: boolean;
  verdict: 'deadlocked' | 'safe';
  nodes: {
    threads: { id: string; x: number; y: number }[];
    resources: { id: string; x: number; y: number; instances: number }[];
  };
  /** Assignment: resource -> thread; Request: thread -> resource */
  edges: { from: string; to: string; kind: 'assign' | 'request' }[];
  explanation: string;
}

export const RAG_DRILL_PROBLEMS: RagDrillProblem[] = [
  {
    id: 'rag-fig84-nocycle',
    title: 'OSC Fig. 8.4 — Multi-Resource RAG (No Cycle)',
    sourceNote: 'Unit 4 Slide 11 · §8.3.2',
    singleInstance: false,
    hasCycle: false,
    verdict: 'safe',
    nodes: {
      threads: [
        { id: 'T1', x: 100, y: 70 },
        { id: 'T2', x: 250, y: 70 },
        { id: 'T3', x: 400, y: 70 },
      ],
      resources: [
        { id: 'R1', x: 100, y: 175, instances: 1 },
        { id: 'R2', x: 250, y: 175, instances: 2 },
        { id: 'R3', x: 400, y: 175, instances: 1 },
      ],
    },
    edges: [
      { from: 'R1', to: 'T2', kind: 'assign' },
      { from: 'T1', to: 'R1', kind: 'request' },
      { from: 'R2', to: 'T1', kind: 'assign' },
      { from: 'R2', to: 'T2', kind: 'assign' },
      { from: 'T2', to: 'R3', kind: 'request' },
      { from: 'R3', to: 'T3', kind: 'assign' },
    ],
    explanation:
      'Because there is no cycle anywhere in the RAG, no deadlock can exist: T3 holds R3 without waiting, finishes, frees R3 for T2, which frees R1/R2 for T1.',
  },
  {
    id: 'rag-fig85-deadlock',
    title: 'OSC Fig. 8.5 — RAG With Two Interlocking Cycles',
    sourceNote: 'Unit 4 Slide 12 · §8.3.2',
    singleInstance: false,
    hasCycle: true,
    verdict: 'deadlocked',
    nodes: {
      threads: [
        { id: 'T1', x: 100, y: 70 },
        { id: 'T2', x: 250, y: 70 },
        { id: 'T3', x: 400, y: 70 },
      ],
      resources: [
        { id: 'R1', x: 100, y: 175, instances: 1 },
        { id: 'R2', x: 250, y: 175, instances: 2 },
        { id: 'R3', x: 400, y: 175, instances: 1 },
      ],
    },
    edges: [
      { from: 'T1', to: 'R1', kind: 'request' },
      { from: 'R1', to: 'T2', kind: 'assign' },
      { from: 'T2', to: 'R3', kind: 'request' },
      { from: 'R3', to: 'T3', kind: 'assign' },
      { from: 'T3', to: 'R2', kind: 'request' },
      { from: 'R2', to: 'T1', kind: 'assign' },
      { from: 'R2', to: 'T2', kind: 'assign' },
    ],
    explanation:
      'Two cycles exist (T1→R1→T2→R3→T3→R2→T1 and T2→R3→T3→R2→T2), and all instances of R1, R2, R3 are held inside the blocked set {T1, T2, T3}. Deadlock exists.',
  },
  {
    id: 'rag-fig86-cycle-safe',
    title: 'OSC Fig. 8.6 — Cycle With Multi-Instance Rescue (T2, T4 Free)',
    sourceNote: 'Unit 4 Slide 13 · Crucial Multi-Instance Trap!',
    singleInstance: false,
    hasCycle: true,
    verdict: 'safe',
    nodes: {
      threads: [
        { id: 'T1', x: 95, y: 75 },
        { id: 'T2', x: 215, y: 50 },
        { id: 'T3', x: 335, y: 75 },
        { id: 'T4', x: 430, y: 175 },
      ],
      resources: [
        { id: 'R1', x: 215, y: 175, instances: 2 },
        { id: 'R2', x: 335, y: 175, instances: 2 },
      ],
    },
    edges: [
      { from: 'T1', to: 'R1', kind: 'request' },
      { from: 'R1', to: 'T2', kind: 'assign' },
      { from: 'R1', to: 'T3', kind: 'assign' },
      { from: 'T3', to: 'R2', kind: 'request' },
      { from: 'R2', to: 'T1', kind: 'assign' },
      { from: 'R2', to: 'T4', kind: 'assign' },
    ],
    explanation:
      'Although T1→R1→T3→R2→T1 forms a cycle, R1 and R2 each have 2 instances. T2 (holding R1) and T4 (holding R2) are NOT waiting on anything—when T4 finishes and releases R2, T3 gets R2 and breaks the cycle!',
  },
  {
    id: 'rag-single-cycle',
    title: 'Single-Instance 3-Thread Mutual Cycle',
    sourceNote: 'OSC §8.3.2 & Wait-For Graph Theorem',
    singleInstance: true,
    hasCycle: true,
    verdict: 'deadlocked',
    nodes: {
      threads: [
        { id: 'T1', x: 100, y: 70 },
        { id: 'T2', x: 250, y: 70 },
        { id: 'T3', x: 400, y: 70 },
      ],
      resources: [
        { id: 'R1', x: 100, y: 175, instances: 1 },
        { id: 'R2', x: 250, y: 175, instances: 1 },
        { id: 'R3', x: 400, y: 175, instances: 1 },
      ],
    },
    edges: [
      { from: 'R1', to: 'T1', kind: 'assign' },
      { from: 'T1', to: 'R2', kind: 'request' },
      { from: 'R2', to: 'T2', kind: 'assign' },
      { from: 'T2', to: 'R3', kind: 'request' },
      { from: 'R3', to: 'T3', kind: 'assign' },
      { from: 'T3', to: 'R1', kind: 'request' },
    ],
    explanation:
      'Every resource has exactly 1 instance, and T1→R2→T2→R3→T3→R1→T1 forms a cycle. For single-instance resources, a cycle is both necessary AND sufficient for deadlock.',
  },
];

/* -------------------------------------------------------------------------- */
/* Unit 5 Part A (Ch. 9) — Contiguous Allocation & Paging Presets             */
/* -------------------------------------------------------------------------- */

export interface ContiguousPresetProblem {
  id: string;
  title: string;
  sourceNote: string;
  holes: number[];
  requests: number[];
  unit: 'KB';
}

export const CONTIGUOUS_PRESETS: ContiguousPresetProblem[] = [
  {
    id: 'contig-osc-92',
    title: 'OSC §9.2 Classic Comparison (Best-Fit Wins)',
    sourceNote: 'Silberschatz OSC Ch. 9 · Unit 5 Part A Slides',
    holes: [100, 500, 200, 300, 600],
    requests: [212, 417, 112, 426],
    unit: 'KB',
  },
  {
    id: 'contig-unit5-p1',
    title: 'Unit 5 Practice #1 (Slide 14)',
    sourceNote: 'CSC155 Unit 5 Slides — Practice Problem #1',
    holes: [300, 600, 350, 200, 750, 125],
    requests: [115, 500, 358, 200, 375],
    unit: 'KB',
  },
  {
    id: 'contig-tight-fit',
    title: 'Tight External Fragmentation Stress Test',
    sourceNote: 'Ch. 9 External Fragmentation Drill',
    holes: [250, 150, 450, 350, 120],
    requests: [140, 240, 320, 110, 125],
    unit: 'KB',
  },
];

export interface PagingPresetProblem {
  id: string;
  title: string;
  sourceNote: string;
  pageSizeBytes: number;
  pageTable: Record<number, number>;
  addresses: number[];
}

export const PAGING_PRESETS: PagingPresetProblem[] = [
  {
    id: 'paging-osc-fig910',
    title: 'OSC Fig. 9.10 Tiny Memory (32-B RAM, 4-B Pages)',
    sourceNote: 'Silberschatz OSC Ch. 9 Fig. 9.10 (Unit 5 Slide 19)',
    pageSizeBytes: 4,
    pageTable: { 0: 5, 1: 6, 2: 1, 3: 2 },
    addresses: [0, 3, 4, 13],
  },
  {
    id: 'paging-unit5-p2',
    title: 'Unit 5 Practice #2 (1-KB = 1024-B Pages)',
    sourceNote: 'CSC155 Unit 5 Slides — Practice Problem #2',
    pageSizeBytes: 1024,
    pageTable: { 3: 7, 16: 4, 41: 12 },
    addresses: [3085, 42095, 16399],
  },
  {
    id: 'paging-4kb-standard',
    title: '4-KB Standard Page Translation (4096-B Pages)',
    sourceNote: '32-bit x86 / ARM Page Mapping Drill',
    pageSizeBytes: 4096,
    pageTable: { 0: 9, 1: 4, 2: 14, 3: 2, 5: 11 },
    addresses: [1024, 8192, 12500, 21000],
  },
];

/* -------------------------------------------------------------------------- */
/* Unit 5 Part B (Ch. 10) — Page Replacement Presets                          */
/* -------------------------------------------------------------------------- */

export interface PageReplacePreset {
  id: string;
  title: string;
  sourceNote: string;
  refs: number[];
  frames: number;
}

export const PAGE_REPLACE_PRESETS: PageReplacePreset[] = [
  {
    id: 'vm-osc-104',
    title: 'OSC §10.4 Canonical 20-Reference Trace (3 Frames)',
    sourceNote: 'Silberschatz OSC Ch. 10 (FIFO=15, OPT=9, LRU=12)',
    refs: [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1],
    frames: 3,
  },
  {
    id: 'vm-unit5-p4',
    title: 'Unit 5 Practice #4 (Slide 28 · 3 Frames)',
    sourceNote: 'CSC155 Unit 5 Slides — Practice Problem #4 (FIFO=16, OPT=11, LRU=15)',
    refs: [1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6],
    frames: 3,
  },
  {
    id: 'vm-belady-3',
    title: "Belady's Anomaly String (3 Frames → FIFO = 9)",
    sourceNote: 'OSC Fig. 10.11 (Compare against 4 frames = 10)',
    refs: [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5],
    frames: 3,
  },
  {
    id: 'vm-belady-4',
    title: "Belady's Anomaly String (4 Frames → FIFO = 10!)",
    sourceNote: 'OSC Fig. 10.11 (More frames causes MORE FIFO faults)',
    refs: [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5],
    frames: 4,
  },
];

/* -------------------------------------------------------------------------- */
/* Unit 5 Part C (Ch. 11) — Disk Scheduling Presets                           */
/* -------------------------------------------------------------------------- */

export interface DiskPresetProblem {
  id: string;
  title: string;
  sourceNote: string;
  headStart: number;
  maxCylinder: number;
  queue: number[];
}

export const DISK_SCHED_PRESETS: DiskPresetProblem[] = [
  {
    id: 'disk-osc-112',
    title: 'OSC §11.2 & Unit 5 Practice #5 (0–199, Head at 53)',
    sourceNote: 'FCFS=640 · SCAN→0=236 · SCAN→199=331 · C-SCAN=382 (183 svc)',
    headStart: 53,
    maxCylinder: 199,
    queue: [98, 183, 37, 122, 14, 124, 65, 67],
  },
  {
    id: 'disk-osc-ex11',
    title: 'OSC Ch. 11 Exercise (0–4999, Head at 2150)',
    sourceNote: 'Large-Drive Cylinder Trace (10 requests)',
    headStart: 2150,
    maxCylinder: 4999,
    queue: [2069, 1212, 2296, 2800, 544, 1618, 356, 1523, 4965, 3681],
  },
  {
    id: 'disk-tight-swing',
    title: 'Extreme Edge-Jump Queue (0–199, Head at 100)',
    sourceNote: 'Shows FCFS edge oscillation vs SCAN',
    headStart: 100,
    maxCylinder: 199,
    queue: [12, 188, 25, 174, 40, 150, 8],
  },
];

/* -------------------------------------------------------------------------- */
/* Unit 5 Quantitative Formula Drills (Ch. 9, Ch. 10, Ch. 11, Ch. 12)         */
/* -------------------------------------------------------------------------- */

export interface Unit45CalcDrill {
  id: string;
  chapter: 'ch9' | 'ch10' | 'ch11' | 'ch12';
  title: string;
  prompt: string;
  expected: number;
  tolerance: number;
  unitLabel: string;
  steps: string[];
}

export const CH9_CALC_DRILLS: Unit45CalcDrill[] = [
  {
    id: 'u5-tlb-95',
    chapter: 'ch9',
    title: 'Unit 5 Practice #3: TLB EAT (95% Hit Ratio)',
    prompt:
      'Main memory access time is 10 ns and TLB lookup time is negligible (0 ns). If TLB hit ratio α = 95%, compute Effective Access Time (EAT) in ns.',
    expected: 10.5,
    tolerance: 0.05,
    unitLabel: 'ns',
    steps: [
      'Formula: EAT = α × ma + (1 − α) × (2 × ma)',
      'On TLB hit (0.95): 1 memory access = 10 ns',
      'On TLB miss (0.05): 2 memory accesses (page table + data) = 20 ns',
      'EAT = 0.95 × 10 + 0.05 × 20 = 9.5 + 1.0 = 10.5 ns (only 5% slowdown).',
    ],
  },
  {
    id: 'u5-tlb-80',
    chapter: 'ch9',
    title: 'OSC §9.3.2: TLB EAT (80% Hit Ratio)',
    prompt:
      'Using the same 10 ns memory access time (0 ns TLB lookup) with α = 80% TLB hit ratio, compute EAT in ns.',
    expected: 12.0,
    tolerance: 0.05,
    unitLabel: 'ns',
    steps: [
      'EAT = 0.80 × 10 + 0.20 × 20',
      'EAT = 8.0 + 4.0 = 12.0 ns (20% slowdown).',
    ],
  },
  {
    id: 'u5-tlb-nonzero',
    chapter: 'ch9',
    title: 'Non-Zero TLB Lookup Time (ε = 2 ns, m = 100 ns)',
    prompt:
      'A TLB search takes 2 ns, physical memory takes 100 ns, and α = 98%. Using EAT = α(ε + m) + (1 − α)(ε + 2m), find EAT in ns.',
    expected: 104,
    tolerance: 0.1,
    unitLabel: 'ns',
    steps: [
      'Hit (0.98): 2 + 100 = 102 ns',
      'Miss (0.02): 2 + 200 = 202 ns',
      'EAT = 0.98(102) + 0.02(202) = 99.96 + 4.04 = 104 ns.',
    ],
  },
  {
    id: 'u5-ipt-entries',
    chapter: 'ch9',
    title: 'OSC Inverted Page Table Size vs. Conventional PT',
    prompt:
      'A 32-bit virtual system has 4 KB pages and 512 MB of physical RAM. How many entries are in the single global Inverted Page Table?',
    expected: 131072,
    tolerance: 1,
    unitLabel: 'entries',
    steps: [
      'Inverted Page Table has 1 entry per physical frame (NOT per virtual page).',
      '512 MB = 2^29 bytes; 4 KB page = 2^12 bytes.',
      'Physical frames = 2^29 / 2^12 = 2^17 = 131,072 entries (vs 2^20 = 1,048,576 per process!).',
    ],
  },
];

export const CH10_CALC_DRILLS: Unit45CalcDrill[] = [
  {
    id: 'u5-vm-eat',
    chapter: 'ch10',
    title: 'OSC §10.2.3: Demand-Paging Slowdown (p = 0.001)',
    prompt:
      'With ma = 200 ns and page-fault service time = 8 ms (8,000,000 ns), compute EAT in microseconds (µs) when fault rate p = 0.001.',
    expected: 8.2,
    tolerance: 0.05,
    unitLabel: 'µs',
    steps: [
      'EAT = (1 − p) × ma + p × page_fault_time',
      'EAT = (0.999 × 200 ns) + (0.001 × 8,000,000 ns)',
      'EAT = 199.8 ns + 8,000 ns = 8,199.8 ns ≈ 8.2 µs (40× slower than direct RAM!).',
    ],
  },
  {
    id: 'u5-vm-maxp',
    chapter: 'ch10',
    title: 'Max Fault Rate for < 10% Degradation',
    prompt:
      'With ma = 200 ns and page-fault time = 8 ms, what is the maximum page-fault rate p (in faults per million accesses, i.e., p × 10^6) to keep EAT ≤ 220 ns?',
    expected: 2.5,
    tolerance: 0.1,
    unitLabel: 'per 10⁶ accesses',
    steps: [
      'EAT = 200 + 7,999,800 × p ≤ 220',
      '7,999,800 × p ≤ 20 → p ≤ 20 / 7,999,800 ≈ 0.0000025',
      'In per-million units: 0.0000025 × 10^6 = 2.5 faults per 1,000,000 accesses.',
    ],
  },
  {
    id: 'u5-prop-alloc',
    chapter: 'ch10',
    title: 'Proportional Frame Allocation (Ch. 10 §10.5.2)',
    prompt:
      'A system has m = 62 free frames shared by P1 (s1 = 10 pages) and P2 (s2 = 127 pages). How many frames are allocated to P2 using floor(s2 / S × m)?',
    expected: 57,
    tolerance: 0.5,
    unitLabel: 'frames',
    steps: [
      'Total virtual pages S = 10 + 127 = 137.',
      'a1 = floor(10 / 137 × 62) = floor(4.525) = 4 frames.',
      'a2 = floor(127 / 137 × 62) = floor(57.474) = 57 frames.',
    ],
  },
  {
    id: 'u5-col-major',
    chapter: 'ch10',
    title: 'Row-Major vs. Column-Major Page Faults (§10.9.4)',
    prompt:
      'An int A[128][128] array is stored row-major with 1 row fitting per 512-B page (128 ints × 4B) and 1 available frame. How many page faults occur if outer loop increments columns j and inner loop increments rows i?',
    expected: 16384,
    tolerance: 1,
    unitLabel: 'faults',
    steps: [
      'With only 1 frame (or < 128 frames), touching A[0][0], A[1][0], ..., A[127][0] jumps across 128 different pages every column pass.',
      '128 columns × 128 row touches = 16,384 page faults (vs only 128 faults with row-major loop order)!',
    ],
  },
];

export const CH11_12_CALC_DRILLS: Unit45CalcDrill[] = [
  {
    id: 'u5-array-mtbf',
    chapter: 'ch11',
    title: 'N-Drive Array Mean Time Between Failures (OSC §11.8)',
    prompt:
      'Suppose a single disk has MTBF = 100,000 hours. What is the overall MTBF (in hours) of a non-redundant bank of 100 drives?',
    expected: 1000,
    tolerance: 1,
    unitLabel: 'hours',
    steps: [
      'Array MTBF = Single_MTBF / N',
      '100,000 / 100 = 1,000 hours (≈ 41.67 days) until the first drive failure somewhere in the array.',
    ],
  },
  {
    id: 'u5-mirror-mttdl',
    chapter: 'ch11',
    title: 'Mirrored Pair MTTDL (Mean Time to Data Loss)',
    prompt:
      'Two mirrored disks each have MTBF = 100,000 hours and replacement/rebuild time MTTR = 10 hours. Calculate MTTDL in millions of hours.',
    expected: 500,
    tolerance: 1,
    unitLabel: 'million hours',
    steps: [
      'MTTDL = MTBF^2 / (2 × MTTR)',
      'MTTDL = (100,000^2) / (2 × 10) = 10^10 / 20 = 500,000,000 hours = 500 million hours.',
    ],
  },
  {
    id: 'u5-raid-stripe',
    chapter: 'ch11',
    title: 'RAID Block-Level Striping Drive Index (§11.8.2)',
    prompt:
      'In a 5-drive RAID array numbered Drive 1..5 where logical block i maps to drive (i mod n) + 1, which drive holds logical block 17?',
    expected: 3,
    tolerance: 0,
    unitLabel: 'Drive #',
    steps: [
      'Formula: Drive = (i mod n) + 1',
      '(17 mod 5) + 1 = 2 + 1 = Drive 3.',
    ],
  },
  {
    id: 'u5-raid5-rmw',
    chapter: 'ch11',
    title: 'RAID 4 / RAID 5 Small-Write RMW I/O Count',
    prompt:
      'Updating a single logical block in RAID 4 or RAID 5 requires a Read-Modify-Write (RMW) cycle to maintain XOR parity. How many physical disk accesses occur in total?',
    expected: 4,
    tolerance: 0,
    unitLabel: 'disk I/Os',
    steps: [
      '1) Read old data block D_old',
      '2) Read old parity block P_old',
      '3) Write new data block D_new',
      '4) Write new parity block P_new = P_old ⊕ D_old ⊕ D_new → 4 total physical disk I/Os.',
    ],
  },
  {
    id: 'u5-pcie-bw',
    chapter: 'ch12',
    title: 'PCIe Gen 3 x8 Full-Duplex Bandwidth (§12.2.1)',
    prompt:
      'Each PCIe Gen 3 lane supports ~1 GB/s (8 GT/s raw with 128b/130b encoding). What is the nominal bidirectional bandwidth (GB/s) of a PCIe Gen 3 x8 slot per OSC Ch. 12?',
    expected: 8,
    tolerance: 0.2,
    unitLabel: 'GB/s',
    steps: [
      'OSC §12.2.1 specifies ~1 GB/s per PCIe Gen 3 lane.',
      'An x8 link provides 8 × 1 GB/s = 8 GB/s (and x16 provides 16 GB/s).',
    ],
  },
];
