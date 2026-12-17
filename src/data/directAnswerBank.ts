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
      'What liveness failure occurs when threads keep retrying failing nonblocking operations (e.g., `trylock`) without making progress?',
    options: ['Deadlock', 'Livelock', 'Priority inheritance', 'Spinlock'],
    correctIndex: 1,
    explanation:
      'Livelocked threads remain runnable—continuously changing state and retrying colliding operations without advancing (fixed via randomized backoff).',
  },
  {
    id: 'da-ch8-2',
    topic: 'ch8',
    subtopic: 'Circular Wait Proof',
    question:
      'Which single necessary deadlock condition is broken practically by requiring `F(R_j) > F(R_i)` lock ordering?',
    options: ['Mutual exclusion', 'No preemption', 'Circular wait', 'Mutual waiting'],
    correctIndex: 2,
    explanation:
      'A strict total order on lock types prevents any cycle F(R0)<F(R1)<...<F(R0), making Circular Wait impossible.',
  },
  {
    id: 'da-ch8-3',
    topic: 'ch8',
    subtopic: 'Resource-Allocation Graph Edges',
    question:
      'In deadlock-avoidance RAGs (§8.6.2), what does a dashed arrow `T_i ---> R_j` represent before `T_i` starts?',
    options: ['Request edge', 'Assignment edge', 'Claim edge', 'Wait-for edge'],
    correctIndex: 2,
    explanation:
      'A claim edge (dashed) declares that T_i may request resource R_j in the future; requesting converts it to a solid request edge.',
  },
  {
    id: 'da-ch8-4',
    topic: 'ch8',
    subtopic: "Banker's Need Vector",
    question:
      'If `Max = (7, 5, 3)` and `Allocation = (0, 1, 0)` for thread `T_0`, what is `Need_0`?',
    options: ['(7, 6, 3)', '(7, 4, 3)', '(0, 1, 0)', '(3, 3, 2)'],
    correctIndex: 1,
    explanation:
      'Need = Max − Allocation = (7−0, 5−1, 3−0) = (7, 4, 3).',
  },
  {
    id: 'da-ch8-5',
    topic: 'ch8',
    subtopic: "Banker's Initial Request Check",
    question:
      'In Banker’s Exercise 8.3 (`Available = 1,5,2,0`, `Need_1 = 0,7,5,0`), `T_1` requests `(0, 4, 2, 0)`. Granted immediately?',
    options: ['Denied — exceeds Need', 'Denied — leaves unsafe state', 'Yes — safe sequence <T0,T2,T3,T1,T4>', 'Error — exceeds Max'],
    correctIndex: 2,
    explanation:
      '(0,4,2,0) ≤ Need_1 (0,7,5,0) and ≤ Available (1,5,2,0), leaving Work=(1,1,0,0), from which T0, T2, T3, T1, T4 finish safely.',
  },
  {
    id: 'da-ch8-6',
    topic: 'ch8',
    subtopic: 'Algorithm Complexity',
    question:
      'What is the worst-case time complexity of Banker’s safety check and multi-instance deadlock detection with `n` threads and `m` resource types?',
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
      'Which subsystem commonly invokes periodic wait-for deadlock detection and aborts the minimal-cost transaction (e.g., fewest modified rows)?',
    options: ['Linux page allocator', 'Transactional databases (e.g., MySQL)', 'POSIX readv wrapper', 'SATA NCQ firmware'],
    correctIndex: 1,
    explanation:
      'Most OSes ignore deadlocks (Ostrich), whereas databases regularly run wait-for detection, pick a victim, roll back, and retry.',
  },

  /* ================= Chapter 9 · Unit 5A (Main Memory) ================= */
  {
    id: 'da-ch9-1',
    topic: 'ch9',
    subtopic: 'Protection Registers',
    question:
      'Which inequality must EVERY user-mode physical address satisfy under base and limit register protection?',
    options: ['base < addr <= limit', 'base <= addr < base + limit', '0 <= addr < limit', 'addr >= base + limit'],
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
    options: ['First Fit', 'Worst Fit', 'Best Fit', 'Next Fit'],
    correctIndex: 2,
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
    options: ['(3, 85)', '(3, 13)', '(2, 1037)', '(4, 13)'],
    correctIndex: 1,
    explanation:
      'p = floor(3085 / 1024) = 3; d = 3085 mod 1024 = 3085 − 3072 = 13.',
  },
  {
    id: 'da-ch9-5',
    topic: 'ch9',
    subtopic: 'TLB Effective Access Time',
    question:
      'With 10 ns memory access and an 80% TLB hit rate, what is the Effective Access Time (EAT)?',
    options: ['10.1 ns', '10.5 ns', '12.0 ns', '18.0 ns'],
    correctIndex: 2,
    explanation:
      'EAT = 0.80 × 10 + 0.20 × (2 × 10) = 8 + 4 = 12 ns (vs. 10.5 ns at 95% and 10.1 ns at 99%).',
  },
  {
    id: 'da-ch9-6',
    topic: 'ch9',
    subtopic: 'Page Table Protection Bits',
    question:
      'What does the page-table `valid-invalid (v/i)` bit trap if set to `i` during standard Ch. 9 paging?',
    options: ['A legal virtual page absent from TLB', 'An out-of-bounds page not in the process’s logical address space', 'A read-only shared libc frame', 'A dirty frame pending writeback'],
    correctIndex: 1,
    explanation:
      'In pure main-memory paging (Ch. 9), `i` indicates an illegal address outside the process’s address space; Ch. 10 demand paging adds "legal but on backing store".',
  },
  {
    id: 'da-ch9-7',
    topic: 'ch9',
    subtopic: 'Modern Swap vs. Classic Swap',
    question:
      'Why do modern OSes (like Windows and Linux) perform standard swapping on individual pages ("paging out") rather than whole processes?',
    options: [
      'Disk transfer time for swapping an entire multi-GB process is far too high.',
      'Whole-process swapping cannot work with execution-time binding.',
      'Page-out eliminates the need for secondary storage altogether.',
      'Swapping whole processes requires a 4-level inverted page table.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §9.5 explains full-process swapping is prohibitively slow on large modern address spaces, so OSes page out inactive pages instead.',
  },

  /* ================= Chapter 10 · Unit 5B (Virtual Memory) ================= */
  {
    id: 'da-ch10-1',
    topic: 'ch10',
    subtopic: 'Page Fault Rate Constraint',
    question:
      'With `ma = 200 ns` and `page-fault time = 8 ms`, roughly what max fault probability `p` keeps slowdown under 10% (`EAT < 220 ns`)?',
    options: ['p < 0.01 (1 in 100)', 'p < 0.001 (1 in 1,000)', 'p < 0.0000025 (<1 in 399,990)', 'p < 0.5 (1 in 2)'],
    correctIndex: 2,
    explanation:
      '200 + 7,999,800 · p < 220 ⇒ p < 20 / 7,999,800 ≈ 0.0000025 (less than 1 fault in ~400,000 accesses!).',
  },
  {
    id: 'da-ch10-2',
    topic: 'ch10',
    subtopic: 'Dirty / Modify Bit',
    question:
      'How does the hardware `modify (dirty)` bit reduce page-fault overhead during victim replacement?',
    options: [
      'It compresses swapped pages by 50% on NVMe drives.',
      'Clean unmodified victims do NOT need to be written back to backing store, halving disk I/O.',
      'It triggers Copy-on-Write duplication in the TLB.',
      'It elevates priority for Clock second-chance victims.',
    ],
    correctIndex: 1,
    explanation:
      'If `modify == 0`, the backing store already holds an identical clean copy, skipping the write-out disk transfer.',
  },
  {
    id: 'da-ch10-3',
    topic: 'ch10',
    subtopic: 'Classic OSC Page Replacement',
    question:
      'On OSC string `7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1` with 3 frames, what are the fault counts for FIFO, OPT, and LRU?',
    options: ['12 / 9 / 15', '15 / 9 / 12', '16 / 11 / 15', '9 / 10 / 12'],
    correctIndex: 1,
    explanation:
      'On the 3-frame OSC reference string, FIFO = 15 faults, OPT = 9 faults, LRU = 12 faults.',
  },
  {
    id: 'da-ch10-4',
    topic: 'ch10',
    subtopic: "Belady's Anomaly Count",
    question:
      'On `1,2,3,4,1,2,5,1,2,3,4,5` under FIFO replacement, how do page faults change from 3 frames to 4 frames?',
    options: ['Drops from 10 to 9 faults', 'Rises from 9 to 10 faults (Belady’s anomaly)', 'Stays fixed at 12 faults', 'Drops from 12 to 6 faults'],
    correctIndex: 1,
    explanation:
      'FIFO causes 9 faults at 3 frames and jumps to 10 faults at 4 frames—the canonical example of Belady’s anomaly.',
  },
  {
    id: 'da-ch10-5',
    topic: 'ch10',
    subtopic: 'Proportional Frame Allocation',
    question:
      'Using proportional allocation on 62 frames for two processes of sizes `s1 = 10` and `s2 = 127` pages, how many frames does each receive?',
    options: ['31 and 31 frames', '4 and 57 frames (plus 1 free)', '10 and 52 frames', '6 and 56 frames'],
    correctIndex: 1,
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
      'Suspend / swap out one process to restore `D ≤ m`',
      'Switch from Local replacement to Pure FIFO',
      'Decrease page-fault window Δ to 1 reference',
    ],
    correctIndex: 1,
    explanation:
      'When `D > m`, frames are overcommitted and thrashing begins; suspending a process frees its frames so the remaining processes fit in RAM.',
  },
  {
    id: 'da-ch10-7',
    topic: 'ch10',
    subtopic: 'Slab vs. Buddy Allocation',
    question:
      'Why does the Slab allocator avoid the internal fragmentation inherent in the kernel Buddy system?',
    options: [
      'Slab allocates contiguous 2^k pages only for DMA.',
      'Slab carves contiguous slabs into fixed caches sized to exact kernel objects (`task_struct`, inodes) pre-initialized.',
      'Slab moves all kernel structs into user space via `vfork()`.',
      'Slab restricts allocation strictly to 512-byte sectors.',
    ],
    correctIndex: 1,
    explanation:
      'Slab maintains object-sized caches (`kmem_cache`) built atop page slabs—eliminating Buddy’s rounding-up to the next power of 2.',
  },

  /* ================= Chapter 11 · Unit 5C (Mass Storage & RAID) ================= */
  {
    id: 'da-ch11-1',
    topic: 'ch11',
    subtopic: 'NAND Flash Controller',
    question:
      'Which flash-controller layer maps OS logical block addresses (LBAs) onto valid physical NAND pages while hiding block-erase constraints?',
    options: ['Slab Cache Layer', 'Flash Translation Layer (FTL)', 'Constant Angular Velocity (CAV) table', 'MBR Boot Sector'],
    correctIndex: 1,
    explanation:
      'The FTL tracks valid/invalid pages across physical blocks, enabling wear leveling and garbage collection transparently to the OS.',
  },
  {
    id: 'da-ch11-2',
    topic: 'ch11',
    subtopic: 'Disk Scheduling Totals',
    question:
      'For queue `98,183,37,122,14,124,65,67` on `0–199` starting at `53`, what total cylinders do FCFS, SCAN (→0), and C-SCAN (full sweep) move?',
    options: ['640 / 331 / 183', '236 / 382 / 640', '640 / 236 / 382 (183 service-only)', '530 / 236 / 331'],
    correctIndex: 2,
    explanation:
      'FCFS = 640; SCAN (53→0→183) = 236 (whereas 53→199→14 = 331); C-SCAN (53→199→0→37) = 382 counting the 199→0 return (or 183 excluding return).',
  },
  {
    id: 'da-ch11-3',
    topic: 'ch11',
    subtopic: 'Linux NVM Scheduling',
    question:
      'Which Linux I/O scheduler uses plain FCFS with adjacent-request merging for low-latency NVMe / SSD storage?',
    options: ['Deadline (C-SCAN batches)', 'CFQ (Completely Fair Queuing)', 'NOOP', 'SCAN-Elevator'],
    correctIndex: 2,
    explanation:
      'NOOP leaves out mechanical cylinder-sorting overhead since SSDs have no seek arm, merging only adjacent LBAs.',
  },
  {
    id: 'da-ch11-4',
    topic: 'ch11',
    subtopic: 'Boot & Partitioning',
    question:
      'Where does legacy Windows/BIOS store both boot strap code and the 4-partition table on a storage drive?',
    options: ['Flash Translation Layer (FTL)', 'Master Boot Record (MBR, logical block 0)', 'Swap Map counter array', 'Over-provisioning pool'],
    correctIndex: 1,
    explanation:
      'Firmware loads the MBR (first block/page), which reads its partition table to chain-load the active partition’s boot sector.',
  },
  {
    id: 'da-ch11-5',
    topic: 'ch11',
    subtopic: 'Mirroring MTTDL',
    question:
      'With single-disk MTBF = `100,000 h` and MTTR = `10 h` (independent failures), what is a mirrored RAID-1 pair’s Mean Time to Data Loss?',
    options: ['1,000 hours (41.66 days)', '200,000 hours (22 years)', '500 × 10^6 hours (~57,000 years)', '100,000 hours (~11.4 years)'],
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
      'Where does Solaris ZFS store each data or metadata block’s checksum so silent bit rot and wrong pointers are automatically caught?',
    options: ['Inside the trailing bytes of that block itself', 'Inside the parent metadata pointer (inode / directory) pointing to the block', 'On a dedicated parity tape library', 'Inside the Linux `/etc/fstab` table'],
    correctIndex: 1,
    explanation:
      'Separating the checksum into the parent pointer catches phantom writes, torn writes, and corrupted pointers.',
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
      'In the 6-step output polling handshake, which bit is cleared by the CONTROLLER only after finishing the transfer?',
    options: ['`command-ready` bit cleared first, then `busy` bit cleared at end', '`dirty` bit', '`maskable-IRQ` bit', '`scatter-gather` bit'],
    correctIndex: 0,
    explanation:
      'After executing the command, the controller clears `command-ready`, updates `error`, and clears `busy` so the host knows it can send the next byte.',
  },
  {
    id: 'da-ch12-3',
    topic: 'ch12',
    subtopic: 'Intel Interrupt Vector Table',
    question:
      'Which Intel Pentium interrupt vector range handles maskable device-generated interrupts vs. nonmaskable faults/page faults (vectors 0–31)?',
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
    options: ['`busy` and `command-ready`', '`DMA-request` and `DMA-acknowledge`', '`readv` and `writev`', '`major` and `minor`'],
    correctIndex: 1,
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
      '`8` = minor instance, `2` = major driver',
      '`8` = major device type (routes to disk driver), `2` = minor instance (2nd partition)',
      '`8` = PCIe lanes, `2` = SATA channels',
      '`8` = page size KB, `2` = copy-semantics mode',
    ],
    correctIndex: 1,
    explanation:
      'Major number identifies the kernel driver class; minor number identifies the exact device/partition instance passed to that driver.',
  },
  {
    id: 'da-ch12-6',
    topic: 'ch12',
    subtopic: 'Nonblocking vs. Asynchronous Syscalls',
    question:
      'What happens if zero bytes are ready when an application calls a NONBLOCKING `read()` vs. an ASYNCHRONOUS `read()`?',
    options: [
      'Nonblocking sleeps until 1 byte arrives; Async throws a segmentation fault.',
      'Nonblocking returns immediately with count 0 (whatever is available now); Async initiates the full deferred transfer and signals completion later.',
      'Both block inside kernel wait queues until DMA fires an interrupt.',
      'Nonblocking uses `putmsg()`; Async uses `getmsg()`.',
    ],
    correctIndex: 1,
    explanation:
      'Nonblocking returns immediately with available bytes (even 0); Asynchronous queues a full transfer to complete in the background via signal/callback.',
  },
  {
    id: 'da-ch12-7',
    topic: 'ch12',
    subtopic: 'STREAMS & Functionality Progression',
    question:
      'In UNIX System V STREAMS, which syscall dynamically pushes modular processing layers onto a full-duplex stream between `stream head` and `driver end`?',
    options: ['`fork()`', '`mmap()`', '`ioctl()`', '`select()`'],
    correctIndex: 2,
    explanation:
      'Applications use `ioctl()` to push STREAMS modules containing read/write message queues with optional flow control.',
  },
];
