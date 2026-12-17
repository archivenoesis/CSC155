import { ComparisonItem } from '../types/exam';

export const COMPARISONS_BANK: ComparisonItem[] = [
  /* ================= Chapter 1 ================= */
  {
    id: 'cmp-interrupt-trap',
    topic: 'ch1',
    lessonId: 'os-intro',
    title: 'Hardware Interrupt vs. Software Trap (Exception)',
    realDifference:
      'Hardware interrupts arrive asynchronously from external devices over bus lines; traps/exceptions fire synchronously from the instruction currently executing on the CPU.',
    headers: ['Feature', 'Hardware Interrupt', 'Software Trap / Exception'],
    rows: [
      ['Origin', 'Device controller or hardware timer', 'Running CPU instruction (software)'],
      ['Timing', 'Asynchronous (can occur between any instructions)', 'Synchronous (tied strictly to a specific instruction)'],
      ['Maskability', 'Device lines can be maskable (Intel 32–255) or NMI (0–31)', 'Triggered intentionally (syscall) or by fault (divide by 0)'],
    ],
    examTrap:
      'A system call is NEVER a normal user function call—it triggers a synchronous trap that flips the mode bit 1 → 0.',
  },
  {
    id: 'cmp-multiprog-multitask',
    topic: 'ch1',
    lessonId: 'os-ops',
    title: 'Multiprogramming vs. Multitasking (Time Sharing)',
    realDifference:
      'Multiprogramming switches only when the active job waits (for I/O) to keep CPU utilization high; multitasking adds frequent timer preemption so interactive users share responsiveness.',
    headers: ['Dimension', 'Multiprogramming', 'Multitasking (Time Sharing)'],
    rows: [
      ['Primary Goal', 'Maximize CPU utilization (never leave CPU idle)', 'Minimize interactive response time for multiple tasks/users'],
      ['When CPU Switches', 'When running process blocks on I/O or terminates', 'Frequently on hardware timer quantum ticks OR I/O waits'],
      ['Interactive Support', 'Batch-oriented; one long job runs until it waits', 'Human users interact live with multiple apps at once'],
    ],
  },
  {
    id: 'cmp-virt-emu',
    topic: 'ch1',
    lessonId: 'os-ops',
    title: 'Virtualization vs. Instruction Emulation',
    realDifference:
      'Virtualization executes guest OS instructions compiled for the same host CPU natively via a VMM; emulation translates instructions between completely different CPU ISAs.',
    headers: ['Dimension', 'Native Virtualization (VMM)', 'CPU Emulation (e.g., Rosetta)'],
    rows: [
      ['Guest vs. Host ISA', 'Identical CPU architecture (e.g., x86 guest on x86 host)', 'Different CPU architectures (e.g., PowerPC or ARM on x86)'],
      ['Execution Speed', 'Near-native hardware speed', 'Substantially slower due to dynamic instruction translation'],
      ['Typical Use Case', 'Running Linux & Windows VMs side by side on cloud hosts', 'Legacy app migration across processor generations'],
    ],
  },

  /* ================= Chapter 2 ================= */
  {
    id: 'cmp-policy-mechanism',
    topic: 'ch2',
    lessonId: 'os-arch-boot',
    title: 'Policy vs. Mechanism (and API vs. ABI)',
    realDifference:
      'Mechanism determines HOW a capability operates in kernel hardware/code; policy determines WHAT decision rules apply. API gives source portability; ABI gives binary portability.',
    headers: ['Concept Pair', 'Side A (Mechanism / API)', 'Side B (Policy / ABI)'],
    rows: [
      ['Core Question', 'Mechanism: HOW to do something (hardware timer interrupt)', 'Policy: WHAT to do (assign 20 ms vs. 100 ms quantum)'],
      ['Change Frequency', 'Rarely changes once implemented stably in kernel', 'Changes frequently across workloads, users, or priority tuning'],
      ['Portability Scope', 'API (POSIX/Win32): source code recompiles across OSes', 'ABI (calling conventions/ELF): compiled binary runs directly'],
    ],
  },
  {
    id: 'cmp-kernel-archs',
    topic: 'ch2',
    lessonId: 'os-arch-boot',
    title: 'Monolithic vs. Microkernel vs. Loadable Kernel Modules (LKM)',
    realDifference:
      'Monolithic kernels put everything in one privileged space for speed; microkernels isolate services in user space using IPC messages; LKMs load modularly straight into kernel space.',
    headers: ['Attribute', 'Monolithic Kernel', 'Microkernel (e.g., Mach)', 'Loadable Modules (Linux LKMs)'],
    rows: [
      ['Where Drivers/FS Run', 'Inside single kernel address space', 'As isolated user-space servers', 'Dynamically loaded into kernel address space'],
      ['Subsystem Call Cost', 'Fast direct C function calls', 'Slower user↔kernel IPC message passing', 'Fast direct calls after module is loaded'],
      ['Fault Isolation & Flexibility', 'Driver bug crashes kernel; rigid builds', 'High fault containment & easy extension', 'Modular add/remove without reboot; shares kernel trust'],
    ],
    examTrap:
      'Do NOT say LKMs rely on user-space message passing like microkernels—LKMs communicate inside kernel space just like monolithic code.',
  },
  {
    id: 'cmp-dbg-tools',
    topic: 'ch2',
    lessonId: 'os-arch-boot',
    title: 'Core Dump vs. Kernel Crash Dump & Counters vs. Tracing',
    realDifference:
      'Core dumps save failing user process RAM to a regular file; kernel crash dumps write kernel RAM to a raw disk/swap partition because the file system itself may be broken.',
    headers: ['Diagnostic Mechanism', 'User Process Tool', 'Kernel / Whole-System Tool'],
    rows: [
      ['Post-Mortem Failure Capture', 'Core dump saved to user file on app crash', 'Crash dump written to unmounted raw partition on panic'],
      ['Aggregate Metrics vs. Event Trace', 'top / ps / strace (per-process syscall tracing)', 'vmstat / iostat counters vs. BCC/eBPF live kernel probes'],
      ['Kernel Data Exposure', 'gdb inspects user variables & call stack', '/proc pseudo-filesystem exposes live kernel counters safely'],
    ],
  },

  /* ================= Chapter 3 ================= */
  {
    id: 'cmp-fork-exec',
    topic: 'ch3',
    lessonId: 'proc',
    title: 'fork() vs. exec() & Zombie vs. Orphan Processes',
    realDifference:
      'fork() clones an existing process (returning 0 in child, child PID in parent); exec() overwrites the current memory image with a brand-new program. Zombies await parent wait(); orphans lost their parent.',
    headers: ['Concept Pair', 'First Concept (fork / Zombie)', 'Second Concept (exec / Orphan)'],
    rows: [
      ['Process Creation Action', 'fork(): creates duplicate child process (2^n after n calls)', 'exec(): replaces caller’s text/data/heap/stack with new binary'],
      ['Return Value Behavior', 'Returns 0 to child, positive child PID to parent', 'Does NOT return on success (only returns -1 on error)'],
      ['Unusual Child State', 'Zombie: child exited, parent has NOT called wait() yet', 'Orphan: child still runs after parent exited → adopted by init/systemd'],
    ],
    examTrap:
      'Wait-free child exit makes a ZOMBIE (not an orphan!). Parent exit while child lives makes an ORPHAN.',
  },
  {
    id: 'cmp-shm-msg',
    topic: 'ch3',
    lessonId: 'ipc',
    title: 'Shared Memory IPC vs. Message Passing IPC',
    realDifference:
      'Shared memory uses the kernel only during initial setup and runs at direct memory speed afterward; message passing routes every send/receive through kernel system calls.',
    headers: ['Dimension', 'Shared Memory (shm_open + mmap)', 'Message Passing (send / receive)'],
    rows: [
      ['Kernel Intervention', 'Setup only; subsequent reads/writes stay in user space', 'Every message copy requires kernel system call'],
      ['Synchronization Burden', 'App programmers must prevent conflicting concurrent writes', 'Kernel synchronizes queue/copy mechanics cleanly'],
      ['Best Fit Workload', 'Large, frequent data exchange on the same machine', 'Small control messages, fault isolation, distributed nodes'],
    ],
  },
  {
    id: 'cmp-pipes',
    topic: 'ch3',
    lessonId: 'ipc',
    title: 'Ordinary Pipe vs. Named Pipe (FIFO)',
    realDifference:
      'Ordinary pipes connect parent-child processes temporarily while descriptors stay open; named pipes (FIFOs) sit in the file system so unrelated processes can communicate persistently.',
    headers: ['Dimension', 'UNIX Ordinary Pipe (pipe)', 'UNIX Named Pipe (mkfifo)'],
    rows: [
      ['Process Relationship', 'Requires parent-child ancestry (inherited file descriptors)', 'Any unrelated processes on the same machine'],
      ['Directory Presence & Lifetime', 'Anonymous; destroyed once all endpoints close', 'Named file-system entry; persists until deleted'],
      ['Directionality (UNIX vs Win)', 'Strictly unidirectional (fd[0] read, fd[1] write)', 'UNIX FIFO is half-duplex same host; Windows named pipe is full-duplex/network'],
    ],
  },

  /* ================= Chapter 4 ================= */
  {
    id: 'cmp-conc-par',
    topic: 'ch4',
    lessonId: 'threads',
    title: 'Concurrency vs. Parallelism & Data vs. Task Parallelism',
    realDifference:
      'Concurrency allows multiple tasks to make progress (even time-sliced on 1 core); parallelism runs multiple tasks at the exact same physical instant on separate cores.',
    headers: ['Dimension', 'Concurrency / Data Parallelism', 'Parallelism / Task Parallelism'],
    rows: [
      ['Hardware Requirement', 'Concurrency works on 1+ cores via context switching', 'Parallelism requires 2+ cores executing simultaneously'],
      ['Workload Decomposition', 'Data parallelism: split large array across cores (same op)', 'Task parallelism: assign distinct operations to separate threads'],
      ['Scalability Ceiling', "Both remain bounded by Amdahl's serial fraction (limit = 1/S)", 'Adding cores helps parallelizable parts without fixing serial bottlenecks'],
    ],
  },
  {
    id: 'cmp-thread-models',
    topic: 'ch4',
    lessonId: 'threads',
    title: 'Many-to-One vs. One-to-One vs. Many-to-Many Thread Models',
    realDifference:
      'Many-to-One stalls the whole process on a blocking syscall and lacks multicore parallelism; One-to-One enables full parallelism & blocking isolation at the cost of kernel thread overhead.',
    headers: ['Attribute', 'Many-to-One', 'One-to-One (Linux / Win)', 'Many-to-Many'],
    rows: [
      ['User : Kernel Mapping', 'Many user threads → 1 kernel thread', '1 user thread → 1 kernel thread', 'M user threads → N kernel threads (N ≤ M)'],
      ['On Blocking Syscall', 'Blocks ENTIRE process immediately', 'Other threads continue uninterrupted', 'Kernel schedules another thread from pool'],
      ['Multicore Parallelism', 'No (runs on 1 core at a time)', 'Yes (scales cleanly across all cores)', 'Yes (up to N concurrent kernel threads)'],
    ],
  },
  {
    id: 'cmp-cancel-fork',
    topic: 'ch4',
    lessonId: 'thr-lib',
    title: 'Deferred vs. Asynchronous Thread Cancellation',
    realDifference:
      'Asynchronous cancellation kills a thread instantaneously—risking leaked resources or torn data; deferred cancellation sets a pending flag acted upon only at safe cancellation points.',
    headers: ['Property', 'Asynchronous Cancellation', 'Deferred Cancellation (Default)'],
    rows: [
      ['Termination Timing', 'Immediate interruption at arbitrary instruction', 'Delays until thread hits safe point (e.g., pthread_testcancel)'],
      ['Shared Data / Lock Risk', 'High risk of corrupting shared structures or holding resources', 'Safe: thread cleans up resources before exiting'],
      ['API Recommendation', 'Avoid except in tightly controlled stateless loops', 'Default mode in Pthreads and Java interrupt() checks'],
    ],
  },

  /* ================= Chapter 5 ================= */
  {
    id: 'cmp-sched-disp',
    topic: 'ch5',
    lessonId: 'sch-found',
    title: 'CPU Scheduler vs. Dispatcher (and Non-Preemptive vs. Preemptive)',
    realDifference:
      'The scheduler chooses WHICH ready process runs next (policy); the dispatcher performs the context switch, flips mode to user, and jumps to the process PC (mechanism, incurring dispatch latency).',
    headers: ['Role / Mode', 'Scheduler / Non-Preemptive', 'Dispatcher / Preemptive'],
    rows: [
      ['Primary Job', 'Selects next ready process from ready queue', 'Switches PCB state, restores user mode bit, jumps to PC'],
      ['When CPU Yields', 'Voluntarily on Running→Waiting or exit()', 'Timer/arrival interrupts may force Running→Ready preemptively'],
      ['Metric / Latency Cost', 'Low switch overhead; risks convoy/long interactive waits', 'Low response time; incurs dispatch latency & requires shared-data care'],
    ],
  },
  {
    id: 'cmp-fcfs-sjf-srtf-rr',
    topic: 'ch5',
    lessonId: 'sch-rr',
    title: 'FCFS vs. SJF vs. SRTF vs. Round Robin',
    realDifference:
      'FCFS favors arrival order (convoy risk), SJF/SRTF minimize average waiting time (starvation risk), and Round Robin enforces bounded interactive response time using quantum q.',
    headers: ['Algorithm', 'Preemptive?', 'Key Advantage', 'Major Trade-off / Risk'],
    rows: [
      ['FCFS', 'No', 'Simple FIFO, zero starvation', 'Convoy effect: long bursts delay short bursts'],
      ['SJF', 'No', 'Provably optimal avg WT for static batch', 'Requires burst prediction; starves long jobs'],
      ['SRTF', 'Yes (strictly < rem)', 'Even lower avg WT with staggered arrivals', 'Higher context-switch count; starves long bursts'],
      ['Round Robin', 'Yes (timer quantum q)', 'Fast interactive response time, no starvation', 'Small q hurts efficiency q/(q+cs); large q mimics FCFS'],
    ],
  },
  {
    id: 'cmp-mlq-mlfq',
    topic: 'ch5',
    lessonId: 'sch-adv',
    title: 'Multilevel Queue (MLQ) vs. Multilevel Feedback Queue (MLFQ)',
    realDifference:
      'MLQ locks processes permanently into fixed queues by type; MLFQ dynamically demotes CPU hogs downward and promotes waiting/interactive processes via aging.',
    headers: ['Feature', 'Multilevel Queue (MLQ)', 'Multilevel Feedback Queue (MLFQ)'],
    rows: [
      ['Queue Membership', 'Fixed at creation (foreground/background stay separate)', 'Dynamic: processes move between queues by CPU behavior'],
      ['Starvation Risk', 'Lower-priority queues starve unless sliced', 'Solved cleanly by aging promotions upward over time'],
      ['Configurability', 'Simpler queue policy per static job type', 'Most general scheduler (tunes queues, quanta, upgrade/demote rules)'],
    ],
  },
  {
    id: 'cmp-rm-edf',
    topic: 'ch5',
    lessonId: 'sch-adv',
    title: 'Rate-Monotonic (RM) vs. Earliest-Deadline-First (EDF) Real-Time',
    realDifference:
      'Rate-Monotonic fixes static priorities inversely to task periods (capped ~69% utilization); EDF adjusts priorities dynamically to whichever task’s deadline arrives soonest (reaching 100%).',
    headers: ['Property', 'Rate-Monotonic (RM)', 'Earliest-Deadline-First (EDF)'],
    rows: [
      ['Priority Assignment', 'Static: priority = 1 / period (shorter period wins)', 'Dynamic: closest absolute deadline gets CPU immediately'],
      ['Theoretical Utilization Bound', 'N(2^{1/N} − 1) → ln(2) ≈ 69.3% for many tasks', 'Optimal: schedulable up to 100% total CPU utilization'],
      ['Implementation Simplicity', 'Low runtime overhead (priorities never recalculate)', 'Requires dynamic priority re-evaluation at deadline events'],
    ],
  },

  /* ================= Chapter 6 · Topic 2.2 (Synchronization Tools) ================= */
  {
    id: 'cmp-mutex-semaphore-monitor',
    topic: 'ch6',
    lessonId: 'sync-sem-mon',
    title: 'Mutex Spinlock vs. Blocking Semaphore vs. Monitor',
    realDifference:
      'A Mutex/Spinlock enforces simple single-thread ownership; a Semaphore tracks resource counts or ordering (`synch = 0`); a Monitor bundles lock + state + condition variables in the compiler so signal errors are harder.',
    examTrap:
      'In a Mutex, ONLY the acquiring thread may release it; in a Semaphore, Thread B routinely calls `signal()` to wake Thread A.',
    headers: ['Feature', 'Mutex Lock (Spin/Sleep)', 'Counting Semaphore', 'Monitor + Condition Var'],
    rows: [
      ['Ownership & State', 'Single boolean flag owned by acquiring thread', 'Integer count accessed via atomic wait()/signal()', 'Private ADT data guarded automatically by hidden lock'],
      ['Wait Behavior', 'Spinlocks busy-wait (burn CPU); OS mutexes sleep', 'Waiting-list implementation blocks into queue (negative count)', 'wait() releases monitor lock & sleeps in condition queue'],
      ['Best Fit / Pitfall', 'Short critical sections; spinlocks fail on 1 CPU', 'Resource pools & event ordering; wrong order causes deadlock', 'Complex invariants & Dining Philosophers; zero-count signals drop'],
    ],
  },
  {
    id: 'cmp-monitor-signaling',
    topic: 'ch6',
    lessonId: 'sync-sem-mon',
    title: 'Monitor Semantics: Signal-and-Wait vs. Signal-and-Continue',
    realDifference:
      'In Signal-and-Wait (Hoare), the signaler yields the monitor immediately to the woken waiter; in Signal-and-Continue (Mesa / Java / POSIX), the signaler finishes first, forcing the waiter to re-check its condition with `while`.',
    headers: ['Property', 'Signal-and-Wait (Hoare)', 'Signal-and-Continue (Mesa / Java / POSIX)'],
    rows: [
      ['Who Runs Inside Monitor Next?', 'Woken waiting thread runs immediately; signaler pauses', 'Signaling thread keeps monitor lock until it exits or waits'],
      ['Condition Check Loop', 'Single `if (!cond) x.wait()` stays true on resume', 'MUST use `while (!cond) wait()` in case state changed before re-entry'],
      ['Practical Adoption', 'Requires two extra monitor context switches per signal', 'Used in Pthreads (`pthread_cond_wait`) and Java (`synchronized`)'],
    ],
  },
  {
    id: 'cmp-liveness-hazards',
    topic: 'ch6',
    lessonId: 'sync-sem-mon',
    title: 'Deadlock vs. Starvation vs. Priority Inversion',
    realDifference:
      'Deadlock freezes a cycle permanently; Starvation skips a runnable thread indefinitely; Priority Inversion stalls a high-priority lock waiter because a medium-priority task preempts the low-priority lock holder.',
    headers: ['Hazard', 'Root Mechanism', 'Concrete Fix'],
    rows: [
      ['Deadlock', 'Circular wait for locks/semaphores held by blocked partners', 'Consistent lock ordering or deadlock-free monitor test()'],
      ['Starvation', 'Scheduling/queue order lets other threads jump ahead forever (e.g. LIFO stack)', 'FIFO waiting queues or priority aging'],
      ['Priority Inversion', 'Medium task M preempts Low task L while High task H waits for L’s lock', 'Priority Inheritance Protocol (boost L to H’s priority temporarily)'],
    ],
  },

  /* ================= Chapter 7 · Topic 2.2 (Synchronization Examples) ================= */
  {
    id: 'cmp-classic-sync-os',
    topic: 'ch7',
    lessonId: 'sync-impl',
    title: 'POSIX Named vs. Unnamed Semaphores & First vs. Second Readers–Writers',
    realDifference:
      'Unnamed semaphores (`sem_init`) live in shared memory for threads/related processes, whereas Named semaphores (`sem_open`) register in the OS namespace for unrelated processes; First vs. Second RW flips who can starve.',
    headers: ['Comparison Pair', 'Option A', 'Option B'],
    rows: [
      ['POSIX Semaphores', 'Unnamed (`sem_init`): threads or shared memory only', 'Named (`sem_open`): OS path lets unrelated processes attach'],
      ['Readers–Writers Bias', 'First RW: new readers bypass waiting writers (writers starve)', 'Second RW: waiting writer blocks new readers (readers starve)'],
      ['Lock vs. Lock-Free Alternatives', 'Explicit locks (`pthread_mutex`, `ReentrantLock`)', 'STM/HTM Transactional Memory rollback or immutable functional data'],
    ],
  },

  /* ================= Chapter 8 · Unit 4 (Deadlocks & Resource Allocation) ================= */
  {
    id: 'cmp-deadlock-strategies',
    topic: 'ch8',
    lessonId: 'deadlock-char',
    title: 'Deadlock Handling: Ignore vs. Prevention vs. Avoidance vs. Detection & Recovery',
    realDifference:
      'Ignoring skips OS runtime checks (leaving correctness to developers); Prevention structurally breaks one of the 4 necessary conditions; Avoidance checks every grant using declared `Max` claims; Detection & Recovery lets cycles form and breaks them via aborts or preemption.',
    examTrap:
      'Preventing Circular Wait via total lock ordering is the only broadly practical prevention scheme, yet dynamic object parameters like `transaction(from, to)` still deadlock if locks are not sorted by identity hash or address.',
    headers: ['Feature', 'Ignore (Ostrich)', 'Prevention (Order / Break Condition)', 'Avoidance (Banker’s / Claim RAG)', 'Detection & Recovery'],
    rows: [
      ['Core Mechanism', 'Do nothing in kernel; reboot or kill if hung', 'Deny 1 of 4 conditions (typically Circular Wait: `F(R_j) > F(R_i)`)', 'Require a priori `Max` claims; grant only if resulting state stays safe', 'Allow cycle; periodically check Wait-For Graph / matrix and break cycle'],
      ['Advance Info & Overhead', 'Zero runtime check overhead', 'Zero matrix checks; developer discipline only', 'Needs `Max` matrix + `O(m · n^2)` check per request', 'No `Max` needed; `O(n^2)` single or `O(m · n^2)` multi-instance check'],
      ['Utilization & Real Use', 'Highest normal speed; used by Linux & Windows', 'Lowers concurrency if coarse locks used; Linux `lockdep` audits order', 'Can block even when requested instances are currently free', 'Used by transactional DBMS (e.g., MySQL aborts fewest-row victim)'],
    ],
  },
  {
    id: 'cmp-deadlock-rag-banker',
    topic: 'ch8',
    lessonId: 'deadlock-avoid',
    title: 'RAG Cycle Rules vs. Wait-For Graph vs. Banker’s Algorithm vs. Multi-Instance Detection',
    realDifference:
      'A cycle in a single-instance RAG (or Wait-For Graph) is BOTH necessary and sufficient for deadlock, whereas in a multi-instance RAG a cycle is only necessary; Banker’s checks worst-case future `Need = Max - Allocation`, while Detection checks present `Request` under an optimistic finish assumption.',
    examTrap:
      'Unsafe state does NOT mean currently deadlocked—threads might release early or never ask for full `Max`. Unsafe means the OS can no longer guarantee a safe sequence if threads demand their maximum.',
    headers: ['Property', 'Single-Instance RAG / Wait-For', 'Multi-Instance RAG', 'Banker’s Algorithm (Avoidance)', 'Multi-Instance Detection'],
    rows: [
      ['Cycle Meaning / Check Basis', 'Cycle ⇔ Deadlock (necessary & sufficient)', 'Cycle ⇒ possible deadlock only (necessary, not sufficient)', 'Checks `Need_i ≤ Work` across worst-case future demands', 'Checks `Request_i ≤ Work` for currently pending requests only'],
      ['Time Complexity & Init', 'Wait-For Graph cycle search: `O(n^2)`', 'Graph inspection alone inconclusive when `k > 1`', '`O(m · n^2)` per request; all `Finish[i] = false` initially', '`O(m · n^2)`; `Finish[i] = true` initially if `Allocation_i == 0`'],
      ['Edge / State Semantics', 'Wait-For collapses `T_i → R_q → T_j` into `T_i → T_j`', 'Outside thread releasing extra instance can break cycle', 'Unsafe refuses even free requests; avoids deadlock beforehand', 'Optimistic assumption: unblocked threads release all `Allocation_i`'],
    ],
  },

  /* ================= Chapter 9 · Unit 5A (Main Memory) ================= */
  {
    id: 'cmp-alloc-frag',
    topic: 'ch9',
    lessonId: 'mem-binding-contig',
    title: 'Contiguous Placement Strategies & External vs. Internal Fragmentation',
    realDifference:
      'First Fit takes the first sufficient hole (fastest average search); Best Fit minimizes leftover sliver (creates tiny unusable holes unless exact fit saves a huge hole); Worst Fit splits the largest hole first (often strands large requests); Paging removes external fragmentation completely.',
    examTrap:
      'First Fit loses ~0.5 N blocks to external fragmentation (50-percent rule ⇒ 1/3 memory unusable). Paging has ZERO external fragmentation and suffers internal fragmentation ONLY in the last page of a process (average half a page).',
    headers: ['Dimension', 'First Fit', 'Best Fit', 'Worst Fit'],
    rows: [
      ['Selection Rule', 'First hole `≥ request` from scan start or roaming pointer', 'Smallest hole `≥ request` across entire list (or size-sorted)', 'Largest available hole in the list'],
      ['Typical Leftover & Speed', 'Fastest search; produces large free holes at tail', 'Tiny slivers unless coalesced; must scan full unsorted list', 'Fastest disappearance of big holes; poor in simulations'],
      ['Fragmentation Profile', 'External fragmentation (~50% rule); compaction needs dynamic binding', 'External fragmentation of tiny unallocatable gaps', 'Worst storage utilization on mixed workloads (e.g., strands 426 KB / 375 KB)'],
    ],
  },
  {
    id: 'cmp-page-tables',
    topic: 'ch9',
    lessonId: 'mem-tables-swap',
    title: 'Page Table Architectures: Hierarchical vs. Hashed vs. Inverted',
    realDifference:
      'Hierarchical page tables stay proportional to active virtual regions but multiply memory walks per TLB miss; Hashed tables handle sparse 64-bit spaces in near O(1); Inverted page tables bound table RAM strictly to physical frames (`m` entries total, not per-process).',
    examTrap:
      'With a TLB (hit ratio `α`), one-level paging needs `1` RAM access on hit (hardware parallel lookup) vs. `2` on miss; WITHOUT a TLB, a 4-level hierarchical page table costs `5` memory accesses (4 table levels + 1 data byte) per instruction reference!',
    headers: ['Architecture', 'Size Scaling', 'TLB-Miss Lookup Cost', 'Shared-Page Caveat & Use Case'],
    rows: [
      ['Hierarchical (Multi-Level)', 'Grows with virtual address space active per process (many per-process tables)', '`k + 1` memory reads for `k` levels (x86-64 uses 4-level / 5-level)', 'Easy shared frames across processes; high TLB-miss latency'],
      ['Hashed / Clustered', 'Proportional to allocated virtual pages in sparse 64-bit spaces', 'Hash virtual page number + walk short bucket chain (~1–2 reads)', 'Clustered entry stores e.g. 16 contiguous `page → frame` pairs per node'],
      ['Inverted Page Table', 'ONE global table sized to physical frames (`<pid, p>` per frame)', 'Requires auxiliary hash anchor to avoid `O(frames)` linear scan', 'Harder shared memory (each frame entry maps only 1 `<pid, p>`)'],
    ],
  },

  /* ================= Chapter 10 · Unit 5B (Virtual Memory) ================= */
  {
    id: 'cmp-page-replace',
    topic: 'ch10',
    lessonId: 'vm-replacement',
    title: 'Page Replacement: FIFO vs. OPT vs. LRU vs. Enhanced Second-Chance Clock',
    realDifference:
      'FIFO evicts the oldest resident page and can suffer Belady’s anomaly; OPT evicts farthest-future-use (provable lower bound, non-implementable); LRU uses farthest-past-use (stack algorithm, immune to Belady’s); Clock approximates LRU cheaply via `(ref, modify)` bits.',
    examTrap:
      'An Enhanced Second-Chance scan inspects up to 4 passes favoring clean unreferenced `(0,0)` before dirty unreferenced `(0,1)`—skipping writeback halves page-fault disk I/O!',
    headers: ['Algorithm', 'Victim Selection Rule', 'Belady Anomaly & Stack Property', 'Hardware Cost & Practicality'],
    rows: [
      ['FIFO', 'Longest time sitting in memory (head of queue)', 'NOT a stack algorithm — Belady’s anomaly possible (`1,2,3,4,1,2,5,1,2,3,4,5`: 3→9, 4→10)', 'Trivial queue pointer; ignores frequency/recency'],
      ['Optimal (OPT / MIN)', 'Longest time until NEXT reference in future', 'Stack algorithm — immune to Belady’s anomaly (minimum faults)', 'Impossible in online OS; offline benchmark floor'],
      ['LRU', 'Longest time since LAST reference (backward OPT)', 'Stack algorithm — immune to Belady’s anomaly', 'Exact form too costly per instruction (full counters or doubly linked stack)'],
      ['Clock / Enhanced `(R, M)`', 'Circular scan clearing `R=1→0`; prefers `(0,0)` → `(0,1)` → `(1,0)` → `(1,1)`', 'Degrades to FIFO if all reference bits stay `1`', 'Practical OS choice using hardware `ref` + dirty `modify` bits'],
    ],
  },
  {
    id: 'cmp-thrash-kernel-alloc',
    topic: 'ch10',
    lessonId: 'vm-alloc-thrash',
    title: 'Thrashing Control (Working-Set vs. PFF) & Kernel Allocators (Buddy vs. Slab)',
    realDifference:
      'Global replacement steals frames across processes for higher throughput, whereas Local replacement isolates thrashing; Working-Set sums active pages over window Δ (`D = Σ WSS_i`), whereas PFF reacts directly to measured fault rate bounds; Slab avoids Buddy’s power-of-2 internal waste.',
    headers: ['Comparison Axis', 'Option A', 'Option B'],
    rows: [
      ['Frame Pool Scope', 'Global replacement: higher utilization, fault rate depends on neighbors', 'Local replacement: isolates each process; prevents cascading thrashing'],
      ['Thrashing Control', 'Working-Set (`Δ`): suspend a process when `Σ WSS_i > m` frames', 'Page-Fault Frequency (PFF): give frame above upper bound; reclaim below lower bound'],
      ['Kernel Memory Allocation', 'Buddy System: power-of-2 coalescing (up to 50% internal fragmentation)', 'Slab Allocator: pre-initialized object caches (`task_struct`, inodes) = 0 internal frag'],
    ],
  },

  /* ================= Chapter 11 · Unit 5C (Mass-Storage & RAID) ================= */
  {
    id: 'cmp-hdd-nvm-sched',
    topic: 'ch11',
    lessonId: 'storage-sched',
    title: 'Storage Media (HDD vs. NVM/SSD) & I/O Scheduling (FCFS, SCAN, C-SCAN, Linux)',
    realDifference:
      'HDD random-access time is dominated by mechanical seek + rotational latency (hundreds of IOPS), making elevator sorting (SCAN / C-SCAN) vital; NVM/SSD has zero moving heads (hundreds of thousands of IOPS) but cannot overwrite pages without block erase, causing GC write amplification.',
    examTrap:
      'Watch C-SCAN direction and return-sweep convention: moving 53→199→0→37 gives 382 cylinders counting return sweep, or 183 service-only! Also check SCAN initial direction: 53→0 is 236 cylinders vs. 53→199 is 331 cylinders.',
    headers: ['Mechanism / Policy', 'Core Behavior & Example Count', 'Tradeoff / OS Choice'],
    rows: [
      ['HDD vs. NVM (SSD)', 'Mechanical platters/seek (~ms); NVM NAND pages + FTL (~μs), block erase + wear limit', 'HDD: cheap capacity/consistent writes; NVM: 20% over-provisioning, wear leveling, write amplification'],
      ['FCFS vs. SCAN vs. C-SCAN', 'Exam queue `98,183,37,122,14,124,65,67` from 53: FCFS `640`, SCAN→0 `236`, SCAN→199 `331`, C-SCAN `382 (183)`', 'FCFS fair/slow; SCAN favors middle or recently swept end; C-SCAN gives uniform wait time'],
      ['Linux Storage Schedulers', 'Deadline (C-SCAN batches + 500 ms expiry), CFQ (per-process queues), NOOP (FCFS + merge)', 'Use Deadline/CFQ for rotating SATA HDDs; use NOOP/blk-mq simple merge on fast NVMe SSDs'],
    ],
  },
  {
    id: 'cmp-raid-levels',
    topic: 'ch11',
    lessonId: 'storage-attach-raid',
    title: 'RAID 0 / 1 / 4 / 5 / 6 vs. RAID 0+1 / 1+0 (+ ZFS vs. Object Storage)',
    realDifference:
      'RAID 1 mirrors every drive (50% overhead, fast 2× read & fastest rebuild); RAID 5 distributes single XOR parity across N+1 drives (avoids RAID 4’s single parity bottleneck); RAID 6 uses dual P+Q Galois coding to survive 2 failures; RAID 1+0 survives a failure better than 0+1.',
    examTrap:
      'A small write (<1 full stripe) on RAID 4 or RAID 5 triggers a Read-Modify-Write cycle requiring 4 disk accesses (read old data + old parity, write new data + new parity). RAID protects against physical media failure only—NOT software bugs or controller corruption (which ZFS pointer-stored checksums catch).',
    headers: ['Level / System', 'Organization & Fault Tolerance', 'Capacity Overhead & Performance Note'],
    rows: [
      ['RAID 0 / RAID 1', '0: block striping (0 failures survived) · 1: mirrored pairs (1 failure per pair)', '0: 0% overhead, max speed · 1: 50% overhead, trivial rebuild, 2× reads'],
      ['RAID 4 vs. RAID 5 vs. RAID 6', '4: dedicated P (1 fail) · 5: distributed P (1 fail) · 6: P+Q Galois (2 fails)', 'N/(N+1) usable for 4/5, N/(N+2) for 6; small writes cost 4 I/Os (RMW cycle)'],
      ['RAID 0+1 vs. RAID 1+0', '0+1: stripe then mirror (1 fail disables whole stripe) · 1+0: mirror then stripe (1 fail disables only 1 drive)', 'RAID 1+0 retains higher fault resilience under multi-drive failures across pairs'],
      ['ZFS vs. Object Storage', 'ZFS: pooled RAID + end-to-end parent-pointer checksums · Object: flat ID / content-addressed pools', 'ZFS self-heals silent bit rot; Object stores (S3, HDFS, Ceph) scale horizontally on commodity nodes'],
    ],
  },

  /* ================= Chapter 12 · Unit 5C (I/O Systems) ================= */
  {
    id: 'cmp-io-modes',
    topic: 'ch12',
    lessonId: 'io-hardware-app',
    title: 'Hardware Transfer (Polling vs. Interrupts vs. DMA) & App I/O (Blocking vs. Nonblocking vs. Async)',
    realDifference:
      'Polling busy-waits on the status `busy` bit (best for ultra-fast or saturated devices); Interrupts notify the CPU asynchronously via IRQ + FLIH/SLIH; DMA offloads multi-byte RAM transfers via cycle stealing. At the syscall layer, Nonblocking `read()` returns immediately with partial/0 bytes, whereas Async `read()` performs the full transfer in background and signals later.',
    headers: ['Layer / Mode', 'Control & CPU Involvement', 'Best Fit & Pitfall'],
    rows: [
      ['Polling (PIO) vs. Interrupts', 'Polling loops 3 instructions checking `busy`; Interrupt hardware saves state and dispatches vector', 'Polling wins if ready immediately; Interrupts avoid wasting idle cycles between slow events'],
      ['DMA vs. DVMA & Scatter-Gather', 'DMA engine transfers contiguous/vectored command block via `DMA-req`/`DMA-ack` (cycle stealing)', 'One interrupt per block instead of per byte; DVMA uses virtual addresses between devices without main RAM'],
      ['Blocking vs. Nonblocking vs. Async', 'Blocking suspends caller in wait queue; Nonblocking returns available bytes now; Async finishes full transfer later', 'Blocking is simplest to code; Async + `readv()`/`writev()` vectored scatter-gather maximizes throughput'],
    ],
  },
];
