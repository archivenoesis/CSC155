import { LessonItem } from '../../types/exam';

export const ch8Lessons: LessonItem[] = [
  {
    id: 'deadlock-char',
    number: 20,
    topic: 'ch8',
    title: 'Deadlock Characterization, Livelock & Resource-Allocation Graphs',
    source: 'OSC Ch. 8 (§8.1–8.4) · Unit 4 Slides (Deadlocks & Resource Allocation)',
    summary:
      'Define deadlock vs. livelock under the Request → Use → Release resource model, verify the four simultaneous Coffman conditions, and diagnose single-instance vs. multi-instance cycles in Resource-Allocation Graphs (RAGs).',
    sections: [
      {
        heading: '1. System Model & Normal Resource Usage',
        paragraphs: [
          'A system partitions finite resources into types (classes), each containing identical instances (for instance, CPU has 4 instances on a quad-core machine; each mutex lock protecting a specific data structure forms its own 1-instance class). Under normal execution, a thread must follow Request → Use → Release.',
        ],
        bullets: [
          {
            term: 'System Table & Queues',
            text: 'The OS tracks whether each kernel-managed resource is free or allocated (and to which thread). Unavailable requests place the calling thread into a resource wait queue.',
          },
          {
            term: 'Deadlock Definition',
            text: 'Every thread in a set is blocked waiting for an event (typically resource release) that can only be triggered by another waiting thread in the same set.',
          },
          {
            term: 'Lock-Order Inversion (Fig. 8.1)',
            text: 'If do_work_one() acquires first_mutex then second_mutex while do_work_two() acquires second_mutex then first_mutex, whether deadlock strikes depends entirely on CPU scheduling interleaving.',
          },
        ],
        code: `/* Pthreads deadlock when CPU switches between locks (OSC Fig. 8.1) */
void *do_work_one(void *p) { lock(&first_mutex);  lock(&second_mutex);  ... }
void *do_work_two(void *p) { lock(&second_mutex); lock(&first_mutex);   ... }`,
        callout: {
          kind: 'warn',
          label: 'Deadlock vs. Livelock (§8.2.1)',
          text: 'In deadlock, threads are blocked sleeping on each other. In livelock (e.g., pthread_mutex_trylock() releasing and immediately retrying in lockstep, or hallway side-stepping), threads remain active and burn CPU retrying failing actions. Random exponential backoff (as in Ethernet CSMA/CD) breaks synchronized retries.',
        },
      },
      {
        heading: '2. The Four Necessary Conditions (§8.3.1)',
        paragraphs: [
          'All four conditions must hold simultaneously for a deadlock to occur (Circular Wait strictly implies Hold and Wait, yet analyzing all four separately guides prevention).',
        ],
        table: {
          headers: ['Condition', 'Formal Meaning', 'Traffic Gridlock Analogy (Ex. 8.12)'],
          rows: [
            ['1. Mutual Exclusion', 'At least one resource is nonsharable (only one thread at a time).', 'Only one car can occupy a patch of intersection asphalt at a time.'],
            ['2. Hold and Wait', 'A thread holds >= 1 resource while blocked waiting for others.', 'Each car holds its current road spot while waiting for the space ahead.'],
            ['3. No Preemption', 'Resources cannot be forcibly taken; only released voluntarily.', 'Traffic authorities cannot crane cars off the road mid-block.'],
            ['4. Circular Wait', 'T0 waits on T1, T1 on T2, ..., Tn waits on T0.', 'North, East, South, and West lanes block one another around the block.'],
          ],
        },
      },
      {
        heading: '3. Resource-Allocation Graphs (RAGs · §8.3.2)',
        paragraphs: [
          'A RAG is a directed bipartite graph V = T ∪ R where threads Ti are circles and resource types Rj are rectangles containing instance dots.',
        ],
        bullets: [
          {
            term: 'Request Edge (Ti → Rj)',
            text: 'Points from thread circle to resource rectangle boundary when Ti is waiting for an instance of Rj.',
          },
          {
            term: 'Assignment Edge (Rj → Ti)',
            text: 'Points from a specific instance dot inside Rj to thread Ti when allocated; deleted upon release.',
          },
          {
            term: 'No Cycle => No Deadlock',
            text: 'Absence of cycles guarantees the system is deadlock-free.',
          },
          {
            term: 'Cycle Rule (Exam Critical)',
            text: 'If every resource in a cycle has 1 instance, a cycle is BOTH necessary and sufficient for deadlock (Fig. 8.5). With multi-instance resources, a cycle is necessary but NOT sufficient—another thread outside the cycle (like T4 holding an extra R2 dot in Fig. 8.6) can finish and break it.',
          },
        ],
      },
      {
        heading: '4. Three Ways Operating Systems Handle Deadlocks (§8.4)',
        table: {
          headers: ['Strategy', 'Core Mechanism', 'Real-World Use'],
          rows: [
            ['Ignore (Ostrich)', 'Pretend deadlocks never happen; reboot manually if hung.', 'Linux & Windows (lowest overhead; leaves lock discipline to developers).'],
            ['Prevent or Avoid', 'Eliminate one necessary condition OR dynamically test safe states.', 'Prevention via lock hierarchy in kernels/apps; Banker’s for theory.'],
            ['Detect & Recover', 'Allow deadlocks, run cycle/matrix check, abort or preempt victims.', 'Databases (e.g., MySQL aborts smallest-row-change transaction).'],
          ],
        },
      },
    ],
    walkthroughTitle: 'Worked Trace: Diagnosing Multi-Instance RAGs (OSC Figs. 8.5 vs. 8.6)',
    walkthroughSteps: [
      {
        tag: 'Given Fig. 8.5',
        line: 'R1 (1 dot) -> T2 -> R3 (1 dot) -> T3 -> R2 (2 dots, dots -> T1, T2) and T1 -> R1.',
        why: 'Adding request T3 -> R2 closes two minimal cycles: T1 -> R1 -> T2 -> R3 -> T3 -> R2 -> T1 and T2 -> R3 -> T3 -> R2 -> T2. Neither instance of R2 is held by a free thread.',
      },
      {
        tag: 'Verdict Fig. 8.5',
        line: 'DEADLOCKED (T1, T2, T3)',
        why: 'No thread outside the cycle holds an instance of R1, R2, or R3, so no thread can release anything to satisfy T1, T2, or T3.',
      },
      {
        tag: 'Given Fig. 8.6',
        line: 'R1 (2 dots: -> T2, -> T3), R2 (2 dots: -> T1, -> T4). Requests: T1 -> R1, T3 -> R2.',
        why: 'There is clearly a directed cycle: T1 -> R1 -> T3 -> R2 -> T1.',
      },
      {
        tag: 'Escape Path',
        line: 'T4 has no outgoing request edge; T2 has no outgoing request edge.',
        why: 'T4 can finish and release its R2 instance, which can immediately be assigned to T3, allowing T3 to finish and break the cycle.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'deadlock-avoid',
    number: 21,
    topic: 'ch8',
    title: 'Deadlock Prevention, Safe States & Banker’s Algorithm',
    source: 'OSC Ch. 8 (§8.5–8.6) · Unit 4 Slides (Banker’s & Safe States)',
    summary:
      'Break the four deadlock conditions safely via total lock ordering, distinguish safe from unsafe state spaces, apply claim-edge RAG avoidance, and trace the multi-instance Banker’s Safety and Resource-Request algorithms.',
    sections: [
      {
        heading: '1. Deadlock Prevention: Denying One Condition (§8.5)',
        bullets: [
          {
            term: 'Deny Mutual Exclusion',
            text: 'Use sharable resources like read-only files—impossible for intrinsically nonsharable objects like mutexes or printers.',
          },
          {
            term: 'Deny Hold & Wait',
            text: 'Require all resources up front, or release all currently held resources before requesting new ones. Side effects: low utilization and possible starvation.',
          },
          {
            term: 'Deny No Preemption',
            text: 'Implicitly preempt held resources if a new request must wait. Viable only when state is easily saved/restored (CPU registers, DB transactions)—not mutexes.',
          },
          {
            term: 'Deny Circular Wait (Only Practical OS Approach)',
            text: 'Impose a total order F: R → N and require threads to acquire locks strictly in increasing order F(Rj) > F(Ri). Proof by contradiction: a cycle implies F(R0) < F(R1) < ... < F(Rn) < F(R0), impossible!',
          },
        ],
        example: {
          title: 'Dynamic Lock-Order Bug (OSC Fig. 8.7)',
          text: 'Calling transaction(checking, savings, 25) alongside transaction(savings, checking, 50) swaps lock1/lock2 despite fixed parameter order inside the function. Fix by comparing System.identityHashCode(from) vs. to (plus a tie-breaking lock if hashes collide) so both calls acquire locks in the same canonical order. Linux lockdep similarly tracks lock-order rules and spinlock/interrupt safety during kernel testing.',
        },
      },
      {
        heading: '2. Safe State vs. Unsafe State (§8.6.1)',
        paragraphs: [
          'A state is safe if there exists at least one safe sequence <T1, ..., Tn> where every Ti’s remaining maximum claims can be met by Available plus all resources released by earlier Tj (j < i).',
        ],
        callout: {
          kind: 'info',
          label: 'Safe, Unsafe, Deadlock Hierarchy (Fig. 8.8)',
          text: 'Safe => guaranteed no deadlock. Deadlocked => always unsafe. Unsafe => NOT necessarily deadlocked! Threads might release resources before requesting their full Max, avoiding deadlock—but the OS can no longer guarantee avoidance.',
        },
        table: {
          headers: ['12-Resource Trace (T0..T2)', 'Max', 'Holding at t0', 'Still Needs', 'Effect of Granting T2 +1 at t1'],
          rows: [
            ['T0', '10', '5', '5', 'Must wait once Free drops to 2 (only 4 after T1 finishes)'],
            ['T1', '4', '2', '2', 'Can finish (Free becomes 4)'],
            ['T2', '9', '2 (then 3)', '7 (then 6)', 'Wait at t0 kept safe <T1, T0, T2>; granting 3rd unit turns state UNSAFE'],
          ],
        },
      },
      {
        heading: '3. RAG Claim-Edge Algorithm & Banker’s Algorithm (§8.6.2–8.6.3)',
        bullets: [
          {
            term: 'Single-Instance Avoidance (Claim Edges)',
            text: 'Dashed claim edge Ti ⇢ Rj declares a future possible request. Convert to request edge on request, and grant ONLY if turning it into an assignment edge Rj → Ti creates no cycle (O(n²) cycle check).',
          },
          {
            term: 'Banker’s Structures (n threads, m resource types)',
            text: 'Available[m], Max[n][m], Allocation[n][m], and Need[n][m] = Max − Allocation.',
          },
          {
            term: 'Safety Check — O(m × n²)',
            text: 'Initialize Work = Available and all Finish[i] = false. Repeatedly find i with Finish[i] == false and Need[i] <= Work; set Work += Allocation[i], Finish[i] = true. Safe iff all Finish[i] == true.',
          },
          {
            term: 'Resource-Request Algorithm (Pretend, Then Check)',
            text: '1) Check Request[i] <= Need[i] (else error). 2) Check Request[i] <= Available (else wait). 3) Tentatively update Available -= Request, Allocation[i] += Request, Need[i] -= Request. 4) Run Safety Check; commit if safe, restore & wait if unsafe.',
          },
        ],
      },
    ],
    walkthroughTitle: 'Banker’s Algorithm Snapshot & Request1 = (1, 0, 2) (OSC §8.6.3.3)',
    walkthroughSteps: [
      {
        tag: 'Compute Need',
        line: 'Need = Max − Allocation: T0(7,4,3), T1(1,2,2), T2(6,0,0), T3(0,1,1), T4(4,3,1); Available = (3,3,2)',
        why: 'Subtract each row of Allocation from Max before checking any requests.',
      },
      {
        tag: 'Initial Safety',
        line: 'Work: (3,3,2) +T1(2,0,0)=(5,3,2) +T3(2,1,1)=(7,4,3) +T4(0,0,2)=(7,4,5) +T2(3,0,2)=(10,4,7) +T0(0,1,0)=(10,5,7)',
        why: 'All 5 threads complete via <T1, T3, T4, T2, T0> and total resources (10,5,7) return cleanly.',
      },
      {
        tag: 'Pretend Req1=(1,0,2)',
        line: '(1,0,2) <= Need1(1,2,2) and <= Avail(3,3,2) -> New Avail=(2,3,0), Alloc1=(3,0,2), Need1=(0,2,0)',
        why: 'Both precondition vector inequalities hold element-by-element.',
      },
      {
        tag: 'Safety Verdict',
        line: 'GRANTED via <T1, T3, T4, T0, T2>; subsequent T0 Req(0,2,0) DENIED (unsafe)',
        why: 'From (2,3,0), T1 runs leaving (5,3,2), then T3, T4, T0, T2. Afterward Avail=(2,3,0) cannot satisfy any remaining Need after pretend T0(0,2,0) leaves (2,1,0) — only T3(0,1,1) fails, wait T3 needs C=1 > 0 so unsafe.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'deadlock-detect',
    number: 22,
    topic: 'ch8',
    title: 'Deadlock Detection & Recovery Strategies',
    source: 'OSC Ch. 8 (§8.7–8.8) · Unit 4 Slides (Detection & Recovery)',
    summary:
      'Detect single-instance deadlocks by collapsing RAGs into wait-for graphs, apply the O(m × n²) multi-instance detection matrix, balance detection frequency trade-offs, and evaluate termination vs. preemption recovery.',
    sections: [
      {
        heading: '1. Single-Instance Detection: Wait-For Graph (§8.7.1)',
        paragraphs: [
          'For 1-instance resources, remove resource vertices and collapse Ti → Rq and Rq → Tj into a direct edge Ti → Tj (“thread Ti waits for thread Tj”). A deadlock exists if and only if the wait-for graph contains a cycle, checked in O(n²) operations.',
        ],
        bullets: [
          {
            term: 'Real-World Tools',
            text: 'Linux BCC deadlock_detector traces pthread_mutex_lock/unlock calls to build a wait-for graph; Java JVM thread dumps (Ctrl+\\ or Ctrl+Break) automatically detect wait-for cycles among Java monitor locks.',
          },
        ],
      },
      {
        heading: '2. Multiple-Instance Detection Algorithm (§8.7.2)',
        paragraphs: [
          'Replaces Banker’s worst-case Need matrix with currently issued Request[n][m], answering “Are we deadlocked right now?” rather than “Could we deadlock later?”.',
        ],
        table: {
          headers: ['Dimension', 'Banker’s Avoidance', 'Multi-Instance Detection'],
          rows: [
            ['Matrix Checked', 'Need[i] <= Work (worst-case future)', 'Request[i] <= Work (current request only)'],
            ['Initial Finish[i]', 'Always false for every thread', 'false if Allocation[i] != 0; true if 0 (holds nothing)'],
            ['Optimistic Assumption', 'None (protects against worst case)', 'Assumes Request[i] <= Work means Ti will finish without more requests'],
            ['Complexity', 'O(m × n²)', 'O(m × n²)'],
          ],
        },
        callout: {
          kind: 'info',
          label: 'Detection Frequency (§8.7.3)',
          text: 'Running detection on every ungranted request pinpoints the request/thread that completed the cycle, but incurs heavy CPU cost. Running periodically (e.g., hourly or when CPU utilization drops below 40%) reduces overhead, though multiple cycles may accumulate before detection.',
        },
      },
      {
        heading: '3. Deadlock Recovery (§8.8)',
        bullets: [
          {
            term: 'Termination: Abort All vs. One-at-a-Time',
            text: 'Aborting all deadlocked threads guarantees cycle elimination at high lost-work cost. Aborting one minimum-cost victim at a time preserves work but forces an O(m × n²) detection rerun after each abort. Risk: leaving shared data/files corrupted behind unlocked mutexes.',
          },
          {
            term: 'Victim Selection Cost Factors',
            text: '1) Thread priority, 2) CPU time consumed & remaining, 3) count/type of resources held (easy vs. hard to preempt), 4) resources still needed to finish, and 5) total processes needing termination. (MySQL aborts transactions modifying the fewest rows.)',
          },
          {
            term: 'Resource Preemption (3 Issues)',
            text: '1) Selecting a victim (minimize cost), 2) Rollback (total abort-and-restart is simplest; partial rollback needs checkpoints), and 3) Starvation (include rollback count in the victim cost factor so the same thread is not repeatedly preempted).',
          },
        ],
      },
    ],
    walkthroughTitle: 'Multi-Instance Detection: One Extra Request Freezes 4 Threads (OSC §8.7.2)',
    walkthroughSteps: [
      {
        tag: 'Before Request',
        line: 'Alloc: T0(010), T1(200), T2(303), T3(211), T4(002) | Req: T0(000), T1(202), T2(000), T3(100), T4(002) | Avail(000)',
        why: 'Even with Available=(0,0,0), T0 and T2 have Request=(0,0,0) <= Work. Reclaiming T0 raises Work=(0,1,0); then T2->(3,1,3), T3->(5,2,4), T1->(7,2,4), T4->(7,2,6). Finish is true for all: NO deadlock.',
      },
      {
        tag: 'Event',
        line: 'Thread T2 requests 1 more instance of C -> Request2 changes from (0,0,0) to (0,0,1).',
        why: 'T2 can no longer finish immediately with Work=(0,0,0).',
      },
      {
        tag: 'Re-run Detection',
        line: 'Only T0 has Request0=(0,0,0) <= Work=(0,0,0). Reclaim T0 -> Work becomes (0,1,0).',
        why: 'Compare remaining Requests against Work=(0,1,0): T1(202), T2(001), T3(100), T4(002) all exceed (0,1,0)!',
      },
      {
        tag: 'Verdict',
        line: 'Finish = [true, false, false, false, false] -> DEADLOCKED SET = {T1, T2, T3, T4}',
        why: 'T1, T2, T3, and T4 are all deadlocked; recovering requires aborting or preempting at least one thread from this 4-thread cycle.',
        isAnswer: true,
      },
    ],
  },
];
