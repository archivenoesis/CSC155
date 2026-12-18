export interface BankerProblem {
  id: string;
  mode: 'safety' | 'request' | 'detect';
  title: string;
  sourceNote: string;
  focusTip?: string;
  resources: string[];
  avail: number[];
  alloc: number[][];
  maxOrReq: number[][]; // Max matrix when mode !== 'detect'; Request matrix when mode === 'detect'
  request?: {
    threadIdx: number;
    vector: number[];
  };
}

export interface BankerStep {
  threadIdx: number;
  workBefore: number[];
  workAfter: number[];
  needOrReq: number[];
  allocRow: number[];
  note: string;
}

export type BankerRequestVerdict =
  | 'grant_safe'
  | 'wait_unsafe'
  | 'wait_insufficient'
  | 'error_exceeds_need';

export interface BankerSolution {
  needMatrix: number[][];
  requestVerdict?: BankerRequestVerdict;
  requestReason?: string;
  trialAvail: number[];
  trialAlloc: number[][];
  trialNeedOrReq: number[][];
  steps: BankerStep[];
  safeSequence: number[];
  isSafeOrDeadlockFree: boolean;
  deadlockedThreads: number[];
  initialFinishedZeroAlloc: number[];
}

export function computeNeedMatrix(maxMatrix: number[][], allocMatrix: number[][]): number[][] {
  return maxMatrix.map((row, i) => row.map((m, j) => m - (allocMatrix[i]?.[j] ?? 0)));
}

export function solveBankerProblem(problem: BankerProblem): BankerSolution {
  const n = problem.alloc.length;
  const needMatrix =
    problem.mode === 'detect'
      ? problem.maxOrReq.map((r) => [...r])
      : computeNeedMatrix(problem.maxOrReq, problem.alloc);

  let trialAvail = [...problem.avail];
  const trialAlloc = problem.alloc.map((r) => [...r]);
  const trialNeedOrReq = needMatrix.map((r) => [...r]);

  let requestVerdict: BankerRequestVerdict | undefined;
  let requestReason: string | undefined;

  if (problem.mode === 'request' && problem.request) {
    const { threadIdx, vector } = problem.request;
    const fitsNeed = vector.every((v, j) => v <= trialNeedOrReq[threadIdx][j]);
    const fitsAvail = vector.every((v, j) => v <= trialAvail[j]);

    if (!fitsNeed) {
      requestVerdict = 'error_exceeds_need';
      requestReason = `Request_${threadIdx} (${vector.join(', ')}) exceeds Need_${threadIdx} (${trialNeedOrReq[threadIdx].join(', ')}). Claim violation error.`;
    } else if (!fitsAvail) {
      requestVerdict = 'wait_insufficient';
      requestReason = `Request_${threadIdx} (${vector.join(', ')}) ≤ Need_${threadIdx}, but exceeds Available (${trialAvail.join(', ')}). Thread T${threadIdx} must wait.`;
    } else {
      trialAvail = trialAvail.map((a, j) => a - vector[j]);
      trialAlloc[threadIdx] = trialAlloc[threadIdx].map((a, j) => a + vector[j]);
      trialNeedOrReq[threadIdx] = trialNeedOrReq[threadIdx].map((nv, j) => nv - vector[j]);
    }
  }

  const initialFinishedZeroAlloc: number[] = [];
  const finish: boolean[] = Array.from({ length: n }, (_, i) => {
    if (problem.mode === 'detect' && trialAlloc[i].every((x) => x === 0)) {
      initialFinishedZeroAlloc.push(i);
      return true;
    }
    return false;
  });

  const steps: BankerStep[] = [];
  const safeSequence: number[] = [];
  let work = [...trialAvail];

  const canRunSafety =
    requestVerdict !== 'error_exceeds_need' && requestVerdict !== 'wait_insufficient';

  if (canRunSafety) {
    let progress = true;
    while (progress) {
      progress = false;
      for (let i = 0; i < n; i++) {
        if (!finish[i] && trialNeedOrReq[i].every((v, j) => v <= work[j])) {
          const before = [...work];
          work = work.map((w, j) => w + trialAlloc[i][j]);
          finish[i] = true;
          safeSequence.push(i);
          steps.push({
            threadIdx: i,
            workBefore: before,
            workAfter: [...work],
            needOrReq: [...trialNeedOrReq[i]],
            allocRow: [...trialAlloc[i]],
            note: `T${i}: (${trialNeedOrReq[i].join(', ')}) ≤ Work (${before.join(', ')}) → Work becomes (${work.join(', ')})`,
          });
          progress = true;
          break;
        }
      }
    }
  }

  const deadlockedThreads = finish
    .map((done, i) => (done ? -1 : i))
    .filter((i) => i !== -1);
  const isSafeOrDeadlockFree = canRunSafety && deadlockedThreads.length === 0;

  if (problem.mode === 'request' && !requestVerdict) {
    if (isSafeOrDeadlockFree) {
      requestVerdict = 'grant_safe';
      requestReason = `Pretend-allocation leaves a safe sequence <${safeSequence
        .map((t) => `T${t}`)
        .join(', ')}> so the request is granted immediately.`;
    } else {
      requestVerdict = 'wait_unsafe';
      requestReason = `Pretend-allocation leaves an UNSAFE state (blocked: ${deadlockedThreads
        .map((t) => `T${t}`)
        .join(', ')}). Request is denied and prior state is restored.`;
    }
  }

  return {
    needMatrix,
    requestVerdict,
    requestReason,
    trialAvail,
    trialAlloc,
    trialNeedOrReq,
    steps,
    safeSequence,
    isSafeOrDeadlockFree,
    deadlockedThreads,
    initialFinishedZeroAlloc,
  };
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateRandomBankerProblem(
  mode: 'safety' | 'request' | 'detect'
): BankerProblem {
  const n = 5;
  const m = 3;
  const resources = ['A', 'B', 'C'];
  const stamp = Date.now().toString().slice(-4);

  if (mode === 'detect') {
    const wantDeadlock = Math.random() > 0.35;
    const alloc = Array.from({ length: n }, () => [randInt(0, 2), randInt(0, 2), randInt(0, 2)]);
    alloc[0] = [0, 1, 0];
    const req = Array.from({ length: n }, () => [randInt(0, 2), randInt(0, 2), randInt(0, 2)]);
    req[0] = [0, 0, 0];
    const avail = wantDeadlock
      ? [randInt(0, 1), 0, randInt(0, 1)]
      : [randInt(1, 2), randInt(1, 2), randInt(1, 2)];

    return {
      id: `detect-gen-${stamp}`,
      mode: 'detect',
      title: `Random Multi-Instance Detection #${stamp}`,
      sourceNote: 'Generated 5-thread / 3-resource detection instance.',
      focusTip:
        'Initialize Finish[i] = true if Allocation_i == (0,0,0), otherwise false. Check Request_i ≤ Work.',
      resources,
      avail,
      alloc,
      maxOrReq: req,
    };
  }

  // Build guaranteed-safe or mixed Banker snapshot
  const makeSafe = mode === 'request' ? true : Math.random() > 0.35;
  const alloc = Array.from({ length: n }, () => [randInt(0, 3), randInt(0, 2), randInt(0, 3)]);
  const max = alloc.map((row) =>
    row.map((a) => a + randInt(1, 4))
  );

  const avail = makeSafe
    ? [randInt(2, 4), randInt(2, 3), randInt(2, 3)]
    : [randInt(0, 1), randInt(0, 1), randInt(0, 1)];

  const baseProb: BankerProblem = {
    id: `banker-${mode}-gen-${stamp}`,
    mode,
    title:
      mode === 'safety'
        ? `Random Banker Safety #${stamp}`
        : `Random Resource-Request #${stamp}`,
    sourceNote: 'Generated 5-thread / 3-resource Banker instance.',
    resources,
    avail,
    alloc,
    maxOrReq: max,
  };

  if (mode === 'request') {
    const sol = solveBankerProblem(baseProb);
    const tIdx = randInt(0, n - 1);
    const needRow = sol.needMatrix[tIdx];
    const reqVec: number[] = needRow.map((nv, j) =>
      Math.min(nv, Math.max(0, Math.min(avail[j], randInt(0, 2))))
    );
    if (reqVec.reduce((s, v) => s + v, 0) === 0) {
      const nz = needRow.findIndex((x, j) => x > 0 && avail[j] > 0);
      if (nz >= 0) reqVec[nz] = 1;
    }
    baseProb.request = { threadIdx: tIdx, vector: reqVec };
    baseProb.focusTip = `Verify Request_${tIdx} ≤ Need_${tIdx}, Request_${tIdx} ≤ Available, update vectors, then run Safety.`;
  }

  return baseProb;
}

/* -------------------------------------------------------------------------- */
/* Contiguous Allocation Solver                                                */
/* -------------------------------------------------------------------------- */

export type FitStrategy = 'first' | 'best' | 'worst';

export interface ContiguousStepResult {
  reqIdx: number;
  requestSize: number;
  holeIdx: number | null; // 0-based index of chosen hole, or null if stranded
  holeBefore: number | null;
  holeAfter: number | null;
}

export interface ContiguousSolution {
  strategy: FitStrategy;
  steps: ContiguousStepResult[];
  finalHoles: number[];
  placedCount: number;
  strandedCount: number;
  totalFreeRemaining: number;
}

export function solveContiguousAllocation(
  holesInit: number[],
  requests: number[],
  strategy: FitStrategy
): ContiguousSolution {
  const holes = [...holesInit];
  const steps: ContiguousStepResult[] = [];

  requests.forEach((req, reqIdx) => {
    let chosenIdx: number | null = null;

    if (strategy === 'first') {
      const idx = holes.findIndex((h) => h >= req);
      chosenIdx = idx === -1 ? null : idx;
    } else if (strategy === 'best') {
      let bestSize = Infinity;
      holes.forEach((h, i) => {
        if (h >= req && h < bestSize) {
          bestSize = h;
          chosenIdx = i;
        }
      });
    } else {
      let worstSize = -1;
      holes.forEach((h, i) => {
        if (h >= req && h > worstSize) {
          worstSize = h;
          chosenIdx = i;
        }
      });
    }

    if (chosenIdx !== null) {
      const before = holes[chosenIdx];
      const after = before - req;
      holes[chosenIdx] = after;
      steps.push({
        reqIdx,
        requestSize: req,
        holeIdx: chosenIdx,
        holeBefore: before,
        holeAfter: after,
      });
    } else {
      steps.push({
        reqIdx,
        requestSize: req,
        holeIdx: null,
        holeBefore: null,
        holeAfter: null,
      });
    }
  });

  const placedCount = steps.filter((s) => s.holeIdx !== null).length;
  return {
    strategy,
    steps,
    finalHoles: holes,
    placedCount,
    strandedCount: requests.length - placedCount,
    totalFreeRemaining: holes.reduce((acc, h) => acc + h, 0),
  };
}

export function generateRandomContiguousInput(): { holes: number[]; requests: number[] } {
  const holes = Array.from({ length: 5 }, () => randInt(2, 14) * 50);
  const maxH = Math.max(...holes);
  const requests = Array.from({ length: 4 }, () =>
    Math.min(maxH, randInt(2, 11) * 40)
  );
  return { holes, requests };
}

/* -------------------------------------------------------------------------- */
/* Paging Translation Solver                                                   */
/* -------------------------------------------------------------------------- */

export interface PagingQueryResult {
  logicalAddr: number;
  pageNumber: number;
  offset: number;
  frameNumber: number | null;
  physicalAddr: number | null;
}

export function solvePagingAddresses(
  pageSizeBytes: number,
  pageTable: Record<number, number>,
  addresses: number[]
): PagingQueryResult[] {
  return addresses.map((logicalAddr) => {
    const pageNumber = Math.floor(logicalAddr / pageSizeBytes);
    const offset = logicalAddr % pageSizeBytes;
    const frameNumber =
      pageTable[pageNumber] !== undefined ? pageTable[pageNumber] : null;
    const physicalAddr =
      frameNumber !== null ? frameNumber * pageSizeBytes + offset : null;
    return {
      logicalAddr,
      pageNumber,
      offset,
      frameNumber,
      physicalAddr,
    };
  });
}

export function generateRandomPagingProblem() {
  const sizes = [256, 512, 1024, 4096];
  const pageSizeBytes = sizes[randInt(0, sizes.length - 1)];
  const pages = 6;
  const usedFrames = new Set<number>();
  const pageTable: Record<number, number> = {};
  for (let p = 0; p < pages; p++) {
    let f = randInt(1, 15);
    while (usedFrames.has(f)) f = randInt(1, 15);
    usedFrames.add(f);
    pageTable[p] = f;
  }
  const addresses = Array.from({ length: 3 }, () =>
    randInt(0, pages - 1) * pageSizeBytes + randInt(1, pageSizeBytes - 1)
  );
  return { pageSizeBytes, pageTable, addresses };
}

/* -------------------------------------------------------------------------- */
/* Page Replacement Solver (FIFO / OPT / LRU)                                  */
/* -------------------------------------------------------------------------- */

export type PageReplaceAlgo = 'FIFO' | 'OPT' | 'LRU';

export interface PageReplaceStep {
  stepIdx: number;
  page: number;
  frames: (number | null)[];
  fault: boolean;
  evicted: number | null;
  reason: string;
}

export interface PageReplaceSolution {
  algo: PageReplaceAlgo;
  steps: PageReplaceStep[];
  faults: number;
  hits: number;
  hitRatioPct: number;
}

export function solvePageReplacement(
  refs: number[],
  frameCount: number,
  algo: PageReplaceAlgo
): PageReplaceSolution {
  const frames: (number | null)[] = Array(frameCount).fill(null);
  const fifoOrder: number[] = [];
  const lastUsed = new Map<number, number>();
  const steps: PageReplaceStep[] = [];
  let faults = 0;

  refs.forEach((page, stepIdx) => {
    const existingSlot = frames.indexOf(page);
    if (existingSlot !== -1) {
      lastUsed.set(page, stepIdx);
      steps.push({
        stepIdx,
        page,
        frames: [...frames],
        fault: false,
        evicted: null,
        reason: `Hit in Frame F${existingSlot}.`,
      });
      return;
    }

    faults++;
    const emptySlot = frames.indexOf(null);
    let targetSlot = emptySlot;
    let evicted: number | null = null;
    let reason = '';

    if (targetSlot !== -1) {
      reason = `Cold miss: load page ${page} into free Frame F${targetSlot}.`;
    } else if (algo === 'FIFO') {
      targetSlot = fifoOrder.shift() ?? 0;
      evicted = frames[targetSlot];
      reason = `FIFO: evict oldest loaded page ${evicted} from Frame F${targetSlot}.`;
    } else if (algo === 'OPT') {
      let farthestNext = -1;
      frames.forEach((resident, slot) => {
        const nextIdx = refs.slice(stepIdx + 1).indexOf(resident!);
        const dist = nextIdx === -1 ? Infinity : nextIdx;
        if (dist > farthestNext) {
          farthestNext = dist;
          targetSlot = slot;
        }
      });
      evicted = frames[targetSlot];
      reason =
        farthestNext === Infinity
          ? `OPT: page ${evicted} (F${targetSlot}) is never used again → evict.`
          : `OPT: page ${evicted} (F${targetSlot}) is used farthest in future (+${farthestNext + 1}) → evict.`;
    } else {
      let oldestTime = Infinity;
      frames.forEach((resident, slot) => {
        const t = lastUsed.get(resident!) ?? -1;
        if (t < oldestTime) {
          oldestTime = t;
          targetSlot = slot;
        }
      });
      evicted = frames[targetSlot];
      reason = `LRU: page ${evicted} (F${targetSlot}) last used at step #${oldestTime + 1} → evict.`;
    }

    frames[targetSlot] = page;
    fifoOrder.push(targetSlot);
    lastUsed.set(page, stepIdx);
    steps.push({
      stepIdx,
      page,
      frames: [...frames],
      fault: true,
      evicted,
      reason,
    });
  });

  const hits = refs.length - faults;
  const hitRatioPct = refs.length > 0 ? (hits / refs.length) * 100 : 0;

  return { algo, steps, faults, hits, hitRatioPct };
}

export function generateRandomPageTrace(length = 14, maxPage = 6, frames = 3): {
  refs: number[];
  frames: number;
} {
  const refs = Array.from({ length }, () => randInt(0, maxPage));
  return { refs, frames };
}

/* -------------------------------------------------------------------------- */
/* Disk Scheduling Solver (FCFS / SCAN->0 / SCAN->max / C-SCAN->max)           */
/* -------------------------------------------------------------------------- */

export type DiskAlgo = 'fcfs' | 'scan-0' | 'scan-max' | 'cscan';

export interface DiskMoveSegment {
  from: number;
  to: number;
  delta: number;
  isReturnJump?: boolean;
}

export interface DiskSolution {
  algo: DiskAlgo;
  points: number[]; // includes headStart at index 0
  serviceOrder: number[]; // points excluding headStart
  segments: DiskMoveSegment[];
  totalMovement: number;
  serviceOnlyMovement?: number;
}

export function solveDiskScheduling(
  headStart: number,
  queue: number[],
  maxCylinder: number,
  algo: DiskAlgo
): DiskSolution {
  const lower = queue.filter((c) => c < headStart).sort((a, b) => a - b);
  const upper = queue.filter((c) => c >= headStart).sort((a, b) => a - b);

  let serviceOrder: number[];
  if (algo === 'fcfs') {
    serviceOrder = [...queue];
  } else if (algo === 'scan-0') {
    const revLower = [...lower].reverse();
    serviceOrder = upper.length > 0 ? [...revLower, 0, ...upper] : revLower;
  } else if (algo === 'scan-max') {
    const revLower = [...lower].reverse();
    serviceOrder = revLower.length > 0 ? [...upper, maxCylinder, ...revLower] : upper;
  } else {
    serviceOrder = lower.length > 0 ? [...upper, maxCylinder, 0, ...lower] : upper;
  }

  const points = [headStart, ...serviceOrder];
  const segments: DiskMoveSegment[] = [];
  let totalMovement = 0;

  for (let i = 1; i < points.length; i++) {
    const from = points[i - 1];
    const to = points[i];
    const delta = Math.abs(to - from);
    const isReturnJump = algo === 'cscan' && from === maxCylinder && to === 0;
    segments.push({ from, to, delta, isReturnJump });
    totalMovement += delta;
  }

  const returnDelta = segments
    .filter((s) => s.isReturnJump)
    .reduce((acc, s) => acc + s.delta, 0);

  return {
    algo,
    points,
    serviceOrder,
    segments,
    totalMovement,
    serviceOnlyMovement: returnDelta > 0 ? totalMovement - returnDelta : undefined,
  };
}

export function generateRandomDiskQueue(maxCylinder = 199, count = 7): {
  headStart: number;
  queue: number[];
  maxCylinder: number;
} {
  const headStart = randInt(Math.round(maxCylinder * 0.2), Math.round(maxCylinder * 0.55));
  const used = new Set<number>([headStart]);
  const queue: number[] = [];
  while (queue.length < count) {
    const c = randInt(4, maxCylinder - 4);
    if (!used.has(c)) {
      used.add(c);
      queue.push(c);
    }
  }
  return { headStart, queue, maxCylinder };
}
