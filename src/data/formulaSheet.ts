import { FormulaSection } from '../types/exam';

export const FORMULA_SECTIONS: FormulaSection[] = [
  {
    id: 'ch1-ch2-basics',
    topic: 'Topic 1 (Unit 1) · Ch 1–2 · Foundations & OS Structures',
    title: 'Hardware Protection, Traps & Structures',
    items: [
      {
        label: 'Dual-Mode Bit',
        rule: 'mode bit = 0 → Kernel mode (all instructions allowed) | mode bit = 1 → User mode (privileged instructions trap as illegal)',
      },
      {
        label: 'Interrupt vs Trap',
        rule: 'Interrupt = asynchronous hardware device signal | Trap / Exception = synchronous software error or explicit system-call request',
      },
      {
        label: 'Storage Speed Order',
        rule: 'Registers > SRAM Cache > Main Memory (DRAM, volatile) > NVM / SSD > Hard Disk Drive (HDD) > Optical / Magnetic Tape',
      },
      {
        label: 'System-Call Params',
        rule: '3 methods: (1) CPU registers, (2) memory block/table address in register, (3) pushed/popped on stack',
      },
      {
        label: 'Policy vs Mechanism',
        rule: 'Mechanism = HOW to do something (timer hardware, kernel dispatcher) | Policy = WHAT will be done (priorities, quantum length)',
      },
    ],
  },
  {
    id: 'ch3-proc-ipc',
    topic: 'Topic 2.1 (Unit 2) · Ch 3 · Processes & IPC',
    title: 'fork(), States, Circular Buffer & RPC',
    items: [
      {
        label: 'Sequential fork() Count',
        rule: 'n unconditional fork() calls → 2^n total processes (2^n − 1 child processes). Parent gets child PID > 0; child gets 0.',
      },
      {
        label: '5-State I/O Rule',
        rule: 'Waiting → Ready on I/O or event completion (NEVER directly Waiting → Running!). Timer preempt: Running → Ready.',
      },
      {
        label: 'Zombie vs Orphan',
        rule: 'Zombie = terminated child before parent calls wait() | Orphan = running child whose parent exited (adopted by init/systemd).',
      },
      {
        label: 'Circular Bounded Buffer',
        rule: 'Empty: in == out | Full: (in + 1) % BUFFER_SIZE == out | Max items stored simultaneously = BUFFER_SIZE − 1',
      },
      {
        label: 'Shared Mem vs Message Passing',
        rule: 'Shared mem: fast memory speed after setup, user synchronizes | Message passing: kernel send/receive copies, ideal for small data / distributed systems',
      },
    ],
  },
  {
    id: 'ch4-threads',
    topic: 'Topic 2.1 (Unit 2) · Ch 4 · Threads & Concurrency',
    title: "Thread Sharing & Amdahl's Law",
    items: [
      {
        label: 'Per-Thread Private State',
        rule: 'Thread ID + Program Counter (PC) + Register Set + Private Stack (TLS optional)',
      },
      {
        label: 'Process-Shared State',
        rule: 'Code section (text) + Data/BSS globals + Heap allocations + Open files & signal handlers',
      },
      {
        label: "Amdahl's Law",
        rule: 'speedup ≤ 1 / (S + (1 − S) / N), where S = serial fraction (0..1), N = processing cores | Upper limit as N → ∞ is 1 / S',
      },
      {
        label: 'Thread Mapping Models',
        rule: 'Many-to-One: 1 blocking syscall blocks all, no multicore parallelism | One-to-One (Linux/Windows): full concurrency & parallelism | Many-to-Many: M user → N kernel',
      },
      {
        label: 'Linux clone() Flags',
        rule: 'CLONE_VM (memory), CLONE_FS (filesystem), CLONE_FILES (open FDs), CLONE_SIGHAND (signals) — set for threads, unset for fork()',
      },
    ],
  },
  {
    id: 'ch5-metrics',
    topic: 'Topic 3 (Unit 3) · Ch 5 · CPU Scheduling Metrics',
    title: 'Core Timing Formulas & Averages',
    items: [
      {
        label: 'Turnaround Time (TAT)',
        rule: 'TAT = CT − AT   (Completion Time minus Arrival Time)',
      },
      {
        label: 'Waiting Time (WT)',
        rule: 'WT = TAT − BT = CT − AT − BT   (Ready-queue wait time; never use CT − BT when AT > 0)',
      },
      {
        label: 'Response Time (RT)',
        rule: 'RT = First CPU Start Time − AT   (Measures interactive latency; equals WT in non-preemptive runs)',
      },
      {
        label: 'CPU Utilization',
        rule: 'Utilization = Busy Time / Total Elapsed Time = Σ BT / max(CT)   (idle and cs count in Total, not Busy)',
      },
      {
        label: 'Throughput',
        rule: 'Throughput = Number of Completed Processes / Total Elapsed Time',
      },
      {
        label: 'Sanity Check & WT Shortcuts',
        rule: 'Avg TAT = Avg WT + Avg BT | Preemptive WT shortcut: WT = last_start − executed_before − AT | RR shortcut: WT = last_start − AT − (preemptions × q)',
      },
    ],
  },
  {
    id: 'ch5-rules',
    topic: 'Topic 3 (Unit 3) · Ch 5 · Algorithm Rules & Ties',
    title: 'Paper Tie-Breaking & Scheduling Policies',
    items: [
      {
        label: 'Default Tie-Breaker',
        rule: 'Smallest key first; if keys tie → earlier Arrival Time (AT) wins; if still tied → lower process ID / table index.',
      },
      {
        label: 'SRTF Preemption Rule',
        rule: 'Compare new arrival burst vs. running process remaining time. Preempt ONLY if STRICTLY shorter (<, not ≤).',
      },
      {
        label: 'Priority Convention',
        rule: 'Course default: smaller integer = higher priority (1 beats 2). Ties break by earlier AT, then lower ID.',
      },
      {
        label: 'RR Simultaneous Arrival Tie',
        rule: 'Default: new arrival at tick t queues BEFORE the process whose quantum expired at tick t. Empty ready queue keeps CPU without cs cost.',
      },
      {
        label: 'Switch Cost: Standard cs vs Lecture δ',
        rule: 'Standard cs: ONLY between distinct processes (A → B), never at t = 0 or after idle | Lecture δ style: δ before EVERY dispatch incl. 1st → η = Useful(ΣBT) / Total',
      },
    ],
  },
  {
    id: 'ch5-advanced',
    topic: 'Topic 3 (Unit 3) · Ch 5 · Prediction, Real-Time & Queueing',
    title: 'Burst Prediction, RM/EDF, CFS & Little’s Law',
    items: [
      {
        label: 'Exponential Burst Averaging',
        rule: 'τ_{n+1} = α · t_n + (1 − α) · τ_n   (t_n = last actual burst, τ_n = last prediction, 0 ≤ α ≤ 1; older terms decay geometrically by (1 − α)^j)',
      },
      {
        label: 'RR Bounds & Efficiency',
        rule: 'Max wait per turn ≤ (n − 1) × q | 1 job using k quanta incurs k − 1 switches | Efficiency ≈ q / (q + cs); ~80% of bursts should be < q',
      },
      {
        label: 'Rate-Monotonic (RM) Bound',
        rule: 'Static priority = 1 / period (shorter period = higher priority). Utilization bound = N(2^{1/N} − 1) → ln(2) ≈ 69.3% as N → ∞.',
      },
      {
        label: 'Earliest-Deadline-First (EDF)',
        rule: 'Dynamic priority = closest deadline gets highest priority. Theoretically optimal: can achieve up to 100% CPU utilization.',
      },
      {
        label: "Little's Law (Queueing)",
        rule: 'n = λ × W   (n = average queue length, λ = average arrival rate, W = average waiting time in queue)',
      },
      {
        label: 'Linux CFS',
        rule: 'Tracks weighted virtual runtime (vruntime) in a red-black tree; next task is always the leftmost node (lowest vruntime).',
      },
    ],
  },
  {
    id: 'ch6-sync',
    topic: 'Topic 2.2 (Unit 2) · Ch 6 · Synchronization Tools',
    title: 'Critical Section, Hardware Atomics, Semaphores & Monitors',
    items: [
      {
        label: '3 Critical-Section Rules',
        rule: '(1) Mutual Exclusion (≤ 1 in CS) · (2) Progress (non-remainder contenders decide next entry without delay) · (3) Bounded Waiting (finite bypass limit)',
      },
      {
        label: "Peterson's & Memory Barriers",
        rule: 'flag[i] = true; turn = j; while (flag[j] && turn == j);   | Fails on modern multicore without memory barriers due to instruction/store reordering.',
      },
      {
        label: 'CAS Spinlock Pattern',
        rule: 'while (compare_and_swap(&lock, 0, 1) != 0);   // Atomic: sets lock=1 only if lock==0, returns old value; busy-waits cleanly on multicore short holds.',
      },
      {
        label: 'Blocking Semaphore Meaning',
        rule: 'wait(S): S.value--; if (S.value < 0) block(S.list)   | Negative value −k means EXACTLY k processes are blocked in S.list.',
      },
      {
        label: 'Monitor Wait Re-check Rule',
        rule: 'Signal-and-Continue (Pthreads/Java): ALWAYS wrap wait inside `while (!cond)` rather than `if (!cond)` because state can change before re-entry.',
      },
    ],
  },
  {
    id: 'ch7-patterns',
    topic: 'Topic 2.2 (Unit 2) · Ch 7 · Classic Problems & APIs',
    title: 'Bounded Buffer, Dining Philosophers, POSIX, Java & Lock-Free',
    items: [
      {
        label: 'Bounded Buffer Init & Order',
        rule: 'mutex = 1, empty = n, full = 0   | Producer: wait(empty) → wait(mutex) → add → signal(mutex) → signal(full)   (Reversing waits deadlocks!).',
      },
      {
        label: 'Readers–Writers Variants',
        rule: 'First RW: readers shared freely unless writer holds lock (writers can starve) | Second RW: waiting writer blocks incoming readers (readers can starve).',
      },
      {
        label: 'Dining Philosophers Remedies',
        rule: 'All pick left first → deadlock cycle | Fix: seat ≤ 4 of 5, asymmetric odd/even pickup, atomic both-chopsticks check, or Monitor test(i) + self[i].',
      },
      {
        label: 'POSIX & Java Primitives',
        rule: 'POSIX: pthread_cond_wait(&c, &m) in while + sem_open (named) / sem_init (unnamed) | Java: synchronized (Entry Set + Wait Set) or ReentrantLock + finally.',
      },
    ],
  },
  {
    id: 'ch8-deadlocks',
    topic: 'Unit 4 · Ch 8 · Deadlocks & Resource Allocation',
    title: 'Deadlock Conditions, RAG Cycles, Banker’s Algorithm & Detection',
    items: [
      {
        label: '4 Necessary Conditions (ALL Required)',
        rule: '(1) Mutual Exclusion  (2) Hold and Wait  (3) No Preemption  (4) Circular Wait   | Break Circular Wait practically via strict lock order F(R_j) > F(R_i).',
      },
      {
        label: 'RAG vs. Wait-For Graph Rules',
        rule: 'No cycle ⇒ No deadlock  | Single-instance cycle (or Wait-For cycle, O(n^2)) ⇔ Deadlock  | Multi-instance cycle ⇒ Deadlock MAY exist (only necessary).',
      },
      {
        label: "Banker's Equations & Safe State",
        rule: 'Need = Max − Allocation   | Safe iff ∃ sequence <T_0..T_{n-1}> where Need_i ≤ Work, updating Work += Allocation_i.   | Complexity: O(m · n^2).',
      },
      {
        label: 'Resource-Request Check (Banker)',
        rule: '1) Request_i ≤ Need_i  2) Request_i ≤ Available  3) Pretend: Available−=Req, Alloc+=Req, Need−=Req  4) Grant ONLY if Safety passes; else restore & wait.',
      },
      {
        label: 'Avoidance vs. Multi-Instance Detection',
        rule: 'Banker tests Need_i (worst-case future) with all Finish=false  | Detection tests Request_i (now) with Finish[i]=true if Allocation_i==0; complexity O(m · n^2).',
      },
    ],
  },
  {
    id: 'ch9-memory',
    topic: 'Unit 5 Part A · Ch 9 · Main Memory',
    title: 'MMU Protection, Contiguous Allocation, Paging & TLB EAT',
    items: [
      {
        label: 'Hardware Address Protection',
        rule: 'base ≤ physical address < base + limit   (Otherwise trap: addressing error).  MMU execution-time relocation: physical = logical + relocation_reg.',
      },
      {
        label: '50-Percent Rule (External Frag)',
        rule: 'First Fit loses ≈ 0.5 N holes for N allocated blocks ⇒ 0.5N / (N + 0.5N) = 1/3 of total memory rendered unusable by external fragmentation.',
      },
      {
        label: 'Paging Address Split (Page Size P = 2^n)',
        rule: 'p = floor(logical ÷ P),   d = logical mod P   | Example (1 KB = 1024): 3085 → (p=3, d=13);  42095 → (p=41, d=111)   | Physical = f × P + d.',
      },
      {
        label: 'TLB Effective Access Time (EAT)',
        rule: 'EAT = α · (ma) + (1 − α) · (2 · ma)   [or α(t+m)+(1−α)(t+2m)]  | ma=10 ns: 80%→12 ns · 95%→10.5 ns · 99%→10.1 ns.',
      },
      {
        label: 'Inverted Page Table Scaling',
        rule: 'Standard PT = 2^(V_bits − Page_bits) entries PER process  | Inverted PT = ONE table of Physical_RAM / Page_Size entries globally (<pid, p>).',
      },
    ],
  },
  {
    id: 'ch10-vm',
    topic: 'Unit 5 Part B · Ch 10 · Virtual Memory',
    title: 'Demand Paging EAT, Replacement, Frame Allocation & Working Sets',
    items: [
      {
        label: 'Demand-Paging EAT',
        rule: 'EAT = (1 − p) × ma + p × t_page_fault   | ma=200ns, pf=8ms: p=0.001 → 8.2 μs (40× slowdown).  <10% slowdown (≤220ns) requires p < 0.0000025 (<1/399,990).',
      },
      {
        label: 'Replacement Fault Benchmarks (3 Frames)',
        rule: 'OSC string (7,0,1,2,0,3,0,4,...): OPT = 9 ≤ LRU = 12 ≤ FIFO = 15  | Unit 5 Practice #4: OPT = 11 ≤ LRU = 15 ≤ FIFO = 16.',
      },
      {
        label: "Belady's Anomaly & Clock Order",
        rule: 'FIFO 1,2,3,4,1,2,5,1,2,3,4,5: 3 frames→9 faults, 4 frames→10 faults.  Enhanced Clock victim order: (0,0) → (0,1) → (1,0) → (1,1).',
      },
      {
        label: 'Frame Allocation Formulas',
        rule: 'Equal: floor(m ÷ n)  | Proportional: a_i = (s_i / S) × m  (62 frames, 10 & 127 pages → 4 & 57 frames)  | Working-Set thrash trigger: D = Σ WSS_i > m.',
      },
    ],
  },
  {
    id: 'ch11-storage',
    topic: 'Unit 5 Part C · Ch 11 · Mass-Storage & RAID',
    title: 'HDD/NVM Metrics, Disk Scheduling & RAID / MTTDL Math',
    items: [
      {
        label: 'Disk Positioning & Disk Queue Benchmarks',
        rule: 'Positioning = Seek + Rotational Latency   | 0–199, start 53, queue 98,183,37,122,14,124,65,67: FCFS=640 · SCAN(→0)=236 · SCAN(→199)=331 · C-SCAN=382 (183 svc).',
      },
      {
        label: 'Striping & Array Failure Rates',
        rule: 'Block-level striping: block i → drive (i mod n) + 1   | N-drive MTBF = Single_MTBF / N   (100 drives × 100,000h = 1,000h = 41.66 days).',
      },
      {
        label: 'Mirrored MTTDL Formula',
        rule: 'MTTDL(mirror) = MTBF^2 / (2 × MTTR)   | Example: 100,000^2 / (2 × 10) = 500 × 10^6 h ≈ 57,000 years (assumes independent failures).',
      },
      {
        label: 'RAID Protection & Small-Write Cost',
        rule: '0: 0 fail · 1: 1/pair · 4/5: 1 fail (4 accesses for small RMW write) · 6: 2 fails (P+Q Galois) · 1+0 isolates 1 drive vs. 0+1 drops entire stripe.',
      },
    ],
  },
  {
    id: 'ch12-io',
    topic: 'Unit 5 Part C · Ch 12 · I/O Systems',
    title: 'Hardware Bus Throughput, Vectors, DMA & I/O Layering',
    items: [
      {
        label: 'Controller Registers & Polling Cycle',
        rule: '4 registers: status, control, data-in, data-out  | 3-instruction poll loop (read, AND, branch) checks `busy` bit while `command-ready` coordinates host↔controller.',
      },
      {
        label: 'PCIe & Interrupt Vector Partitioning',
        rule: 'PCIe Gen3 x8 full-duplex throughput = 8 GB/s (Gen3 x16 = 16 GB/s)  | Intel vectors: 0–31 nonmaskable (14 = page fault); 32–255 maskable IRQs (chaining + FLIH/SLIH).',
      },
      {
        label: 'DMA & Vectored I/O',
        rule: 'DMA uses `DMA-request`/`DMA-acknowledge` + scatter-gather command blocks (1 IRQ per transfer, bus cycle stealing)  | `readv()`/`writev()` avoids double copies.',
      },
      {
        label: 'UNIX I/O Resolution & STREAMS',
        rule: 'Path → mount table → `/dev` `<major (driver), minor (unit)>` | `ioctl()` escapes to driver & pushes STREAMS modules (stream head ↔ read/write queues ↔ driver end).',
      },
    ],
  },
];
