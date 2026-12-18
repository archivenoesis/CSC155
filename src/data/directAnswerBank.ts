import { DirectAnswerQuestion } from '../types/exam';

export const DIRECT_ANSWER_BANK: DirectAnswerQuestion[] = [
  /* ================= Chapter 1 · Topic 1 / Unit 1 (9 Direct MCQs) ================= */
  {
    id: 'da-ch1-1',
    topic: 'ch1',
    subtopic: 'Dual-Mode Operation',
    question:
      'What is the special 1-bit hardware indicator that tells the CPU whether it is running in kernel mode or user mode?',
    options: ['Mode bit', 'Dirty bit', 'Carry flag', 'Status mask'],
    correctIndex: 0,
    explanation:
      'The hardware mode bit distinguishes kernel mode (0) from user mode (1) so privileged instructions are blocked in user space.',
  },
  {
    id: 'da-ch1-2',
    topic: 'ch1',
    subtopic: 'Dual-Mode Values',
    question:
      'In Silberschatz dual-mode architecture, which binary value of the mode bit represents kernel (supervisor) mode?',
    options: ['0', '1', '−1', '2'],
    correctIndex: 0,
    explanation:
      'Mode bit = 0 indicates kernel mode (all instructions allowed); mode bit = 1 indicates user mode.',
  },
  {
    id: 'da-ch1-3',
    topic: 'ch1',
    subtopic: 'System Booting',
    question:
      'What is the initial firmware program in ROM/EEPROM that initializes hardware and loads the OS kernel at startup?',
    options: [
      'Bootstrap program',
      'Interrupt dispatcher',
      'Process scheduler',
      'Dynamic linker',
    ],
    correctIndex: 0,
    explanation:
      'The bootstrap program (bootloader) initializes registers and controllers, locates the kernel on storage, and loads it into RAM.',
  },
  {
    id: 'da-ch1-4',
    topic: 'ch1',
    subtopic: 'Interrupts & Exceptions',
    question:
      'What is a synchronous, software-generated interrupt caused by an error (like divide-by-zero) or an OS service request?',
    options: ['Trap (exception)', 'Hardware IRQ', 'DMA burst', 'Context fault'],
    correctIndex: 0,
    explanation:
      'A trap (or exception) is triggered synchronously by executing an instruction, unlike asynchronous hardware interrupts from devices.',
  },
  {
    id: 'da-ch1-5',
    topic: 'ch1',
    subtopic: 'High-Speed I/O',
    question:
      'Which mechanism transfers an entire data block between an I/O controller and RAM without interrupting the CPU per byte?',
    options: [
      'Direct Memory Access (DMA)',
      'Programmed polling I/O',
      'Interrupt vector chaining',
      'Virtual memory paging',
    ],
    correctIndex: 0,
    explanation:
      'DMA lets the controller transfer whole blocks directly to/from main memory and issue just one interrupt at completion.',
  },
  {
    id: 'da-ch1-6',
    topic: 'ch1',
    subtopic: 'CPU Protection',
    question:
      'Which hardware component prevents a user program from staying in an infinite loop and hogging the CPU forever?',
    options: [
      'Programmable timer',
      'Interrupt vector',
      'Cache controller',
      'Memory fence',
    ],
    correctIndex: 0,
    explanation:
      'The kernel sets a hardware countdown timer before running a user process; reaching zero interrupts back to the OS.',
  },
  {
    id: 'da-ch1-7',
    topic: 'ch1',
    subtopic: 'Multiprocessor Architecture',
    question:
      'Which architecture treats all CPUs as equal peers running the OS and sharing main memory with no master CPU?',
    options: [
      'Symmetric Multiprocessing (SMP)',
      'Asymmetric Multiprocessing',
      'Emulated Multithreading',
      'Clustered Standby Node',
    ],
    correctIndex: 0,
    explanation:
      'In Symmetric Multiprocessing (SMP), every processor performs OS and user tasks as peers sharing physical memory.',
  },
  {
    id: 'da-ch1-8',
    topic: 'ch1',
    subtopic: 'Storage Hierarchy',
    question:
      'Which term describes storage media (such as DRAM main memory and SRAM cache) that lose all contents when power turns off?',
    options: ['Volatile', 'Nonvolatile', 'Persistent', 'Sequential'],
    correctIndex: 0,
    explanation:
      'Volatile storage loses data upon power loss, whereas nonvolatile storage (SSD, HDD, NVRAM) retains data without power.',
  },
  {
    id: 'da-ch1-9',
    topic: 'ch1',
    subtopic: 'Core OS Definition',
    question:
      'What is the single core program running at all times on the computer while everything else is a system program or app?',
    options: ['Kernel', 'Shell', 'Daemon', 'Hypervisor'],
    correctIndex: 0,
    explanation:
      'Silberschatz defines the OS operationally as the one program running at all times—the kernel.',
  },

  /* ================= Chapter 2 · Topic 1 / Unit 1 (9 Direct MCQs) ================= */
  {
    id: 'da-ch2-1',
    topic: 'ch2',
    subtopic: 'Program-to-Kernel Bridge',
    question:
      'What provides the controlled programming interface allowing user programs to request privileged services from the OS kernel?',
    options: ['System call', 'Dynamic linker', 'Interrupt mask', 'Bootstrap stub'],
    correctIndex: 0,
    explanation:
      'System calls cross the user-to-kernel boundary cleanly so the OS performs privileged I/O, process, or file work safely.',
  },
  {
    id: 'da-ch2-2',
    topic: 'ch2',
    subtopic: 'Developer Interface',
    question:
      'What set of standard library functions (like POSIX, Win32, or Java) do developers call instead of raw system calls?',
    options: ['API', 'ABI', 'ISR', 'PCB'],
    correctIndex: 0,
    explanation:
      'Application Programming Interfaces (APIs) provide portable high-level functions that invoke underlying OS system calls.',
  },
  {
    id: 'da-ch2-3',
    topic: 'ch2',
    subtopic: 'User Interfaces',
    question:
      'What user-space command interpreter fetches typed user commands and launches system utilities (such as bash or PowerShell)?',
    options: ['Shell', 'Kernel', 'Loader', 'Scheduler'],
    correctIndex: 0,
    explanation:
      'The shell (command interpreter) parses user commands and either executes built-ins or forks external utilities.',
  },
  {
    id: 'da-ch2-4',
    topic: 'ch2',
    subtopic: 'OS Design Principle',
    question:
      'Which design principle distinguishes HOW something is implemented from WHAT decision is chosen?',
    options: [
      'Mechanism vs. policy',
      'User vs. kernel mode',
      'Paging vs. swapping',
      'Shared vs. message IPC',
    ],
    correctIndex: 0,
    explanation:
      'Separating mechanism (how, e.g., hardware timer) from policy (what, e.g., slice length) makes OS behavior flexible.',
  },
  {
    id: 'da-ch2-5',
    topic: 'ch2',
    subtopic: 'Kernel Architectures',
    question:
      'Which kernel design removes nonessential services from the kernel and runs them as user-space servers using message passing?',
    options: [
      'Microkernel',
      'Monolithic kernel',
      'Layered kernel',
      'Unikernel image',
    ],
    correctIndex: 0,
    explanation:
      'A microkernel keeps only minimal IPC, scheduling, and basic memory management in kernel mode, isolating drivers in user space.',
  },
  {
    id: 'da-ch2-6',
    topic: 'ch2',
    subtopic: 'Build & Load Pipeline',
    question:
      'Which build tool combines relocatable object modules (.o) and libraries into a single binary executable file?',
    options: ['Linker', 'Loader', 'Compiler', 'Assembler'],
    correctIndex: 0,
    explanation:
      'Compilers emit relocatable object files; the linker resolves symbols into an executable; the loader maps it into RAM.',
  },
  {
    id: 'da-ch2-7',
    topic: 'ch2',
    subtopic: 'Kernel Extensibility',
    question:
      'Which kernel architecture lets drivers and filesystems be dynamically inserted into kernel space without recompiling?',
    options: [
      'Loadable Kernel Modules',
      'Strict Layered Kernel',
      'Pure Microkernel Servers',
      'Emulated Guest Kernel',
    ],
    correctIndex: 0,
    explanation:
      'Loadable Kernel Modules (LKMs), used by Linux and Solaris, combine modularity with direct in-kernel function speed.',
  },
  {
    id: 'da-ch2-8',
    topic: 'ch2',
    subtopic: 'Failure Analysis',
    question:
      'What file saves a memory snapshot of a crashed user-space process so a debugger can inspect the failure?',
    options: ['Core dump', 'Crash dump', 'Swap file', 'Trace buffer'],
    correctIndex: 0,
    explanation:
      'User-process failures generate a core dump; OS kernel failures generate a kernel crash dump.',
  },
  {
    id: 'da-ch2-9',
    topic: 'ch2',
    subtopic: 'Linux Kernel Inspection',
    question:
      'Which Linux virtual pseudo-filesystem exposes live per-process and kernel metrics as readable files?',
    options: ['/proc', '/dev', '/etc', '/boot'],
    correctIndex: 0,
    explanation:
      'The /proc filesystem resides purely in memory and lets utilities like ps and top inspect running processes and kernel stats.',
  },

  /* ================= Chapter 3 · Topic 2.1 / Unit 2 (9 Direct MCQs) ================= */
  {
    id: 'da-ch3-1',
    topic: 'ch3',
    subtopic: 'Process Representation',
    question:
      'Which kernel data structure stores a process’s state, program counter, registers, scheduling info, and open files?',
    options: [
      'Process Control Block (PCB)',
      'Interrupt Vector Table (IVT)',
      'Memory Segment Header',
      'Virtual File Descriptor',
    ],
    correctIndex: 0,
    explanation:
      'The Process Control Block (PCB) represents each process inside the OS kernel and is updated on every context switch.',
  },
  {
    id: 'da-ch3-2',
    topic: 'ch3',
    subtopic: 'Process Memory Layout',
    question:
      'Which section of a process’s memory layout stores dynamically allocated memory (e.g., via malloc/new) and grows upward?',
    options: ['Heap', 'Stack', 'Text', 'Data'],
    correctIndex: 0,
    explanation:
      'The heap holds dynamic runtime allocations growing upward toward the downward-growing stack.',
  },
  {
    id: 'da-ch3-3',
    topic: 'ch3',
    subtopic: '5-State Diagram',
    question:
      'Which process state means a process is loaded in memory and runnable, waiting only for CPU assignment?',
    options: ['Ready', 'Waiting', 'Running', 'New'],
    correctIndex: 0,
    explanation:
      'Ready processes are prepared to execute immediately as soon as the short-term CPU scheduler dispatches them.',
  },
  {
    id: 'da-ch3-4',
    topic: 'ch3',
    subtopic: 'UNIX fork()',
    question:
      'After a successful UNIX fork() system call, what value does fork() return inside the newly created child process?',
    options: ['0', 'Child PID (> 0)', 'Parent PID', '−1'],
    correctIndex: 0,
    explanation:
      'fork() returns 0 to the child process and returns the child’s positive PID to the parent process.',
  },
  {
    id: 'da-ch3-5',
    topic: 'ch3',
    subtopic: 'Process Termination',
    question:
      'What is a terminated child process called while its exit status waits in the process table before the parent calls wait()?',
    options: [
      'Zombie process',
      'Orphan process',
      'Daemon process',
      'Idle task',
    ],
    correctIndex: 0,
    explanation:
      'A zombie process has finished running and freed memory, keeping only its PCB exit entry until wait() reaps it.',
  },
  {
    id: 'da-ch3-6',
    topic: 'ch3',
    subtopic: 'Process Termination',
    question:
      'What is a still-running child process called after its parent exits without wait(), causing init/systemd to adopt it?',
    options: [
      'Orphan process',
      'Zombie process',
      'Forked thread',
      'Swapped process',
    ],
    correctIndex: 0,
    explanation:
      'Orphan processes stay alive after their parent dies and get reparented to init/systemd (PID 1).',
  },
  {
    id: 'da-ch3-7',
    topic: 'ch3',
    subtopic: 'Circular Bounded Buffer',
    question:
      'In a circular shared-memory buffer of capacity BUFFER_SIZE, how many items can be stored simultaneously?',
    options: [
      'BUFFER_SIZE − 1',
      'BUFFER_SIZE',
      'BUFFER_SIZE + 1',
      'BUFFER_SIZE / 2',
    ],
    correctIndex: 0,
    explanation:
      'Leaving one slot unused prevents the full condition `(in + 1) % BUFFER_SIZE == out` from looking identical to empty (`in == out`).',
  },
  {
    id: 'da-ch3-8',
    topic: 'ch3',
    subtopic: 'IPC Endpoints',
    question:
      'Which network IPC abstraction identifies a communication endpoint by combining an IP address and a port number?',
    options: ['Socket', 'Ordinary pipe', 'Shared region', 'FIFO queue'],
    correctIndex: 0,
    explanation:
      'A socket pairs an IP address with a port number to exchange TCP streams or UDP datagrams across hosts.',
  },
  {
    id: 'da-ch3-9',
    topic: 'ch3',
    subtopic: 'Client-Server IPC',
    question:
      'Which IPC mechanism uses client/server stubs and XDR parameter marshaling so remote functions feel local?',
    options: [
      'Remote Procedure Call (RPC)',
      'Ordinary UNIX Pipe',
      'POSIX Shared Memory',
      'Interrupt Vector Call',
    ],
    correctIndex: 0,
    explanation:
      'RPC hides network serialization and messaging behind generated client and server stubs.',
  },

  /* ================= Chapter 4 · Topic 2.1 / Unit 2 (9 Direct MCQs) ================= */
  {
    id: 'da-ch4-1',
    topic: 'ch4',
    subtopic: 'Concurrency vs. Parallelism',
    question:
      'Which term describes multiple tasks executing simultaneously at the exact same physical instant on multiple cores?',
    options: [
      'Parallelism',
      'Concurrency',
      'Time slicing',
      'Multiprogramming',
    ],
    correctIndex: 0,
    explanation:
      'Parallelism requires multiple hardware execution units running simultaneously; concurrency can interleave tasks on a single core.',
  },
  {
    id: 'da-ch4-2',
    topic: 'ch4',
    subtopic: 'Thread Resources',
    question:
      'Which memory segment does each thread inside a multithreaded process keep private rather than sharing?',
    options: ['Stack', 'Heap', 'Data section', 'Text (code)'],
    correctIndex: 0,
    explanation:
      'Threads share code, global data, heap, and open files, while each keeps its own thread ID, PC, registers, and stack.',
  },
  {
    id: 'da-ch4-3',
    topic: 'ch4',
    subtopic: 'Multicore Scaling',
    question:
      'Which law bounds maximum multicore speedup via `1 / (S + (1 − S) / N)` given serial fraction S and N cores?',
    options: [
      "Amdahl's Law",
      "Little's Law",
      "Moore's Law",
      "Peterson's Proof",
    ],
    correctIndex: 0,
    explanation:
      "Amdahl's Law shows that the serial portion S puts an absolute 1 / S ceiling on parallel speedup regardless of core count.",
  },
  {
    id: 'da-ch4-4',
    topic: 'ch4',
    subtopic: 'Thread Models',
    question:
      'In which thread mapping model does one thread making a blocking system call freeze the entire process?',
    options: ['Many-to-One', 'One-to-One', 'Many-to-Many', 'Two-Level'],
    correctIndex: 0,
    explanation:
      'In Many-to-One, the kernel knows only one kernel thread, so any blocking syscall blocks all user threads.',
  },
  {
    id: 'da-ch4-5',
    topic: 'ch4',
    subtopic: 'Thread Models',
    question:
      'Which thread mapping model used by Linux and Windows pairs every user thread with its own dedicated kernel thread?',
    options: ['One-to-One', 'Many-to-One', 'Many-to-Many', 'Cooperative FIFO'],
    correctIndex: 0,
    explanation:
      'One-to-One grants true multicore parallelism and prevents a single blocking call from halting sibling threads.',
  },
  {
    id: 'da-ch4-6',
    topic: 'ch4',
    subtopic: 'Implicit Threading',
    question:
      'Which implicit-threading pattern keeps pre-created worker threads waiting to handle queued tasks repeatedly?',
    options: [
      'Thread pool',
      'Fork-join tree',
      'Upcall handler',
      'Thread-local storage',
    ],
    correctIndex: 0,
    explanation:
      'Thread pools reuse pre-spawned threads to cut creation latency and cap maximum active thread count.',
  },
  {
    id: 'da-ch4-7',
    topic: 'ch4',
    subtopic: 'Thread Cancellation',
    question:
      'Which Pthreads cancellation setting pauses termination until the target reaches a safe cleanup checkpoint?',
    options: [
      'Deferred cancellation',
      'Asynchronous cancellation',
      'Immediate abort',
      'Cascading exit',
    ],
    correctIndex: 0,
    explanation:
      'Deferred cancellation (the Pthreads default) avoids orphaned locks or corrupted structures left by asynchronous termination.',
  },
  {
    id: 'da-ch4-8',
    topic: 'ch4',
    subtopic: 'Many-to-Many Architecture',
    question:
      'In scheduler activations, what virtual-processor structure sits between the user thread library and kernel threads?',
    options: [
      'Lightweight Process (LWP)',
      'Thread Environment Block',
      'Process Control Block',
      'Kernel Interrupt Vector',
    ],
    correctIndex: 0,
    explanation:
      'An LWP serves as a virtual processor onto which the user-level thread scheduler dispatches user threads.',
  },
  {
    id: 'da-ch4-9',
    topic: 'ch4',
    subtopic: 'Linux Tasks',
    question:
      'Which Linux system call creates either a child process or a sibling thread depending on passed sharing flags?',
    options: ['clone()', 'pthread_join()', 'execve()', 'waitpid()'],
    correctIndex: 0,
    explanation:
      'clone() creates a task sharing VM, files, FS, and signals when CLONE_* flags are set, or acts like fork() when omitted.',
  },

  /* ================= Chapter 5 · Topic 3 / Unit 3 (9 Direct MCQs) ================= */
  {
    id: 'da-ch5-1',
    topic: 'ch5',
    subtopic: 'CPU Switching Module',
    question:
      'Which module switches context, returns to user mode, and jumps to the newly selected process’s program counter?',
    options: ['Dispatcher', 'Long-term scheduler', 'Swapper', 'Interrupt vector'],
    correctIndex: 0,
    explanation:
      'The scheduler chooses WHO runs next; the dispatcher performs the actual context switch and control transfer.',
  },
  {
    id: 'da-ch5-2',
    topic: 'ch5',
    subtopic: 'Scheduling Metric',
    question:
      'Which scheduling metric equals Completion Time minus Arrival Time (CT − AT)?',
    options: [
      'Turnaround time (TAT)',
      'Waiting time (WT)',
      'Response time (RT)',
      'Dispatch latency',
    ],
    correctIndex: 0,
    explanation:
      'Turnaround Time measures the total elapsed interval from submission/arrival until process completion.',
  },
  {
    id: 'da-ch5-3',
    topic: 'ch5',
    subtopic: 'Scheduling Metric',
    question:
      'Which scheduling metric counts ONLY the total time a process sits waiting inside the ready queue (TAT − BT)?',
    options: [
      'Waiting time (WT)',
      'Turnaround time (TAT)',
      'Response time (RT)',
      'CPU throughput',
    ],
    correctIndex: 0,
    explanation:
      'Waiting Time excludes CPU burst execution and measures solely ready-queue delay (CT − AT − BT).',
  },
  {
    id: 'da-ch5-4',
    topic: 'ch5',
    subtopic: 'Scheduling Metric',
    question:
      'Which interactive metric measures elapsed time from arrival until a process first receives the CPU (First Start − AT)?',
    options: [
      'Response time (RT)',
      'Turnaround time (TAT)',
      'Waiting time (WT)',
      'CPU utilization',
    ],
    correctIndex: 0,
    explanation:
      'Response Time tracks how fast interactive users see initial execution start, rather than final completion.',
  },
  {
    id: 'da-ch5-5',
    topic: 'ch5',
    subtopic: 'FCFS Pathology',
    question:
      'What problem occurs in FCFS when short I/O-bound processes get trapped behind one long CPU-bound process?',
    options: [
      'Convoy effect',
      'Priority inversion',
      'Spinlock deadlock',
      'Cache thrashing',
    ],
    correctIndex: 0,
    explanation:
      'The convoy effect sharply raises average waiting time and hurts device utilization under FCFS.',
  },
  {
    id: 'da-ch5-6',
    topic: 'ch5',
    subtopic: 'Preemptive Shortest Job',
    question:
      'What is the preemptive counterpart to SJF that always executes whichever process has the smallest remaining burst?',
    options: [
      'SRTF (Shortest-Remaining-Time-First)',
      'Round Robin (Time Quantum)',
      'Preemptive Priority (Aging)',
      'Multilevel Queue (Fixed)',
    ],
    correctIndex: 0,
    explanation:
      'SRTF compares a newly arrived burst against the running task’s remaining burst and preempts if strictly smaller.',
  },
  {
    id: 'da-ch5-7',
    topic: 'ch5',
    subtopic: 'Starvation Remedy',
    question:
      'Which technique prevents starvation in priority scheduling by steadily increasing the priority of long-waiting processes?',
    options: [
      'Aging',
      'Load balancing',
      'Hard affinity',
      'Exponential averaging',
    ],
    correctIndex: 0,
    explanation:
      'Aging gradually raises waiting processes’ priority so low-priority jobs eventually run.',
  },
  {
    id: 'da-ch5-8',
    topic: 'ch5',
    subtopic: 'Linux Default Scheduler',
    question:
      'Which Linux default scheduler stores tasks by weighted vruntime in a red-black tree and runs the leftmost node?',
    options: [
      'CFS (Completely Fair Scheduler)',
      'EDF (Earliest Deadline First)',
      'MLFQ (Feedback Queue)',
      'RM (Rate-Monotonic)',
    ],
    correctIndex: 0,
    explanation:
      'Linux CFS allocates proportional CPU shares by picking the runnable task with the smallest vruntime.',
  },
  {
    id: 'da-ch5-9',
    topic: 'ch5',
    subtopic: 'Queueing Evaluation',
    question:
      'Which queueing-theory law `n = λ × W` connects queue length n, arrival rate λ, and average wait W?',
    options: [
      "Little's Law",
      "Amdahl's Law",
      "Moore's Law",
      "Peterson's Rule",
    ],
    correctIndex: 0,
    explanation:
      "Little's Law applies universally to steady-state queues regardless of arrival or service time distributions.",
  },

  /* ================= Chapter 6 · Topic 2.2 / Unit 2 (9 Direct MCQs) ================= */
  {
    id: 'da-ch6-1',
    topic: 'ch6',
    subtopic: 'Concurrency Hazard',
    question:
      'What occurs when multiple processes access and modify shared data concurrently so the outcome depends on instruction order?',
    options: [
      'Race condition',
      'Priority inversion',
      'Convoy effect',
      'Spurious wake-up',
    ],
    correctIndex: 0,
    explanation:
      'A race condition happens whenever interleaved reads and writes on shared state alter the final result based on execution timing.',
  },
  {
    id: 'da-ch6-2',
    topic: 'ch6',
    subtopic: 'Critical-Section Guarantee',
    question:
      'Which critical-section rule guarantees that no two processes can execute inside their critical sections simultaneously?',
    options: [
      'Mutual exclusion',
      'Bounded waiting',
      'Progress',
      'Priority inheritance',
    ],
    correctIndex: 0,
    explanation:
      'Mutual exclusion permits at most one process inside its critical section at any moment.',
  },
  {
    id: 'da-ch6-3',
    topic: 'ch6',
    subtopic: 'Critical-Section Guarantee',
    question:
      'Which rule caps how many times other processes may enter before a waiting requester gets its turn?',
    options: [
      'Bounded waiting',
      'Mutual exclusion',
      'Progress',
      'Busy waiting',
    ],
    correctIndex: 0,
    explanation:
      'Bounded waiting prevents starvation by limiting how often others bypass a pending request.',
  },
  {
    id: 'da-ch6-4',
    topic: 'ch6',
    subtopic: 'Memory Ordering',
    question:
      'Which hardware instruction forces all earlier loads and stores to become visible before any later loads or stores start?',
    options: [
      'Memory barrier',
      'Software trap',
      'Context switch',
      'Timer interrupt',
    ],
    correctIndex: 0,
    explanation:
      'Memory barriers (fences) enforce ordering on weakly ordered CPUs where compilers/hardware reorder memory operations.',
  },
  {
    id: 'da-ch6-5',
    topic: 'ch6',
    subtopic: 'Atomic Locks',
    question:
      'What type of mutex lock waits for ownership by continuously looping instead of blocking the thread?',
    options: [
      'Spinlock',
      'Monitor',
      'Counting semaphore',
      'Condition variable',
    ],
    correctIndex: 0,
    explanation:
      'A spinlock uses busy waiting (`while (!available);`), saving context-switch overhead for very short multicore waits.',
  },
  {
    id: 'da-ch6-6',
    topic: 'ch6',
    subtopic: 'Hardware Synchronization',
    question:
      'Which atomic instruction updates `*value` to `new_value` ONLY when `*value == expected` and returns the old value?',
    options: [
      'compare_and_swap()',
      'test_and_set()',
      'signal()',
      'acquire()',
    ],
    correctIndex: 0,
    explanation:
      'compare_and_swap() (CAS) performs an atomic check-and-write, powering both locks and lock-free atomic variables.',
  },
  {
    id: 'da-ch6-7',
    topic: 'ch6',
    subtopic: 'Semaphores',
    question:
      'In a blocking semaphore with a waiting list, what does a negative integer value like −2 signify?',
    options: [
      'Two processes are blocked waiting',
      'Two resources are currently free',
      'Two signal calls were lost',
      'Deadlock occurred twice',
    ],
    correctIndex: 0,
    explanation:
      'When value < 0, its absolute value |value| equals the number of processes waiting in that semaphore’s queue.',
  },
  {
    id: 'da-ch6-8',
    topic: 'ch6',
    subtopic: 'High-Level Synchronization',
    question:
      'Which high-level ADT lets the compiler enforce automatic mutual exclusion so only one thread runs inside at once?',
    options: [
      'Monitor',
      'Binary semaphore',
      'Spinlock',
      'Atomic integer',
    ],
    correctIndex: 0,
    explanation:
      'A monitor encapsulates shared data and procedures with compiler-enforced mutual exclusion plus condition variables.',
  },
  {
    id: 'da-ch6-9',
    topic: 'ch6',
    subtopic: 'Liveness Anomaly',
    question:
      'What occurs when a high-priority task waits on a low-priority lock holder that keeps getting preempted by a medium-priority task?',
    options: [
      'Priority inversion',
      'Convoy effect',
      'Bounded waiting',
      'Deferred cancellation',
    ],
    correctIndex: 0,
    explanation:
      'Priority inversion indirectly stalls H behind medium-priority M; Priority Inheritance fixes it by temporarily raising L to H.',
  },

  /* ================= Chapter 7 · Topic 2.2 / Unit 2 (9 Direct MCQs) ================= */
  {
    id: 'da-ch7-1',
    topic: 'ch7',
    subtopic: 'Bounded Buffer Semaphores',
    question:
      'In the n-slot Bounded-Buffer problem, what are the correct initial values for `(mutex, empty, full)`?',
    options: [
      '(1, n, 0)',
      '(0, n, 1)',
      '(1, 0, n)',
      '(n, 1, 0)',
    ],
    correctIndex: 0,
    explanation:
      'mutex starts at 1 (unlocked), empty starts at n (all slots empty), and full starts at 0 (no items stored yet).',
  },
  {
    id: 'da-ch7-2',
    topic: 'ch7',
    subtopic: 'Readers–Writers',
    question:
      'Which variation of the Readers–Writers problem can cause WRITERS to starve under continuous reader arrivals?',
    options: [
      'First variation',
      'Second variation',
      'Monitor variation',
      'FIFO strict variation',
    ],
    correctIndex: 0,
    explanation:
      'In the First Readers–Writers problem, no reader waits unless a writer currently holds the lock, potentially starving queued writers.',
  },
  {
    id: 'da-ch7-3',
    topic: 'ch7',
    subtopic: 'Dining Philosophers',
    question:
      'In Dining Philosophers, allowing at most 4 philosophers at a 5-seat table prevents deadlock by breaking which condition?',
    options: [
      'Circular wait',
      'Mutual exclusion',
      'No preemption',
      'Priority inversion',
    ],
    correctIndex: 0,
    explanation:
      'Capping at four guarantees at least one extra chopstick remains free, preventing a full 5-seat circular wait cycle.',
  },
  {
    id: 'da-ch7-4',
    topic: 'ch7',
    subtopic: 'Windows Kernel Sync',
    question:
      'What kernel synchronization primitive does Windows use with signaled and nonsignaled states for waiting threads?',
    options: [
      'Dispatcher object',
      'Wait set monitor',
      'Seqlock counter',
      'Named FIFO pipe',
    ],
    correctIndex: 0,
    explanation:
      'Windows uses dispatcher objects (mutexes, semaphores, events, timers) whose signaled/nonsignaled state wakes waiting threads.',
  },
  {
    id: 'da-ch7-5',
    topic: 'ch7',
    subtopic: 'POSIX Semaphores',
    question:
      'Which POSIX semaphore kind allows unrelated processes to open and share the same semaphore via a string name?',
    options: [
      'Named semaphore',
      'Unnamed semaphore',
      'Condition variable',
      'Reentrant lock',
    ],
    correctIndex: 0,
    explanation:
      'POSIX named semaphores (`sem_open()`) share across unrelated processes by name, whereas unnamed (`sem_init()`) live in shared RAM.',
  },
  {
    id: 'da-ch7-6',
    topic: 'ch7',
    subtopic: 'Java Monitors',
    question:
      'Inside a Java synchronized object, where are threads placed after they invoke `wait()` on the monitor?',
    options: [
      'Wait set',
      'Entry set',
      'Ready queue',
      'Transaction log',
    ],
    correctIndex: 0,
    explanation:
      'Threads waiting to acquire the object lock queue in the Entry Set; threads that called wait() move to the Wait Set until notify()/notifyAll().',
  },
  {
    id: 'da-ch7-7',
    topic: 'ch7',
    subtopic: 'Java Explicit Locks',
    question:
      'Which explicit Java lock allows the thread currently owning it to call `lock()` again without blocking itself?',
    options: [
      'ReentrantLock',
      'Binary Semaphore',
      'Spinlock Mutex',
      'Condition Queue',
    ],
    correctIndex: 0,
    explanation:
      'ReentrantLock supports re-entrant acquisition by the owning thread and should always be unlocked in a `finally` block.',
  },
  {
    id: 'da-ch7-8',
    topic: 'ch7',
    subtopic: 'Lock-Free Alternatives',
    question:
      'Which synchronization alternative runs memory updates as atomic blocks that automatically roll back and retry on conflict?',
    options: [
      'Transactional memory',
      'POSIX mutexes',
      'Priority inheritance',
      'Bounded-waiting CAS',
    ],
    correctIndex: 0,
    explanation:
      'Transactional memory (STM/HTM) removes explicit locks by rolling back conflicting transactions instead of blocking.',
  },
  {
    id: 'da-ch7-9',
    topic: 'ch7',
    subtopic: 'Functional Concurrency',
    question:
      'Why do pure functional languages (such as Erlang or Scala) eliminate shared-memory data races by design?',
    options: [
      'Data is immutable',
      'Loops spin forever',
      'Every call uses CAS',
      'Cores never switch',
    ],
    correctIndex: 0,
    explanation:
      'Because immutable values never change after creation, threads cannot corrupt shared state with conflicting writes.',
  },

  /* ================= Chapter 8 · Unit 4 (Deadlocks) ================= */
  {
    id: 'da-ch8-1',
    topic: 'ch8',
    subtopic: 'Livelock vs. Deadlock',
    question:
      'What liveness failure occurs when runnable threads keep retrying nonblocking `trylock()` calls that fail in lockstep?',
    options: ['Priority inversion', 'Livelock', 'Deadlock', 'Starvation'],
    correctIndex: 1,
    explanation:
      'Livelocked threads are not blocked—they continuously change state and retry colliding operations without advancing (fixed via randomized backoff).',
  },
  {
    id: 'da-ch8-2',
    topic: 'ch8',
    subtopic: 'Circular Wait Proof',
    question:
      'Which single necessary deadlock condition is broken practically by enforcing `F(R_j) > F(R_i)` lock ordering?',
    options: ['Mutual exclusion', 'No preemption', 'Hold and wait', 'Circular wait'],
    correctIndex: 3,
    explanation:
      'A strict total order on lock types prevents any cycle F(R0)<F(R1)<...<F(R0), making Circular Wait impossible.',
  },
  {
    id: 'da-ch8-3',
    topic: 'ch8',
    subtopic: 'Resource-Allocation Graph Edges',
    question:
      'In deadlock-avoidance RAGs (§8.6.2), what does a dashed arrow `T_i ---> R_j` represent before `T_i` starts?',
    options: ['Request edge', 'Assignment edge', 'Wait-for edge', 'Claim edge'],
    correctIndex: 3,
    explanation:
      'A claim edge (dashed) declares that T_i may request resource R_j in the future; requesting converts it to a solid request edge.',
  },
  {
    id: 'da-ch8-4',
    topic: 'ch8',
    subtopic: "Banker's Need Vector",
    question:
      'If `Max = (7, 5, 3)` and `Allocation = (0, 1, 0)` for thread `T_0`, what is `Need_0`?',
    options: ['(7, 6, 3)', '(3, 3, 2)', '(0, 1, 0)', '(7, 4, 3)'],
    correctIndex: 3,
    explanation:
      'Need = Max − Allocation = (7−0, 5−1, 3−0) = (7, 4, 3).',
  },
  {
    id: 'da-ch8-5',
    topic: 'ch8',
    subtopic: "Banker's Initial Request Check",
    question:
      'In Exercise 8.3 (`Available = (1,5,2,0)`, `Need_1 = (0,7,5,0)`), `T_1` requests `(0, 4, 2, 0)`. What is the outcome?',
    options: [
      'Denied — exceeds remaining Need vector',
      'Denied — leaves an unsafe system state',
      'Granted — sequence <T4, T3, T1, T0, T2>',
      'Granted — sequence <T0, T2, T3, T1, T4>',
    ],
    correctIndex: 3,
    explanation:
      '(0,4,2,0) ≤ Need_1 (0,7,5,0) and ≤ Available (1,5,2,0), leaving Work=(1,1,0,0), from which T0, T2, T3, T1, T4 finish safely.',
  },
  {
    id: 'da-ch8-6',
    topic: 'ch8',
    subtopic: 'Algorithm Complexity',
    question:
      'What is the worst-case time complexity of Banker’s safety check and multi-instance detection with `n` threads and `m` resource types?',
    options: ['O(n^2)', 'O(m * n)', 'O(m * n^2)', 'O(m^2 * n)'],
    correctIndex: 2,
    explanation:
      'Up to n rounds scan up to n threads comparing length-m vectors, totaling O(m * n^2) operations (vs. O(n^2) for Wait-For Graph cycles).',
  },
  {
    id: 'da-ch8-7',
    topic: 'ch8',
    subtopic: 'Detection Frequency',
    question:
      'Which subsystem commonly invokes periodic wait-for deadlock detection and rolls back the minimal-cost transaction?',
    options: [
      'Linux buddy page allocator',
      'NVMe flash translation layer',
      'POSIX virtual clock driver',
      'Transactional database servers',
    ],
    correctIndex: 3,
    explanation:
      'Most OSes ignore deadlocks (Ostrich), whereas databases regularly run wait-for detection, abort a victim (e.g., MySQL picks fewest changed rows), roll back, and retry.',
  },
  {
    id: 'da-ch8-8',
    topic: 'ch8',
    subtopic: 'Containment Pattern',
    question:
      'In Exercise 8.4, requiring threads to lock single higher-order object `F` before locking any of `A...E` represents which pattern?',
    options: ['Lock containment', 'Spinlock backoff', 'Total rollback', 'Claim conversion'],
    correctIndex: 0,
    explanation:
      'Containment places locks A...E inside a coarse outer lock F, forcing threads to serialize acquisition of A...E (at the cost of reduced concurrency).',
  },
  {
    id: 'da-ch8-9',
    topic: 'ch8',
    subtopic: 'Banker’s Snapshot (Ex. 8.27)',
    question:
      'In Exercise 8.27, given `Available = (3, 0, 1, 4)` with every thread needing `>= 1` instance of type `B`, what is the state?',
    options: [
      'Safe — finishes with <T0, T4, T1, T2, T3>',
      'Safe — finishes with <T4, T0, T1, T3, T2>',
      'Unsafe — every thread stalls needing Type B',
      'Unsafe — only T2 completes before stalling',
    ],
    correctIndex: 2,
    explanation:
      'Because Available[B] = 0 and Need[*][B] is [1,3,4,4,1], no thread has Need_i ≤ Work, so the state is unsafe.',
  },
  {
    id: 'da-ch8-10',
    topic: 'ch8',
    subtopic: 'Single-Type Deadlock-Free Bound',
    question:
      'For `m` identical instances shared by `n` threads (`1 <= Max_i <= m`), what bound on `Σ Max_i` guarantees zero deadlock (Ex. 8.23)?',
    options: ['Sum(Max_i) <= m', 'Sum(Max_i) <= m - n', 'Sum(Max_i) < m * n', 'Sum(Max_i) < m + n'],
    correctIndex: 3,
    explanation:
      'If every thread holds at most Max_i - 1 when blocked, sum of held resources <= Sum(Max_i) - n < m, leaving at least one free resource for some thread to finish.',
  },
  {
    id: 'da-ch8-11',
    topic: 'ch8',
    subtopic: 'Linux & BCC Tooling',
    question:
      'Which Linux development tool instruments lock order and interrupt-enabled spinlock usage in a running kernel to flag potential deadlocks?',
    options: ['lockdep checker', 'fdisk utility', 'grub2 loader', 'kswapd daemon'],
    correctIndex: 0,
    explanation:
      '`lockdep` dynamically tracks lock acquisition orders and warns when locks are acquired out of order or spinlocks are taken with interrupts enabled.',
  },
  {
    id: 'da-ch8-12',
    topic: 'ch8',
    subtopic: 'Java Thread Dump Trigger',
    question:
      'Which UNIX/Linux/macOS command-line key combination generates a JVM thread dump to search its wait-for graph for deadlocks?',
    options: ['Ctrl-C (SIGINT)', 'Ctrl-S (SIGSTOP)', 'Ctrl-Z (SIGTSTP)', 'Ctrl-\\ (SIGQUIT)'],
    correctIndex: 3,
    explanation:
      'Entering Ctrl-\\ on UNIX/Linux/macOS (or Ctrl-Break on Windows) triggers a Java thread dump showing blocked threads, lock owners, and detected cycles.',
  },
  {
    id: 'da-ch8-13',
    topic: 'ch8',
    subtopic: 'Hold-and-Wait Prevention Costs',
    question:
      'What are the two main drawbacks of denying Hold-and-Wait (acquire all upfront, or release all before requesting more)?',
    options: [
      'Lower resource utilization and starvation risk',
      'Page-table bloat and TLB shootdowns',
      'Priority inversion and high interrupt latency',
      'Corrupted shared memory and torn writes',
    ],
    correctIndex: 0,
    explanation:
      'Resources sit idle long before/after brief use (low utilization), and threads needing several popular locks may wait indefinitely (starvation).',
  },

  /* ================= Chapter 9 · Unit 5A (Main Memory) ================= */
  {
    id: 'da-ch9-1',
    topic: 'ch9',
    subtopic: 'Protection Registers',
    question:
      'Which inequality must EVERY user-mode physical address satisfy under base and limit register protection?',
    options: ['base < addr < base + limit', 'base <= addr < base + limit', '0 <= addr < base + limit', 'addr < base or addr >= limit'],
    correctIndex: 1,
    explanation:
      'Hardware checks base ≤ addr < base + limit; anything outside traps to the OS as an illegal addressing error.',
  },
  {
    id: 'da-ch9-2',
    topic: 'ch9',
    subtopic: 'Contiguous Allocation Example',
    question:
      'Given holes `[100, 500, 200, 300, 600]` KB and requests `[212, 417, 112, 426]` KB, which strategy is the ONLY one that fits all four?',
    options: ['First Fit', 'Worst Fit', 'Next Fit', 'Best Fit'],
    correctIndex: 3,
    explanation:
      'Best Fit puts 212→300, 417→500, 112→200, preserving the 600-KB hole for the final 426-KB request (174 KB left).',
  },
  {
    id: 'da-ch9-3',
    topic: 'ch9',
    subtopic: '50-Percent Rule',
    question:
      'With First Fit contiguous allocation losing ~0.5 N blocks per N allocated blocks, what fraction of memory becomes unusable?',
    options: ['One-half (50%)', 'One-fourth (25%)', 'One-third (~33.3%)', 'Two-thirds (~66.7%)'],
    correctIndex: 2,
    explanation:
      'Total blocks = N + 0.5 N = 1.5 N, so wasted blocks / total = 0.5 / 1.5 = 1/3.',
  },
  {
    id: 'da-ch9-4',
    topic: 'ch9',
    subtopic: 'Logical Address Split',
    question:
      'For a 1-KB (`1024 B`) page size, what are `(page p, offset d)` for logical address `3085`?',
    options: ['(3, 85)', '(4, 13)', '(2, 1037)', '(3, 13)'],
    correctIndex: 3,
    explanation:
      'p = floor(3085 / 1024) = 3; d = 3085 mod 1024 = 3085 − 3072 = 13.',
  },
  {
    id: 'da-ch9-5',
    topic: 'ch9',
    subtopic: 'TLB Effective Access Time',
    question:
      'With 10 ns memory access and an 80% TLB hit rate, what is the Effective Access Time (EAT)?',
    options: ['10.1 ns', '10.5 ns', '18.0 ns', '12.0 ns'],
    correctIndex: 3,
    explanation:
      'EAT = 0.80 × 10 + 0.20 × (2 × 10) = 8 + 4 = 12 ns (vs. 10.5 ns at 95% and 10.1 ns at 99%).',
  },
  {
    id: 'da-ch9-6',
    topic: 'ch9',
    subtopic: 'Page Table Protection Bits',
    question:
      'What does the page-table `valid-invalid (v/i)` bit signify when set to `i` during non-paged main-memory Ch. 9 protection?',
    options: [
      'Illegal page not in process space',
      'Legal page missing from TLB cache',
      'Shared read-only library frame',
      'Modified frame awaiting writeback',
    ],
    correctIndex: 0,
    explanation:
      'In pure main-memory paging (Ch. 9), `i` marks an illegal address outside the process’s address space; Ch. 10 demand paging adds "legal but on backing store".',
  },
  {
    id: 'da-ch9-7',
    topic: 'ch9',
    subtopic: 'Modern Swap vs. Classic Swap',
    question:
      'Why do modern Windows and Linux kernels perform standard swapping on individual pages rather than whole processes?',
    options: [
      'Whole-process disk transfer time is far too high.',
      'Whole-process swapping breaks execution-time binding.',
      'Page-out removes the need for a backing store.',
      'Whole-process swapping needs an inverted page table.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §9.5 explains full-process swapping is prohibitively slow on large modern address spaces, so OSes page out inactive pages instead.',
  },
  {
    id: 'da-ch9-8',
    topic: 'ch9',
    subtopic: 'Logical Address Split (#2)',
    question:
      'For a 1-KB (`1024 B`) page size, what are `(page p, offset d)` for logical address `42095`?',
    options: ['(42, 95)', '(40, 1135)', '(41, 95)', '(41, 111)'],
    correctIndex: 3,
    explanation:
      '41 × 1024 = 41,984, and 42,095 − 41,984 = 111, giving (p = 41, d = 111).',
  },
  {
    id: 'da-ch9-9',
    topic: 'ch9',
    subtopic: 'Unit 5 TLB Practice #3',
    question:
      'With a 95% TLB hit ratio and 10 ns memory access time (0 ns TLB lookup), what is the Effective Access Time (EAT)?',
    options: ['10.1 ns', '10.5 ns', '11.0 ns', '12.0 ns'],
    correctIndex: 1,
    explanation:
      'EAT = 0.95 × 10 + 0.05 × 20 = 9.5 + 1.0 = 10.5 ns.',
  },
  {
    id: 'da-ch9-10',
    topic: 'ch9',
    subtopic: 'Unit 5 Placement Practice #1',
    question:
      'Holes `[300, 600, 350, 200, 750, 125]` KB receive `[115, 500, 358, 200, 375]` KB. Which strategy fails on `375 KB`?',
    options: ['Best Fit', 'First Fit', 'Worst Fit', 'Buddy Fit'],
    correctIndex: 2,
    explanation:
      'Worst Fit places 115→750 (leaving 635), 500→635, 358→600, 200→350, leaving max hole 300 KB so 375 KB waits (Best Fit places all 5).',
  },
  {
    id: 'da-ch9-11',
    topic: 'ch9',
    subtopic: 'Compaction Binding Requirement',
    question:
      'Which address-binding time is strictly required so memory compaction can relocate active processes mid-execution?',
    options: ['Compile-time', 'Load-time', 'Execution-time', 'Static link-time'],
    correctIndex: 2,
    explanation:
      'Only dynamic execution-time binding (via hardware relocation/MMU registers) lets the OS move running processes and update base registers seamlessly.',
  },
  {
    id: 'da-ch9-12',
    topic: 'ch9',
    subtopic: 'ASIDs & TLB Performance',
    question:
      'What hardware tag stored in each TLB entry removes the need to flush the entire TLB on a context switch?',
    options: [
      'Modify-Dirty Flag Bit (M/D)',
      'Page Valid-Invalid Bit (V/I)',
      'Page-Table Length Reg (PTLR)',
      'Address-Space Tag ID (ASID)',
    ],
    correctIndex: 3,
    explanation:
      'An ASID tags each TLB entry with its owning process ID so entries from multiple processes can safely coexist across context switches.',
  },
  {
    id: 'da-ch9-13',
    topic: 'ch9',
    subtopic: 'Large Address Space Page Tables',
    question:
      'Which Ch. 9 page-table organization hashes the virtual page number onto buckets (`>32-bit` spaces) instead of indexing a huge array?',
    options: [
      'Contiguous Relocation Table',
      'Hashed Page Table',
      'Segmented Base Table',
      'Sequential Swap Map',
    ],
    correctIndex: 1,
    explanation:
      'Hashed page tables map the virtual page number through a hash function into linked collision chains (with Clustered variants for 64-bit spaces).',
  },

  /* ================= Chapter 10 · Unit 5B (Virtual Memory) ================= */
  {
    id: 'da-ch10-1',
    topic: 'ch10',
    subtopic: 'Page Fault Rate Constraint',
    question:
      'With `ma = 200 ns` and `page-fault time = 8 ms`, roughly what max fault probability `p` keeps slowdown under 10% (`EAT < 220 ns`)?',
    options: [
      'p < 1.0e-2 (~1 per 100)',
      'p < 1.0e-3 (~1 per 1,000)',
      'p < 2.5e-6 (~1 per 400K)',
      'p < 1.0e-4 (~1 per 10,000)',
    ],
    correctIndex: 2,
    explanation:
      '200 + 7,999,800 · p < 220 ⇒ p < 20 / 7,999,800 ≈ 0.0000025 (fewer than 1 fault per 399,990 accesses!).',
  },
  {
    id: 'da-ch10-2',
    topic: 'ch10',
    subtopic: 'Dirty / Modify Bit',
    question:
      'How does the hardware `modify (dirty)` bit halve the disk I/O cost of many page-fault replacements?',
    options: [
      'Skips writing clean victims out to swap',
      'Compresses swapped pages before NVMe DMA writes',
      'Duplicates read-only shared pages during CoW',
      'Clears reference bits on unaccessed frames',
    ],
    correctIndex: 0,
    explanation:
      'If `modify == 0`, the backing store already holds an identical clean copy, skipping the write-out disk transfer.',
  },
  {
    id: 'da-ch10-3',
    topic: 'ch10',
    subtopic: 'Classic OSC Page Replacement',
    question:
      'On OSC string `7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1` with 3 frames, what are the fault counts for FIFO, OPT, and LRU?',
    options: ['12 / 9 / 15', '9 / 10 / 12', '16 / 11 / 15', '15 / 9 / 12'],
    correctIndex: 3,
    explanation:
      'On the 3-frame OSC reference string, FIFO = 15 faults, OPT = 9 faults, LRU = 12 faults.',
  },
  {
    id: 'da-ch10-4',
    topic: 'ch10',
    subtopic: "Belady's Anomaly Count",
    question:
      'On `1,2,3,4,1,2,5,1,2,3,4,5` under FIFO replacement, how do page faults change from 3 frames to 4 frames?',
    options: [
      'Drops from 10 to 9 faults',
      'Rises from 9 to 10 faults',
      'Stays constant at 12 faults',
      'Drops from 12 to 6 faults',
    ],
    correctIndex: 1,
    explanation:
      'FIFO causes 9 faults at 3 frames and rises to 10 faults at 4 frames—the canonical example of Belady’s anomaly.',
  },
  {
    id: 'da-ch10-5',
    topic: 'ch10',
    subtopic: 'Proportional Frame Allocation',
    question:
      'Using proportional allocation on 62 frames for processes of sizes `s1 = 10` and `s2 = 127` pages, how many frames does each get?',
    options: ['4 and 57 frames', '31 and 31 frames', '10 and 52 frames', '6 and 56 frames'],
    correctIndex: 0,
    explanation:
      'S = 137; floor(10/137 × 62) = 4 frames; floor(127/137 × 62) = 57 frames.',
  },
  {
    id: 'da-ch10-6',
    topic: 'ch10',
    subtopic: 'Thrashing Cure',
    question:
      'In the Working-Set model (`D = Σ WSS_i`), what must the OS do when total working-set demand `D` exceeds available physical frames `m`?',
    options: [
      'Admit two more interactive processes',
      'Shrink window delta to one reference',
      'Switch from Local to Global replacement',
      'Suspend a process to cut frame demand',
    ],
    correctIndex: 3,
    explanation:
      'When `D > m`, frames are overcommitted and thrashing begins; suspending a process frees its frames so remaining processes fit (`D ≤ m`).',
  },
  {
    id: 'da-ch10-7',
    topic: 'ch10',
    subtopic: 'Slab vs. Buddy Allocation',
    question:
      'How does the Slab allocator avoid the internal fragmentation caused by the power-of-two Buddy system?',
    options: [
      'Allocates 4-KB pages directly from DMA',
      'Keeps exact-sized object caches in slabs',
      'Stores kernel structs in user memory',
      'Rounds requests up to 512-byte sectors',
    ],
    correctIndex: 1,
    explanation:
      'Slab maintains object-sized caches (`kmem_cache`) carved from page slabs—eliminating Buddy’s rounding-up to the next power of 2.',
  },
  {
    id: 'da-ch10-8',
    topic: 'ch10',
    subtopic: 'Unit 5 Practice #4 (3 Frames)',
    question:
      'On `1,2,3,4,2,1,5,6,2,1,2,3,7,6,3,2,1,2,3,6` with 3 frames, what are the fault counts for FIFO, OPT, and LRU?',
    options: ['15 / 9 / 12', '16 / 11 / 15', '14 / 8 / 10', '16 / 12 / 14'],
    correctIndex: 1,
    explanation:
      'Tracing all 20 references with 3 frames yields 16 faults under FIFO, 11 under OPT, and 15 under LRU (with 4 frames: 14 / 8 / 10).',
  },
  {
    id: 'da-ch10-9',
    topic: 'ch10',
    subtopic: 'Clock Algorithm Degeneration',
    question:
      'In the Second-Chance (Clock) algorithm, what does the victim policy degenerate into when every page’s reference bit equals `1`?',
    options: ['Optimal replacement', 'Exact LRU', 'Pure FIFO', 'MFU eviction'],
    correctIndex: 2,
    explanation:
      'When every page has reference bit = 1, the clock hand clears all bits in a full sweep and evicts the original oldest page—reducing to FIFO.',
  },
  {
    id: 'da-ch10-10',
    topic: 'ch10',
    subtopic: 'Enhanced Second-Chance Order',
    question:
      'In the Enhanced Second-Chance `(reference, modify)` scheme, which page class represents the BEST eviction victim?',
    options: ['(0, 0) unreferenced, clean', '(0, 1) unreferenced, dirty', '(1, 0) referenced, clean', '(1, 1) referenced, dirty'],
    correctIndex: 0,
    explanation:
      'A `(0, 0)` page was neither recently used nor modified, so it is least likely to be needed soon and needs no disk writeback.',
  },
  {
    id: 'da-ch10-11',
    topic: 'ch10',
    subtopic: 'Page-Fault Frequency (PFF)',
    question:
      'Under Page-Fault Frequency (PFF) control, what action does the OS take when a process’s fault rate rises ABOVE the upper bound?',
    options: [
      'Remove a frame from it',
      'Disable its dirty bit tracking',
      'Switch its tables to Hashed',
      'Allocate another physical frame',
    ],
    correctIndex: 3,
    explanation:
      'A fault rate above the upper bound signals thrashing, so PFF grants another frame (below the lower bound, a frame is reclaimed).',
  },
  {
    id: 'da-ch10-12',
    topic: 'ch10',
    subtopic: 'Minimum Frame Allocation',
    question:
      'What architectural constraint sets the absolute minimum number of frames that must be allocated to any running process?',
    options: [
      'Total CPU cores on the socket',
      'Pages one instruction can touch',
      'Average TLB hit rate percentage',
      'Total free slots in the swap map',
    ],
    correctIndex: 1,
    explanation:
      'An instruction that faults mid-execution restarts from the beginning, so every page it can reference simultaneously must fit in memory.',
  },
  {
    id: 'da-ch10-13',
    topic: 'ch10',
    subtopic: 'Array Traversal Locality',
    question:
      'For a row-major `128 × 128` `int` array (`1` page per row) with `1` free frame vs. column-major access, how do page faults compare?',
    options: [
      '128 row-major vs. 16,384 column-major',
      '16,384 row-major vs. 128 column-major',
      '128 row-major vs. 128 column-major',
      '256 row-major vs. 1,024 column-major',
    ],
    correctIndex: 0,
    explanation:
      'Row-major finishes all 128 elements in each row-page before moving on (128 faults), whereas column-major steps across every row per pass (128 × 128 = 16,384 faults).',
  },

  /* ================= Chapter 11 · Unit 5C (Mass Storage & RAID) ================= */
  {
    id: 'da-ch11-1',
    topic: 'ch11',
    subtopic: 'NAND Flash Controller',
    question:
      'Which flash-controller layer maps OS logical block addresses (LBAs) onto valid physical NAND pages while hiding block-erase rules?',
    options: ['Slab Cache Layer', 'Flash Translation Layer', 'Constant Angular Velocity Table', 'Master Boot Record'],
    correctIndex: 1,
    explanation:
      'The FTL tracks valid/invalid pages across physical blocks, enabling wear leveling and garbage collection transparently to the OS.',
  },
  {
    id: 'da-ch11-2',
    topic: 'ch11',
    subtopic: 'Disk Scheduling Totals',
    question:
      'For queue `98,183,37,122,14,124,65,67` on `0–199` starting at `53`, what total cylinders do FCFS, SCAN (→0), and C-SCAN (→199, full) move?',
    options: ['640 / 331 / 183', '236 / 382 / 640', '530 / 236 / 331', '640 / 236 / 382'],
    correctIndex: 3,
    explanation:
      'FCFS = 640; SCAN (53→0→183) = 236; C-SCAN (53→199→0→37) = 382 counting the 199→0 return (183 excluding return).',
  },
  {
    id: 'da-ch11-3',
    topic: 'ch11',
    subtopic: 'Linux NVM Scheduling',
    question:
      'Which Linux I/O scheduler uses plain FCFS with adjacent-request merging for low-latency NVMe / SSD storage?',
    options: ['Deadline', 'CFQ', 'NOOP', 'SCAN'],
    correctIndex: 2,
    explanation:
      'NOOP leaves out mechanical cylinder-sorting overhead since SSDs have no seek arm, merging only adjacent LBAs.',
  },
  {
    id: 'da-ch11-4',
    topic: 'ch11',
    subtopic: 'Boot & Partitioning',
    question:
      'Where does legacy Windows/BIOS store both bootstrap code and the 4-partition table on a storage drive?',
    options: ['Master Boot Record', 'Flash Translation Layer', 'Swap Map Array', 'Over-Provisioned Pool'],
    correctIndex: 0,
    explanation:
      'Firmware loads the MBR (logical block 0), which reads its partition table to chain-load the active partition’s boot sector.',
  },
  {
    id: 'da-ch11-5',
    topic: 'ch11',
    subtopic: 'Mirroring MTTDL',
    question:
      'With single-disk MTBF = `100,000 h` and MTTR = `10 h` (independent failures), what is a mirrored RAID-1 pair’s Mean Time to Data Loss?',
    options: ['1.0 × 10^3 hours (~42 days)', '2.0 × 10^5 hours (~23 years)', '5.0 × 10^8 hours (~57K yr)', '1.0 × 10^5 hours (~11 years)'],
    correctIndex: 2,
    explanation:
      'MTTDL = MTBF^2 / (2 * MTTR) = 100,000^2 / (2 * 10) = 500,000,000 hours ≈ 57,000 years.',
  },
  {
    id: 'da-ch11-6',
    topic: 'ch11',
    subtopic: 'RAID Level Comparison',
    question:
      'Which RAID level distributes XOR parity across ALL N+1 drives so no single dedicated parity disk bottlenecks small writes?',
    options: ['RAID 0', 'RAID 4', 'RAID 5', 'RAID 0+1'],
    correctIndex: 2,
    explanation:
      'RAID 4 isolates all parity on drive N+1 (used by WAFL for easy expansion); RAID 5 rotates parity across drives via `(n mod 5) + 1`.',
  },
  {
    id: 'da-ch11-7',
    topic: 'ch11',
    subtopic: 'ZFS End-to-End Integrity',
    question:
      'Where does Solaris ZFS store each data or metadata block’s checksum to catch phantom writes and corrupted block pointers?',
    options: [
      'Inside the block’s own trailing bytes',
      'Inside the parent block pointer entry',
      'Inside a dedicated RAID parity disk',
      'Inside the `/etc/fstab` mount table',
    ],
    correctIndex: 1,
    explanation:
      'Separating the checksum into the parent metadata pointer (inode or directory entry) catches phantom writes, torn writes, and wrong pointers.',
  },
  {
    id: 'da-ch11-8',
    topic: 'ch11',
    subtopic: 'Unit 5 SCAN Toward 199 (Practice #5)',
    question:
      'For queue `98,183,37,122,14,124,65,67` starting at `53` on `0–199`, what is total head movement if SCAN moves toward `199` FIRST?',
    options: ['236 cylinders', '331 cylinders', '382 cylinders', '640 cylinders'],
    correctIndex: 1,
    explanation:
      '53 → 65 → 67 → 98 → 122 → 124 → 183 → 199 (146) then reverses 199 → 37 → 14 (185) = 331 cylinders total.',
  },
  {
    id: 'da-ch11-9',
    topic: 'ch11',
    subtopic: 'CLV vs. CAV Recording',
    question:
      'On Constant Linear Velocity (CLV) optical media (CD/DVD), roughly how many MORE sectors fit on outer-zone tracks than innermost tracks?',
    options: ['10 percent more', '25 percent more', '40 percent more', '100 percent more'],
    correctIndex: 2,
    explanation:
      'Under CLV, bit density stays uniform, so outer-zone tracks hold ~40% more sectors and the motor slows down when reading them.',
  },
  {
    id: 'da-ch11-10',
    topic: 'ch11',
    subtopic: 'Exercise 11.13 Disk Scheduling',
    question:
      'With 5,000 cylinders, head at `2,150` (previous `1,805`), and queue `2069, 1212, 2296, 2800, 544, 1618, 356, 1523, 4965, 3681`, what are FCFS / SCAN / C-SCAN totals?',
    options: ['13,011 / 7,492 / 9,917', '9,917 / 7,492 / 13,011', '13,011 / 4,965 / 7,492', '7,492 / 5,450 / 9,917'],
    correctIndex: 0,
    explanation:
      'FCFS = 13,011; SCAN (going upward 2150→4999→356) = (4999−2150)+(4999−356) = 7,492; C-SCAN (2150→4999→0→2069) = 9,917.',
  },
  {
    id: 'da-ch11-11',
    topic: 'ch11',
    subtopic: 'Linux Swap Map Counter',
    question:
      'In a Linux swap area (`swap map`), what does an entry value of `3` signify for that 4-KB page slot?',
    options: [
      'Swapped out 3 seconds ago',
      'Shared and mapped by three processes',
      'Three dirty sectors awaiting write',
      'Corrupted three times by soft ECC',
    ],
    correctIndex: 1,
    explanation:
      'Linux uses swap only for anonymous memory; a swap-map value of 3 means that swapped shared memory page is mapped by three processes.',
  },
  {
    id: 'da-ch11-12',
    topic: 'ch11',
    subtopic: 'SSD Endurance Metric (DWPD)',
    question:
      'What daily write budget does a `1 TB` NAND SSD rated at `5 DWPD` support across its warranty period without failure?',
    options: ['500 GB per day', '1 TB per day', '5 TB per day', '20 TB per day'],
    correctIndex: 2,
    explanation:
      'Drive Writes Per Day (DWPD) multiplies full drive capacity by the rating: 1 TB × 5 DWPD = 5 TB written daily.',
  },
  {
    id: 'da-ch11-13',
    topic: 'ch11',
    subtopic: 'RAID 6 Redundancy Coding',
    question:
      'In RAID level 6 (`P + Q` redundancy), why does block `Q` use Galois field math rather than computing a second XOR parity?',
    options: [
      'Two XOR blocks match and add no recovery info',
      'Galois fields cut parity disk overhead from 2 to 1',
      'XOR works only on HDDs and fails on NVMe SSDs',
      'Galois fields avoid the read-modify-write penalty',
    ],
    correctIndex: 0,
    explanation:
      'Two identical XOR blocks cannot solve two unknown failed drives; RAID 6 uses independent Galois field math for Q to survive any 2 drive failures.',
  },

  /* ================= Chapter 12 · Unit 5C (I/O Systems) ================= */
  {
    id: 'da-ch12-1',
    topic: 'ch12',
    subtopic: 'Controller Registers',
    question:
      'What are the four standard registers on an I/O device controller?',
    options: [
      'Base, limit, relocation, valid-invalid',
      'Status, control, data-in, data-out',
      'Major, minor, IRQ, DMA-ack',
      'Seek, rotate, read, write-amp',
    ],
    correctIndex: 1,
    explanation:
      'Host software communicates with a controller via its status, control (command), data-in, and data-out registers.',
  },
  {
    id: 'da-ch12-2',
    topic: 'ch12',
    subtopic: 'Polling Control Bits',
    question:
      'In the 6-step polling output handshake, which register bit is cleared last by the controller to signal it is idle again?',
    options: ['busy bit', 'write bit', 'command-ready bit', 'maskable-IRQ bit'],
    correctIndex: 0,
    explanation:
      'In Step 6, the controller clears `command-ready`, updates `error`, and clears `busy` so the host knows I/O is finished.',
  },
  {
    id: 'da-ch12-3',
    topic: 'ch12',
    subtopic: 'Intel Interrupt Vector Table',
    question:
      'Which Intel Pentium interrupt vector range handles maskable device-generated interrupts vs. nonmaskable faults/traps (0–31)?',
    options: ['0–15', '16–31', '32–255', '256–512'],
    correctIndex: 2,
    explanation:
      'Events 0–31 are nonmaskable exceptions/traps (vector 14 = page fault); vectors 32–255 handle maskable device interrupts.',
  },
  {
    id: 'da-ch12-4',
    topic: 'ch12',
    subtopic: 'DMA Wires & Scatter-Gather',
    question:
      'Which two signal wires coordinate word transfers between a device controller and the DMA controller during cycle stealing?',
    options: ['busy-wait and command-ready bits', 'major and minor dev-table lines', 'readv and writev scatter vectors', 'DMA-request and DMA-acknowledge'],
    correctIndex: 3,
    explanation:
      'Device asserts `DMA-request`; DMA seizes the memory bus, outputs the address, asserts `DMA-acknowledge`, transfers data, and interrupts CPU at `c == 0`.',
  },
  {
    id: 'da-ch12-5',
    topic: 'ch12',
    subtopic: 'UNIX Device Naming & ioctl()',
    question:
      'In `brw-rw---- 1 root disk 8, 2 /dev/sda2`, what do `8` and `2` represent to the UNIX/Linux kernel?',
    options: [
      '8 = minor instance, 2 = major driver',
      '8 = major driver, 2 = minor unit',
      '8 = PCIe lanes, 2 = SATA ports',
      '8 = block KB, 2 = DMA queues',
    ],
    correctIndex: 1,
    explanation:
      'Major number (8) routes I/O to the disk driver; minor number (2) selects the exact device/partition instance passed to that driver.',
  },
  {
    id: 'da-ch12-6',
    topic: 'ch12',
    subtopic: 'Nonblocking vs. Asynchronous Syscalls',
    question:
      'When zero bytes are ready on a `read()`, how does a NONBLOCKING call differ from an ASYNCHRONOUS call?',
    options: [
      'Nonblocking blocks until 1 byte arrives; Async faults',
      'Nonblocking returns 0 bytes now; Async completes later',
      'Both sleep in kernel wait queues until DMA interrupts',
      'Nonblocking invokes putmsg(); Async invokes ioctl()',
    ],
    correctIndex: 1,
    explanation:
      'Nonblocking returns immediately with available bytes (even 0); Asynchronous queues a full transfer to complete later via signal or callback.',
  },
  {
    id: 'da-ch12-7',
    topic: 'ch12',
    subtopic: 'STREAMS & Functionality Progression',
    question:
      'In UNIX System V STREAMS, which syscall dynamically pushes modular processing layers onto a full-duplex stream between `stream head` and `driver end`?',
    options: ['fork()', 'mmap()', 'ioctl()', 'select()'],
    correctIndex: 2,
    explanation:
      'Applications use `ioctl()` to push STREAMS modules containing read/write message queues with optional flow control.',
  },
  {
    id: 'da-ch12-8',
    topic: 'ch12',
    subtopic: 'PCIe Bus Architecture',
    question:
      'In a `PCIe gen3 x8` card (`8` full-duplex lanes of `4` wires each), what is the maximum link throughput?',
    options: ['1.25 GB/s', '2.0 GB/s', '8.0 GB/s', '16.0 GB/s'],
    correctIndex: 2,
    explanation:
      'OSC §12.2 & Fig. 12.11 show PCIe gen3 x8 reaches 8 GB/s across its 8 full-duplex lanes (compared to 16 GB/s for x16).',
  },
  {
    id: 'da-ch12-9',
    topic: 'ch12',
    subtopic: 'Dual-Priority Disk Handlers',
    question:
      'When splitting disk-read completion into two interrupt handlers, which step runs at HIGHER priority immediately?',
    options: [
      'Starting the next queued disk request',
      'Copying kernel buffers to user space',
      'Running user-mode FUSE daemons',
      'Flushing `/etc/fstab` mount entries',
    ],
    correctIndex: 0,
    explanation:
      'Keeping the disk busy by starting the next queued I/O is urgent (high priority); slow memory copying to user space runs later at low priority.',
  },
  {
    id: 'da-ch12-10',
    topic: 'ch12',
    subtopic: 'Virtual Clocks & NTP',
    question:
      'How does the OS simulate arbitrarily many virtual timers atop a small set of hardware programmable interval timer channels?',
    options: [
      'Polling HPET registers every 3 instructions',
      'Sorting kernel timer requests earliest-first',
      'Running one kernel thread per requested timer',
      'Delegating timer queues to DMA cycle stealing',
    ],
    correctIndex: 1,
    explanation:
      'The kernel maintains timer requests sorted in earliest-time-first order, programs the timer for the head, and reloads on each expiration.',
  },
  {
    id: 'da-ch12-11',
    topic: 'ch12',
    subtopic: 'Raw I/O vs. Direct I/O',
    question:
      'Which UNIX/Linux `open()` compromise disables kernel buffer caching and locking on a normal file without using an unformatted raw partition?',
    options: ['O_DIRECT (direct I/O)', 'readv() (vectored I/O)', 'putmsg() (STREAMS I/O)', 'select() (socket poll)'],
    correctIndex: 0,
    explanation:
      'Direct I/O lets databases use file-system paths while bypassing redundant OS buffer-cache copies and kernel file locking.',
  },
  {
    id: 'da-ch12-12',
    topic: 'ch12',
    subtopic: 'Copy Semantics & Buffering',
    question:
      'If an application mutates its buffer immediately after a buffered `write()` returns, what does OS `copy semantics` guarantee?',
    options: [
      'Disk receives the bytes present at call',
      'Disk receives the newly mutated bytes',
      'The kernel aborts the write with errno',
      'DMA locks user space against all writes',
    ],
    correctIndex: 0,
    explanation:
      'Copy semantics guarantee disk receives the data snapshot at the moment of the `write()` syscall—either via kernel-buffer copy or copy-on-write.',
  },
  {
    id: 'da-ch12-13',
    topic: 'ch12',
    subtopic: 'Android Power Management',
    question:
      'In Android power management, what construct must an application acquire to temporarily prevent the kernel from entering deep `power collapse`?',
    options: ['Dirty bit', 'Claim edge', 'Wakelock', 'Swap map'],
    correctIndex: 2,
    explanation:
      'While an application holds a wakelock (e.g., downloading an update or playing video), Android keeps the device from entering power collapse.',
  },
];
