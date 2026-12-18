import { McqQuestion, TopicId } from '../types/exam';

export interface ChapterUnitMeta {
  chapterShort: string;
  chapterTitle: string;
  unitShort: string;
  unitTitle: string;
}

export const CHAPTER_META: Record<TopicId, ChapterUnitMeta> = {
  ch1: {
    chapterShort: 'Ch 1',
    chapterTitle: 'Ch 1 · OS Introduction',
    unitShort: 'Topic 1 · Unit 1',
    unitTitle: 'OS Foundations',
  },
  ch2: {
    chapterShort: 'Ch 2',
    chapterTitle: 'Ch 2 · OS Structures',
    unitShort: 'Topic 1 · Unit 1',
    unitTitle: 'OS Foundations',
  },
  ch3: {
    chapterShort: 'Ch 3',
    chapterTitle: 'Ch 3 · Processes & IPC',
    unitShort: 'Topic 2.1 · Unit 2',
    unitTitle: 'Processes, Threads & Concurrency',
  },
  ch4: {
    chapterShort: 'Ch 4',
    chapterTitle: 'Ch 4 · Threads & Concurrency',
    unitShort: 'Topic 2.1 · Unit 2',
    unitTitle: 'Processes, Threads & Concurrency',
  },
  ch5: {
    chapterShort: 'Ch 5',
    chapterTitle: 'Ch 5 · CPU Scheduling',
    unitShort: 'Topic 3 · Unit 3',
    unitTitle: 'CPU Scheduling',
  },
  ch6: {
    chapterShort: 'Ch 6',
    chapterTitle: 'Ch 6 · Synchronization Tools',
    unitShort: 'Topic 2.2 · Unit 2',
    unitTitle: 'Process Synchronization',
  },
  ch7: {
    chapterShort: 'Ch 7',
    chapterTitle: 'Ch 7 · Synchronization Examples',
    unitShort: 'Topic 2.2 · Unit 2',
    unitTitle: 'Process Synchronization',
  },
  ch8: {
    chapterShort: 'Ch 8',
    chapterTitle: 'Ch 8 · Deadlocks',
    unitShort: 'Unit 4',
    unitTitle: 'Deadlocks & Resource Allocation',
  },
  ch9: {
    chapterShort: 'Ch 9',
    chapterTitle: 'Ch 9 · Main Memory',
    unitShort: 'Part A · Unit 5',
    unitTitle: 'Memory, Virtual Memory & Disk/Storage Management',
  },
  ch10: {
    chapterShort: 'Ch 10',
    chapterTitle: 'Ch 10 · Virtual Memory',
    unitShort: 'Part B · Unit 5',
    unitTitle: 'Memory, Virtual Memory & Disk/Storage Management',
  },
  ch11: {
    chapterShort: 'Ch 11',
    chapterTitle: 'Ch 11 · Mass-Storage Structure',
    unitShort: 'Part C · Unit 5',
    unitTitle: 'Memory, Virtual Memory & Disk/Storage Management',
  },
  ch12: {
    chapterShort: 'Ch 12',
    chapterTitle: 'Ch 12 · I/O Systems',
    unitShort: 'Part C · Unit 5',
    unitTitle: 'Memory, Virtual Memory & Disk/Storage Management',
  },
};

export const TOPIC_LABELS: Record<TopicId, string> = {
  ch1: 'Ch 1 · OS Introduction (Topic 1 / Unit 1)',
  ch2: 'Ch 2 · OS Structures (Topic 1 / Unit 1)',
  ch3: 'Ch 3 · Processes & IPC (Topic 2.1 / Unit 2)',
  ch4: 'Ch 4 · Threads & Concurrency (Topic 2.1 / Unit 2)',
  ch5: 'Ch 5 · CPU Scheduling (Topic 3 / Unit 3)',
  ch6: 'Ch 6 · Synchronization Tools (Topic 2.2 / Unit 2)',
  ch7: 'Ch 7 · Synchronization Examples (Topic 2.2 / Unit 2)',
  ch8: 'Ch 8 · Deadlocks (Unit 4)',
  ch9: 'Ch 9 · Main Memory (Unit 5 · Part A)',
  ch10: 'Ch 10 · Virtual Memory (Unit 5 · Part B)',
  ch11: 'Ch 11 · Mass-Storage Structure (Unit 5 · Part C)',
  ch12: 'Ch 12 · I/O Systems (Unit 5 · Part C)',
};

export const MCQ_BANK: McqQuestion[] = [
  /* ================= Chapter 1 · Introduction (10 MCQs) ================= */
  {
    id: 'ch1-q1',
    topic: 'ch1',
    subtopic: 'Interrupts vs Traps',
    question:
      'Which statement accurately distinguishes a hardware interrupt from a software trap (exception)?',
    options: [
      'A hardware interrupt is asynchronous from a device; a trap is synchronous from an instruction or error.',
      'A hardware interrupt executes inside user space; a trap clears the firmware interrupt vector table.',
      'A hardware interrupt is raised synchronously by a C call; a trap arrives asynchronously from disk DMA.',
      'A hardware interrupt disables memory protection; a trap switches the CPU permanently into user mode.',
    ],
    correctIndex: 0,
    explanation:
      'In OSC Ch 1 (§1.2.1), devices assert asynchronous hardware interrupts via the interrupt controller, whereas traps/exceptions are synchronous events caused by software errors (e.g., division by zero) or explicit system-call requests.',
  },
  {
    id: 'ch1-q2',
    topic: 'ch1',
    subtopic: 'Interrupt Vectors',
    question:
      'On an Intel processor architecture described in OSC Ch 1, how are interrupt vector numbers 0–31 and 32–255 partitioned?',
    options: [
      'Vectors 0–31 serve nonmaskable critical errors; vectors 32–255 handle maskable device interrupts.',
      'Vectors 0–31 handle maskable network and USB requests; vectors 32–255 hold user signal callbacks.',
      'Vectors 0–31 hold virtual page-table bases; vectors 32–255 dispatch nonmaskable hardware traps.',
      'Vectors 0–31 serve user-mode library wrappers; vectors 32–255 run BIOS and UEFI startup diagnostics.',
    ],
    correctIndex: 0,
    explanation:
      'Silberschatz Ch 1 notes that Intel reserves vectors 0–31 for nonmaskable interrupts and critical exception conditions, while 32–255 serve maskable device interrupts.',
  },
  {
    id: 'ch1-q3',
    topic: 'ch1',
    subtopic: 'Storage Hierarchy & DMA',
    question:
      'Why does Direct Memory Access (DMA) improve I/O efficiency compared with programmed interrupt-driven I/O for large transfers?',
    options: [
      'The controller moves a whole block directly to memory and raises only one interrupt per block.',
      'The CPU bypasses DRAM entirely and copies each byte straight from disk sectors into integer registers.',
      'The controller caches dirty pages in L1 SRAM so the OS never allocates buffers in DRAM.',
      'The CPU polls each byte across the PCIe bus without registering an interrupt handler.',
    ],
    correctIndex: 0,
    explanation:
      'DMA lets the device controller move whole data blocks directly between buffer storage and DRAM without CPU intervention, interrupting the CPU only once per block instead of once per byte.',
  },
  {
    id: 'ch1-q4',
    topic: 'ch1',
    subtopic: 'Storage Hierarchy',
    question:
      'Ordered strictly from fastest access time (and smallest typical capacity) to slowest, which storage hierarchy is correct?',
    options: [
      'CPU registers → SRAM cache → main memory (DRAM) → SSD → magnetic hard disk → tape.',
      'SRAM cache → CPU registers → main memory (DRAM) → magnetic hard disk → SSD → tape.',
      'CPU registers → main memory (DRAM) → SRAM cache → SSD → magnetic tape → hard disk.',
      'CPU registers → SRAM cache → SSD → main memory (DRAM) → magnetic hard disk → tape.',
    ],
    correctIndex: 0,
    explanation:
      'OSC Fig 1.6 Storage-Device Hierarchy orders registers (fastest), SRAM cache, DRAM main memory, NVM/SSD, magnetic HDD, optical disk, and magnetic tape (slowest).',
  },
  {
    id: 'ch1-q5',
    topic: 'ch1',
    subtopic: 'Multiprogramming vs Multitasking',
    question:
      'What is the key behavioral difference between batch multiprogramming and interactive multitasking (time sharing)?',
    options: [
      'Multiprogramming switches when a job waits for I/O; multitasking switches frequently via timer interrupts.',
      'Multiprogramming keeps one job in RAM; multitasking avoids context switching by assigning one core per user.',
      'Multiprogramming needs asymmetric hardware; multitasking runs solely on single-user microcontrollers.',
      'Multiprogramming targets sub-second keystrokes; multitasking forces jobs to run without ready queues.',
    ],
    correctIndex: 0,
    explanation:
      'Multiprogramming increases CPU utilization by keeping multiple jobs in memory and switching when one waits for I/O. Multitasking extends this by switching frequently enough (via timer) for direct user interaction.',
  },
  {
    id: 'ch1-q6',
    topic: 'ch1',
    subtopic: 'Dual-Mode Operation & Timer',
    question:
      'When the hardware mode bit equals 0 in a dual-mode CPU architecture, what execution capability is active?',
    options: [
      'Kernel mode is active, enabling privileged instructions and timer updates.',
      'User mode is active, restricting execution strictly to unprivileged arithmetic.',
      'DMA bypass mode is active, preventing kernel vectors from catching page faults.',
      'Trap-masking mode is active, pausing all ready processes until debugger attach.',
    ],
    correctIndex: 0,
    explanation:
      'In Silberschatz §1.5.1, mode bit 0 denotes kernel mode (privileged) and mode bit 1 denotes user mode (unprivileged). Attempting a privileged instruction in user mode traps to the OS as illegal.',
  },
  {
    id: 'ch1-q7',
    topic: 'ch1',
    subtopic: 'Multiprocessor & Clustered Systems',
    question:
      'In symmetric multiprocessing (SMP) versus asymmetric hot-standby clustering, which pairing is accurate?',
    options: [
      'SMP peers share memory; asymmetric clustering keeps one standby host watching an active node.',
      'SMP assigns one master CPU to schedule tasks; asymmetric clustering runs jobs on every node at once.',
      'SMP links CPUs strictly over Ethernet SANs; asymmetric clustering shares private L1 caches coherently.',
      'SMP runs an independent OS kernel per core; asymmetric clustering forbids shared disk storage.',
    ],
    correctIndex: 0,
    explanation:
      'SMP gives each processor peer status sharing physical memory under one OS instance (§1.3.2). Asymmetric clustering keeps one machine in hot-standby monitoring mode to take over if the active server fails (§1.3.3).',
  },
  {
    id: 'ch1-q8',
    topic: 'ch1',
    subtopic: 'Virtualization vs Emulation',
    question:
      'How does native virtualization differ from CPU instruction emulation (such as Apple Rosetta)?',
    options: [
      'Virtualization runs code built for the host ISA; emulation translates across differing ISAs.',
      'Virtualization interprets every guest opcode in user space; emulation runs foreign code on bare metal.',
      'Virtualization works without any VMM hypervisor; emulation requires Intel VT-x or AMD-V rings.',
      'Virtualization converts ELF binaries to PE format; emulation swaps the kernel scheduler for green threads.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §1.10.2 contrasts emulation (needed when source and target CPUs differ, e.g., PowerPC to x86, incurring heavy translation cost) with virtualization (guest OS natively compiled for the same host CPU under a VMM).',
  },
  {
    id: 'ch1-q9',
    topic: 'ch1',
    subtopic: 'Kernel Data Structures',
    question:
      'Why does the Linux kernel store virtual-memory area descriptors and CPU scheduler runqueues using balanced binary search trees (such as red-black trees)?',
    options: [
      'Balanced trees guarantee O(lg N) worst-case lookup, insert, and delete.',
      'Balanced trees avoid dynamic pointers and preserve strict FIFO queue order.',
      'Balanced trees store one bit per frame so bitmaps fit in integer registers.',
      'Balanced trees prevent cache invalidation across NUMA nodes without locking.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §1.9 notes that balanced binary search trees (specifically red-black trees in Linux) keep depth logarithmic so lookups/inserts stay O(lg N) rather than degrading to O(N).',
  },
  {
    id: 'ch1-q10',
    topic: 'ch1',
    subtopic: 'Security & Privilege Escalation',
    question:
      'In UNIX/Linux systems, how does the setuid attribute enable a regular user to temporarily run a privileged utility such as changing a password?',
    options: [
      'It sets the process effective UID to the file owner while keeping its real UID unchanged.',
      'It rewrites /etc/passwd permanently so every future login shell inherits root UID 0.',
      'It disables the hardware mode-bit check for all threads sharing the same session group.',
      'It loads the executable directly into kernel ring 0 as a driver module without traps.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §1.8 explains that when a program with the setuid bit set executes, its effective UID becomes the owner of the file (often root) rather than the launching user’s real UID.',
  },

  /* ================= Chapter 2 · OS Structures (10 MCQs) ================= */
  {
    id: 'ch2-q1',
    topic: 'ch2',
    subtopic: 'OS Services',
    question:
      'Which triad of operating-system services exists specifically to ensure efficient operation of the system itself rather than direct user convenience?',
    options: [
      'Resource allocation, logging, and protection/security.',
      'User interface, program execution, and file manipulation.',
      'Command interpretation, error checks, and communication.',
      'Batch spooling, window compositing, and text formatting.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.1 splits OS services into user-facing services (UI, program execution, I/O, file system, comms, error detection) and system-efficiency services (resource allocation, accounting/logging, protection and security).',
  },
  {
    id: 'ch2-q2',
    topic: 'ch2',
    subtopic: 'API vs System Call',
    question:
      'Why do application programmers typically invoke a standard API (such as POSIX libc or Windows API) instead of coding raw system-call traps directly?',
    options: [
      'APIs provide cross-platform portability and hide low-level trap/register details.',
      'API functions execute inside kernel mode and skip pointer checks in the syscall table.',
      'Raw system calls take zero arguments while API wrappers add variadic argument stacks.',
      'Raw system calls cannot return numeric error codes unless built as shared Windows DLLs.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.3 emphasizes two main reasons: program portability across compliant systems and hiding messy low-level trap and register details behind user-friendly wrappers.',
  },
  {
    id: 'ch2-q3',
    topic: 'ch2',
    subtopic: 'System Call Parameter Passing',
    question:
      'When a system call needs to pass more parameters than fit in CPU registers, what two mechanisms does an OS commonly use?',
    options: [
      'Passing a memory block address in a register, or pushing arguments onto the stack.',
      'Packing arguments into the 8-bit interrupt vector, or writing them to the boot sector.',
      'Spawning setuid helper workers, or writing ASCII strings to /proc status counters.',
      'Flipping the mode bit in user code, or masking interrupts while mutating global heaps.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.3 lists three ways to pass parameters: (1) registers directly, (2) a block/table in memory with its address passed in a register (Linux/Solaris), and (3) pushing onto and popping off the stack.',
  },
  {
    id: 'ch2-q4',
    topic: 'ch2',
    subtopic: 'Policy vs Mechanism',
    question:
      'According to OSC design principles (§2.6.2), what is the practical benefit of separating mechanism ("how") from policy ("what")?',
    options: [
      'Policies can change later without rewriting low-level kernel enforcement mechanisms.',
      'Drivers can run in user space without ever needing message passing or pointer checks.',
      'Windows PE binaries automatically achieve full ABI compatibility on Linux ELF kernels.',
      'Bootloaders can skip loading initramfs by reading scheduling flags from CPU registers.',
    ],
    correctIndex: 0,
    explanation:
      'Separating mechanism (e.g., timer hardware enabling preemption or priority scheduling engine) from policy (e.g., how long the quantum is or who gets priority) keeps kernels flexible as workloads or goals change.',
  },
  {
    id: 'ch2-q5',
    topic: 'ch2',
    subtopic: 'Monolithic vs Microkernel',
    question:
      'What is the classic architectural trade-off when moving from a monolithic kernel to a pure microkernel (such as Mach)?',
    options: [
      'Microkernels gain modularity and isolation, at the cost of extra message-passing overhead.',
      'Microkernels pack all user services into one kernel space so kernel crashes recover easily.',
      'Monolithic kernels route every file call through two user-space switches, lowering speed.',
      'Monolithic kernels omit pointer validation on traps, whereas microkernels forbid IPC ports.',
    ],
    correctIndex: 0,
    explanation:
      'In a microkernel (§2.7.3), only minimal IPC, basic memory, and scheduling remain in kernel space; moving services to user space improves reliability/security/extensibility but adds message-passing and context-switch overhead.',
  },
  {
    id: 'ch2-q6',
    topic: 'ch2',
    subtopic: 'Loadable Kernel Modules & Hybrid Systems',
    question:
      'How do modern Linux Loadable Kernel Modules (LKMs) combine advantages of both layered/microkernel modularity and monolithic speed?',
    options: [
      'Modules load at runtime into kernel space and use direct calls without IPC overhead.',
      'Modules run isolated inside unprivileged user processes via Mach message ports.',
      'Modules require recompiling the entire kernel image whenever a USB device attaches.',
      'Modules translate Java bytecode ahead-of-time into native ARM machine instructions.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.7.4 explains that LKMs (e.g., Linux insmod/rmmod) look modular like microkernels/layers (clean interfaces, dynamic loading), yet run in kernel space via direct calls like monolithic kernels without message-passing penalty.',
  },
  {
    id: 'ch2-q7',
    topic: 'ch2',
    subtopic: 'macOS, iOS & Android Architectures',
    question:
      'Which combination accurately describes the kernel architecture of macOS/iOS (Darwin) versus Android?',
    options: [
      'Darwin merges Mach, BSD, and I/O Kit in kernel space; Android pairs modified Linux with Binder and ART.',
      'Darwin runs as a pure user-space microkernel; Android relies on the Windows NT kernel and ALPC ports.',
      'Darwin replaces BSD APIs with Windows Pico processes; Android builds C libraries with Mach-O linkers.',
      'Darwin boots exclusively from EEPROM flash; Android runs Java apps solely via JIT without AOT code.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.7.5 details Darwin (Mach microkernel + BSD subsystem + I/O Kit/kexts integrated in a single kernel address space) and Android (modified Linux kernel + HAL + Binder IPC + Bionic + ART AOT native compilation).',
  },
  {
    id: 'ch2-q8',
    topic: 'ch2',
    subtopic: 'Linkers, Loaders & Object Formats',
    question:
      'Why does dynamically linked code (e.g., libc.so or kernel32.dll) avoid bloating every executable binary on disk and in memory?',
    options: [
      'Stubs resolve shared routines at load or run time so processes share one copy.',
      'Static linkers drop function prologues and store arguments in the MBR partition.',
      'Relocatable object files execute inside CPU registers without virtual addresses.',
      'An ABI wrapper translates Mach-O instructions to ASCII scripts before ELF loading.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.4 explains that dynamic linking (DLLs / shared libraries) defers linking until load or run time and lets multiple processes share one copy of the library code in memory.',
  },
  {
    id: 'ch2-q9',
    topic: 'ch2',
    subtopic: 'System Boot Sequence',
    question:
      'In a standard Linux boot sequence (UEFI + GRUB), what role does initramfs play before the real root file system is mounted?',
    options: [
      'It supplies a temporary in-memory root with drivers to mount the real root disk.',
      'It writes user crash core dumps into raw swap space whenever a panic happens.',
      'It replaces UEFI firmware so the motherboard skips power-on self-test hardware init.',
      'It operates as the user-space systemd daemon that launches graphical login shells.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.9 describes how GRUB loads both the compressed kernel (vmlinuz) and initramfs into memory; the kernel uses initramfs to load storage drivers before mounting the actual root file system and starting systemd.',
  },
  {
    id: 'ch2-q10',
    topic: 'ch2',
    subtopic: 'Debugging & Tracing',
    question:
      'Which Linux tool uses user-space system-call interposition to trace every system call a single command makes, versus sampling/instrumenting kernel events with minimal overhead?',
    options: [
      'strace records a process’s system calls; eBPF/BCC attaches live kernel probes.',
      'core dump captures live packets with tcpdump; gdb boots the UEFI firmware loader.',
      'insmod reads CPU metrics from /proc; strace compiles relocatable ELF objects.',
      'iostat logs user-space heap allocations; vmstat injects hardware traps into apps.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.10 contrasts per-process system-call tracing (strace) and dynamic kernel tracing/performance tools like DTrace and Linux BCC/eBPF.',
  },

  /* ================= Chapter 3 · Processes & IPC (10 MCQs) ================= */
  {
    id: 'ch3-q1',
    topic: 'ch3',
    subtopic: 'Process Memory Layout',
    question:
      'Inside a process’s virtual address space, which two dynamic sections grow toward one another across unused address space?',
    options: [
      'The heap grows upward toward higher addresses while the stack grows downward.',
      'The text segment grows upward while global variables in data grow downward.',
      'The process control block grows upward while interrupt vectors grow downward.',
      'The BSS segment expands downward into argv while code pages shrink upward.',
    ],
    correctIndex: 0,
    explanation:
      'OSC Fig 3.1 shows text (code) and data fixed at the bottom, while the heap (dynamic malloc/new allocations) grows upward and the call stack grows downward.',
  },
  {
    id: 'ch3-q2',
    topic: 'ch3',
    subtopic: 'Process States',
    question:
      'When a process blocked on disk read() receives its completion interrupt from the disk controller, which state transition occurs immediately?',
    options: [
      'Waiting → Ready (enters ready queue for CPU dispatch).',
      'Waiting → Running (registers are restored straight to CPU).',
      'Waiting → New (long-term scheduler reloads it from disk).',
      'Running → Waiting (stays blocked until its slice ends).',
    ],
    correctIndex: 0,
    explanation:
      'OSC Fig 3.2 strictly enforces Waiting → Ready on I/O or event completion; a process can never jump straight from Waiting to Running because the CPU scheduler must dispatch it from Ready.',
  },
  {
    id: 'ch3-q3',
    topic: 'ch3',
    subtopic: 'PCB & Context Switch',
    question:
      'Which statement accurately characterizes a CPU context switch between two processes?',
    options: [
      'It saves current state to its PCB and loads the next PCB; it is pure overhead.',
      'It runs in user mode while reusing the outgoing process’s heap and global pages.',
      'It cuts dispatch latency to zero if both processes share the same effective UID.',
      'It leaves the outgoing program counter untouched so registers never need reloading.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §3.2.3 defines context switching as saving old process state into its PCB and reloading new process state from its PCB; the system does no useful user work during this time.',
  },
  {
    id: 'ch3-q4',
    topic: 'ch3',
    subtopic: 'fork(), exec(), wait(), exit()',
    question:
      'In UNIX/POSIX process creation, what is the return value behavior of fork() and the typical effect of calling execlp() right after?',
    options: [
      'fork() returns 0 to child and child PID to parent; execlp() replaces memory and does not return.',
      'fork() returns parent PID to child and 0 to parent; execlp() returns 0 to continue the next line.',
      'fork() shares writable global variables by default; execlp() spawns a sibling before wait().',
      'fork() creates only a new stack inside the parent; execlp() passes an exit code straight to systemd.',
    ],
    correctIndex: 0,
    explanation:
      'fork() returns 0 to the newly created child and the child’s positive PID to the parent. Calling exec() overwrites the process’s address space with the new program, never returning unless an error occurs.',
  },
  {
    id: 'ch3-q5',
    topic: 'ch3',
    subtopic: 'Zombie vs Orphan Processes',
    question:
      'How does a zombie process differ from an orphan process in UNIX/Linux?',
    options: [
      'A zombie exited before parent wait(); an orphan keeps running and is adopted by PID 1.',
      'A zombie keeps running after its parent dies; an orphan exited and keeps heap memory.',
      'A zombie can never be reaped by wait(); an orphan triggers cascading child termination.',
      'A zombie has no process-table entry; an orphan stays permanently in Waiting for I/O.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §3.3.2 defines a zombie as a terminated process whose parent hasn’t yet invoked wait() (so its process-table entry remains to hold exit status), whereas an orphan is a living child whose parent terminated, reassigned to init/systemd (PID 1).',
  },
  {
    id: 'ch3-q6',
    topic: 'ch3',
    subtopic: 'fork() Process Count',
    question:
      'Suppose a C program executes: fork(); fork(); fork(); with no conditional checks around any fork() call. How many processes exist afterward (including the original parent)?',
    options: [
      '8 total processes (1 parent + 7 children).',
      '6 total processes (1 parent + 5 children).',
      '4 total processes (1 parent + 3 children).',
      '7 total processes (1 parent + 6 children).',
    ],
    correctIndex: 0,
    explanation:
      'Each unconditional fork() doubles the number of active processes: 1 → 2 → 4 → 8 = 2^3 total processes (2^3 − 1 = 7 children).',
  },
  {
    id: 'ch3-q7',
    topic: 'ch3',
    subtopic: 'IPC: Shared Memory vs Message Passing',
    question:
      'Why is shared-memory IPC generally faster for large, frequent data exchanges on one machine than kernel-mediated message passing?',
    options: [
      'After setup, reads and writes happen at memory speed with no kernel traps per transfer.',
      'Shared memory enforces hardware mutual exclusion automatically without synchronization.',
      'Shared memory compresses buffers in L1 cache while messages flush packets to disk.',
      'Message passing cannot run on one host without routing across 127.0.0.1 TCP sockets.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §3.4 explains that shared memory needs kernel help only to establish the shared segment; subsequent accesses are routine memory reads/writes, whereas message passing typically incurs system-call and kernel-copy overhead per message.',
  },
  {
    id: 'ch3-q8',
    topic: 'ch3',
    subtopic: 'Circular Bounded Buffer',
    question:
      'In OSC’s circular bounded-buffer array of size BUFFER_SIZE = 6 (with in == out for Empty and (in + 1) % 6 == out for Full), what is the maximum number of items the buffer can hold simultaneously?',
    options: [
      '5 items (one slot stays free to tell Full from Empty).',
      '6 items (all slots fill when in wraps around to out).',
      '4 items (two sentinel slots protect producer and consumer).',
      '7 items (an extra kernel ring holds the overflow item).',
    ],
    correctIndex: 0,
    explanation:
      'Because in == out signifies empty, leaving one slot unused lets (in + 1) % BUFFER_SIZE == out unambiguously mean full, giving a capacity of BUFFER_SIZE − 1 = 5 items.',
  },
  {
    id: 'ch3-q9',
    topic: 'ch3',
    subtopic: 'Pipes: Ordinary vs Named (FIFO)',
    question:
      'Which comparison between UNIX ordinary pipes and named pipes (FIFOs) is accurate?',
    options: [
      'Ordinary pipes require parent-child ancestry and close on exit; FIFOs link unrelated processes.',
      'Ordinary pipes are full-duplex over TCP; FIFOs work strictly between parent and child tasks.',
      'Ordinary pipes persist on disk after reboot; FIFOs exist only in registers during fork().',
      'Ordinary pipes allow bidirectional concurrent writes on one fd; FIFOs support only kernel threads.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §3.7.4 notes UNIX ordinary pipes require producer-consumer relationships (typically parent-child) and cease when both ends close, while UNIX FIFOs have file-system names, allow unrelated processes on the same machine, and outlive their creators.',
  },
  {
    id: 'ch3-q10',
    topic: 'ch3',
    subtopic: 'Sockets & RPC',
    question:
      'During Remote Procedure Calls (RPC), why must stubs perform parameter marshaling with a format such as XDR (External Data Representation)?',
    options: [
      'To pack arguments in neutral byte order, resolving endianness differences.',
      'To run client and server inside one shared memory map via shm_open().',
      'To replace ports under 1024 with dynamic UDP matchmaker broadcasts.',
      'To guarantee exact-once delivery without acknowledgments or timestamps.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §3.8.2 explains that client/server machines may represent integers/floats differently (big-endian vs little-endian), so RPC stubs marshal parameters into a neutral XDR representation before network transmission.',
  },

  /* ================= Chapter 4 · Threads & Concurrency (10 MCQs) ================= */
  {
    id: 'ch4-q1',
    topic: 'ch4',
    subtopic: 'Thread Private vs Shared State',
    question:
      'Which set of resources belongs privately to each individual thread rather than being shared among sibling threads of the same process?',
    options: [
      'Thread ID, program counter, register set, and stack.',
      'Code section, global data, heap, and open files.',
      'Malloc buffers, signal handlers, globals, and env.',
      'Mmap regions, page tables, and working directory.',
    ],
    correctIndex: 0,
    explanation:
      'OSC Fig 4.1 explicitly separates per-thread state (thread ID, program counter, register set, stack) from process-wide shared state (code, data, files).',
  },
  {
    id: 'ch4-q2',
    topic: 'ch4',
    subtopic: 'Concurrency vs Parallelism',
    question:
      'How does concurrency differ from parallelism on computer hardware?',
    options: [
      'Concurrency lets tasks make interleaved progress; parallelism runs tasks simultaneously across cores.',
      'Concurrency needs at least two physical cores; parallelism interleaves slices on one hardware thread.',
      'Concurrency splits code into distinct tasks; parallelism maps user threads strictly via Many-to-One.',
      'Concurrency guarantees linear N× speedup; parallelism degrades whenever serial fraction S nears zero.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.2 distinguishes concurrency (supporting more than one task making progress via time slicing on one or more cores) from parallelism (truly simultaneous execution on multiple cores).',
  },
  {
    id: 'ch4-q3',
    topic: 'ch4',
    subtopic: 'Data vs Task Parallelism',
    question:
      'Splitting a 10-million-element array into four slices so four threads sum their respective slices concurrently exemplifies which form of parallelism?',
    options: [
      'Data parallelism: running the same operation across subsets of data.',
      'Task parallelism: running different independent operations across cores.',
      'Cooperative multiplexing: mapping kernel threads onto one user stack.',
      'Asymmetric multiprocessing: routing I/O interrupts to worker cores.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.2.2 contrasts data parallelism (same operation on subsets of the same data across cores) with task parallelism (distinct threads performing unique operations).',
  },
  {
    id: 'ch4-q4',
    topic: 'ch4',
    subtopic: "Amdahl's Law",
    question:
      'An application is 80% parallel and 20% serial (S = 0.20). Using Amdahl’s Law, what are the speedup with N = 4 cores and the theoretical upper limit as N → ∞?',
    options: [
      '2.5× speedup on 4 cores; 5× maximum limit.',
      '3.2× speedup on 4 cores; 8× maximum limit.',
      '2.0× speedup on 4 cores; 4× maximum limit.',
      '4.0× speedup on 4 cores; unbounded maximum limit.',
    ],
    correctIndex: 0,
    explanation:
      'Speedup ≤ 1 / (S + (1 − S)/N) = 1 / (0.20 + 0.80/4) = 1 / 0.40 = 2.5×. As N → ∞, the limit is 1 / S = 1 / 0.20 = 5×.',
  },
  {
    id: 'ch4-q5',
    topic: 'ch4',
    subtopic: 'Multithreading Models',
    question:
      'What are the two major drawbacks of the Many-to-One multithreading model?',
    options: [
      'One blocking syscall stalls the process, and threads cannot run in parallel on multicores.',
      'Thread creation costs as much as fork(), and kernel thread tables quickly overflow RAM.',
      'Every thread needs its own heap and page table, blocking shared global variables.',
      'User thread libraries cannot switch contexts without trapping to the kernel on yields.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.3.1 highlights both drawbacks of Many-to-One: (1) any blocking syscall freezes the whole process because the kernel sees only one thread, and (2) multiple user threads cannot execute in parallel across multiple cores.',
  },
  {
    id: 'ch4-q6',
    topic: 'ch4',
    subtopic: 'One-to-One vs Many-to-Many',
    question:
      'Why do Windows and Linux adopt the One-to-One threading model despite higher per-thread creation overhead than Many-to-One?',
    options: [
      'It enables multicore parallelism and keeps other threads active during blocking calls.',
      'It removes kernel thread control blocks completely from CPU scheduling.',
      'It supports unlimited user threads on chips without kernel stack RAM.',
      'It relies on scheduler activations and upcalls for every blocking read.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.3.2 states that One-to-One provides greater concurrency (other threads run during a blocking syscall) and true multicore parallelism; Linux and Windows both implement One-to-One.',
  },
  {
    id: 'ch4-q7',
    topic: 'ch4',
    subtopic: 'Implicit Threading: Pools, Fork-Join, OpenMP, GCD',
    question:
      'Which pairing correctly matches an implicit-threading technology with its execution model?',
    options: [
      'Thread pools reuse bounded workers; OpenMP marks parallel regions with #pragma directives.',
      'Thread pools spawn an unlimited kernel thread per task; GCD forbids closures on concurrent queues.',
      'OpenMP restricts tasks to user green threads; Java ForkJoinPool disables work-stealing.',
      'Apple GCD runs only on Linux ELF binaries; Windows pools block callers using fork().',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.5 covers Thread Pools (bounded pre-created threads taking queued tasks), Fork-Join (divide-and-conquer + work stealing), OpenMP (C/C++ compiler #pragma directives), and Apple GCD (blocks placed onto serial/concurrent dispatch queues).',
  },
  {
    id: 'ch4-q8',
    topic: 'ch4',
    subtopic: 'fork() & exec() in Multithreaded Programs',
    question:
      'If one thread in a multithreaded process calls fork() followed immediately by exec(), why do many UNIX systems provide a fork() variant that duplicates only the calling thread?',
    options: [
      'Since exec() replaces the entire address space immediately, copying other threads is wasted work.',
      'POSIX forbids a child process from running exec() while it shares descriptors with sibling threads.',
      'Duplicating every thread forces the parent to switch from One-to-One to Many-to-One scheduling.',
      'Child processes created by fork() keep the parent PID until exec() clears their thread stacks.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.6.1 explains the two fork() semantics: duplicate all threads vs. duplicate only the calling thread. If exec() runs immediately after fork(), copying all other threads wastes work since exec() replaces the entire process.',
  },
  {
    id: 'ch4-q9',
    topic: 'ch4',
    subtopic: 'Thread Cancellation & TLS',
    question:
      'Why is deferred thread cancellation preferred over asynchronous cancellation in production thread libraries such as Pthreads?',
    options: [
      'It terminates at safe cancellation points rather than mid-update with held locks.',
      'Asynchronous cancellation delays exit until every sibling returns from main().',
      'Deferred cancellation moves heap allocations into Thread-Local Storage safely.',
      'Asynchronous cancellation works only when signals arrive into private registers.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.6.3 notes asynchronous cancellation terminates a thread immediately even while updating shared data or holding system resources, whereas deferred cancellation checks cancellation flags safely at cancellation points.',
  },
  {
    id: 'ch4-q10',
    topic: 'ch4',
    subtopic: 'Linux clone() & Windows Threads',
    question:
      'How does the Linux clone() system call blur the traditional distinction between processes and threads?',
    options: [
      'Bitmask flags let clone() specify exactly which memory, file, and signal state two tasks share.',
      'clone() forces every new task to copy the parent address space eagerly without copy-on-write.',
      'clone() maps user coroutines onto one kernel task using hardware scheduler activations.',
      'clone() builds a Windows TEB block inside user space rather than allocating task_struct.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.7.2 describes Linux’s uniform task representation (task_struct): fork() calls clone() with minimal sharing, whereas pthread creation invokes clone() with CLONE_VM, CLONE_FS, CLONE_FILES, and CLONE_SIGHAND set.',
  },

  /* ================= Chapter 5 · CPU Scheduling (10 MCQs) ================= */
  {
    id: 'ch5-q1',
    topic: 'ch5',
    subtopic: 'Preemptive vs Non-Preemptive Scheduling',
    question:
      'Among the four CPU scheduling decision points in OSC §5.1.3, which two occur only under preemptive (and not strictly non-preemptive) scheduling?',
    options: [
      'Running → Ready (timer interrupt) and Waiting → Ready (I/O wake-up).',
      'Running → Waiting (blocking I/O) and Running → Terminated (exit).',
      'New → Ready (job admission) and Terminated → Orphan (parent exit).',
      'Waiting → Terminated (abort) and Idle → Running (cold bootstrap).',
    ],
    correctIndex: 0,
    explanation:
      'In OSC §5.1.3, circumstances (1) Running → Waiting and (4) Terminates are non-preemptive (process yields voluntarily). Circumstances (2) Running → Ready and (3) Waiting → Ready invoke scheduling only in preemptive kernels.',
  },
  {
    id: 'ch5-q2',
    topic: 'ch5',
    subtopic: 'Scheduling Metrics',
    question:
      'A process arrives at AT = 3, first starts on the CPU at t = 7, has CPU burst BT = 6, and finishes at CT = 18. What are its TAT, WT, and RT?',
    options: [
      'TAT = 15, WT = 9, RT = 4.',
      'TAT = 18, WT = 12, RT = 7.',
      'TAT = 15, WT = 11, RT = 4.',
      'TAT = 11, WT = 5, RT = 3.',
    ],
    correctIndex: 0,
    explanation:
      'TAT = CT − AT = 18 − 3 = 15. WT = TAT − BT = 15 − 6 = 9. RT = first CPU start − AT = 7 − 3 = 4.',
  },
  {
    id: 'ch5-q3',
    topic: 'ch5',
    subtopic: 'FCFS & Convoy Effect',
    question:
      'What causes the convoy effect in First-Come, First-Served (FCFS) scheduling?',
    options: [
      'One long CPU-bound process at the queue head delays many shorter jobs behind it.',
      'Tiny time quanta cause rapid context switches before short bursts finish.',
      'High-priority bursts continually preempt long jobs, causing permanent starvation.',
      'Timer interrupts double-count dispatch latency when the ready queue sits empty.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §5.3.1 illustrates the convoy effect with CPU bursts (24, 3, 3): putting the 24-tick job first raises average waiting time from 3 to 17 ticks.',
  },
  {
    id: 'ch5-q4',
    topic: 'ch5',
    subtopic: 'SJF, SRTF & Burst Prediction',
    question:
      'Given α = 0.5, previous estimate τ₀ = 10 ms, and measured bursts t₀ = 6 ms then t₁ = 4 ms, what are the exponential-averaging predictions τ₁ and τ₂?',
    options: [
      'τ₁ = 8 ms, then τ₂ = 6 ms.',
      'τ₁ = 6 ms, then τ₂ = 5 ms.',
      'τ₁ = 8 ms, then τ₂ = 4 ms.',
      'τ₁ = 7 ms, then τ₂ = 5.5 ms.',
    ],
    correctIndex: 0,
    explanation:
      'Using τ_{n+1} = α·t_n + (1 − α)·τ_n: τ₁ = 0.5(6) + 0.5(10) = 8 ms; τ₂ = 0.5(4) + 0.5(8) = 6 ms.',
  },
  {
    id: 'ch5-q5',
    topic: 'ch5',
    subtopic: 'Round Robin & Time Quantum',
    question:
      'In Round Robin scheduling, what happens if the time quantum q is chosen very small versus much larger than every process’s CPU burst?',
    options: [
      'Tiny q adds heavy context-switch overhead; huge q reduces Round Robin to FCFS.',
      'Tiny q turns Round Robin into non-preemptive SJF; huge q ends all starvation.',
      'Tiny q cuts dispatch latency to zero; huge q beats SRTF average waiting time.',
      'Tiny q doubles CPU throughput; huge q stops Waiting → Ready transitions.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §5.3.4 shows the classic quantum trade-off and recommends keeping roughly 80% of CPU bursts shorter than q: too small wastes CPU on switches; too large reduces RR to FCFS.',
  },
  {
    id: 'ch5-q6',
    topic: 'ch5',
    subtopic: 'Priority Starvation & MLFQ',
    question:
      'How do Priority scheduling and Multilevel Feedback Queue (MLFQ) scheduling prevent low-priority or long CPU-bound processes from starving?',
    options: [
      'Aging gradually boosts the priority of processes waiting a long time.',
      'Hard affinity locks every runnable task permanently onto one NUMA core.',
      'Timer interrupts are disabled whenever low-priority batch queues fill.',
      'The dispatcher forces FCFS mode after two consecutive I/O burst cycles.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §5.3.3 & §5.3.6 identify aging as the standard remedy for indefinite blocking (starvation), ensuring any long-waiting process eventually reaches top priority.',
  },
  {
    id: 'ch5-q7',
    topic: 'ch5',
    subtopic: 'Thread & Multiprocessor Scheduling',
    question:
      'In multiprocessor systems, how do Processor Affinity and Load Balancing pull scheduling decisions in opposite directions?',
    options: [
      'Affinity keeps threads on one core for warm caches; load balancing moves them to balance queues.',
      'Affinity moves threads across NUMA nodes; load balancing reserves one core strictly for interrupts.',
      'Affinity applies solely to Many-to-One threads; load balancing removes single-core dispatch latency.',
      'Affinity lowers warm cache hits intentionally; load balancing stops pull migration on idle cores.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §5.5.4 notes that migrating a busy thread to balance per-core runqueues invalidates warm cache/NUMA affinity benefits, so systems balance carefully between keeping affinity and correcting imbalances.',
  },
  {
    id: 'ch5-q8',
    topic: 'ch5',
    subtopic: 'Real-Time CPU Scheduling',
    question:
      'Compare Rate-Monotonic (RM) scheduling and Earliest-Deadline-First (EDF) scheduling for periodic real-time tasks:',
    options: [
      'RM uses static 1/period priorities (~69% bound); EDF uses dynamic deadline priorities (100%).',
      'RM updates dynamic priorities on every deadline up to 100%; EDF uses static priorities near 69%.',
      'RM guarantees every task set meets deadlines at any load; EDF bans preemption during bursts.',
      'RM allocates fixed lottery tickets per task; EDF ignores task deadlines in favor of FCFS.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §5.6 contrasts Rate-Monotonic (static priorities, shorter period = higher priority, worst-case bound N(2^{1/N}−1) → ln 2 ≈ 0.69) with EDF (dynamic priorities, earlier deadline = higher priority, theoretically optimal up to 100% utilization).',
  },
  {
    id: 'ch5-q9',
    topic: 'ch5',
    subtopic: 'OS Examples: Linux CFS',
    question:
      'How does the Linux Completely Fair Scheduler (CFS) choose which runnable task executes next?',
    options: [
      'It picks the leftmost task in a red-black tree with the lowest vruntime.',
      'It cycles round-robin across 140 priority arrays in a global FIFO list.',
      'It assigns equal 100 ms slices ignoring nice values and averages bursts.',
      'It schedules user threads via PCS inside glibc without kernel preemption.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §5.7.1 details Linux CFS: each task accumulates vruntime weighted by its nice value (lower nice → slower vruntime growth), and the scheduler picks the leftmost node (lowest vruntime) in a red-black tree.',
  },
  {
    id: 'ch5-q10',
    topic: 'ch5',
    subtopic: "Evaluation & Little's Law",
    question:
      "Using Little's Law (n = λ × W) on a steady-state ready queue where 8 processes arrive per second (λ = 8 proc/s) and stay in the queue an average of W = 2.5 seconds, how many processes are in the queue on average?",
    options: [
      '20 processes on average (n = 8 × 2.5).',
      '3.2 processes on average (n = 8 / 2.5).',
      '10.5 processes on average (n = 8 + 2.5).',
      '5.5 processes on average (n = 8 − 2.5).',
    ],
    correctIndex: 0,
    explanation:
      "OSC §5.8.2 states Little's Formula: n = λ × W = (8 processes/sec) × (2.5 sec) = 20 processes in the queue on average.",
  },

  /* ================= Chapter 6 · Synchronization Tools (Topic 2.2 · 10 MCQs) ================= */
  {
    id: 'ch6-q1',
    topic: 'ch6',
    subtopic: 'Race Conditions',
    question:
      'Starting from count = 5, why can concurrent count++ and count-- produce final values of 4 or 6?',
    options: [
      'Each increment/decrement compiles into separate load, add/sub, and store machine steps.',
      'The C compiler executes count++ twice whenever two threads access stack local frames.',
      'Hardware timers automatically reset shared integer counters during preemption ticks.',
      'The linker maps shared variables into read-only text pages that ignore late writes.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.1 shows count++ and count-- each translate into three low-level register instructions. Interleaving loads and stores overwrites whichever update writes first.',
  },
  {
    id: 'ch6-q2',
    topic: 'ch6',
    subtopic: 'Critical-Section Requirements',
    question:
      'Which description accurately matches the Progress requirement for a critical-section solution?',
    options: [
      'When nobody is inside, waiting processes decide next entry without indefinite delay.',
      'Only one process at a time can modify shared variables inside the remainder section.',
      'Every thread automatically receives identical CPU time slices inside kernel routines.',
      'Higher-priority threads preempt any process sleeping inside an I/O wait list.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.2 defines Progress: if no process is in its critical section and some wish to enter, only non-remainder processes decide who enters next, and selection cannot be postponed indefinitely.',
  },
  {
    id: 'ch6-q3',
    topic: 'ch6',
    subtopic: "Peterson's Solution",
    question:
      "Why can Peterson's software solution violate mutual exclusion on modern multicore CPUs?",
    options: [
      'Processors and compilers may reorder independent loads and stores across cores.',
      'It requires disabling maskable interrupts across every thread inside user space.',
      'Its shared turn array overflows whenever three user threads spin on one semaphore.',
      'Each call to turn = j triggers a full context switch into kernel supervisor mode.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.3 explains that modern architectures and optimizing compilers can reorder flag/turn memory operations unless explicit memory barriers enforce ordering.',
  },
  {
    id: 'ch6-q4',
    topic: 'ch6',
    subtopic: 'Memory Barriers & Atomics',
    question:
      'What does a hardware memory barrier guarantee when placed between writing data and setting a ready flag?',
    options: [
      'Prior stores finish globally before any subsequent load or store executes.',
      'Competing threads enter a kernel blocking list until the critical section completes.',
      'All other CPU cores immediately flush their register files and disable preemption.',
      'A multi-step critical section executes without losing its OS time quantum.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.4.1 defines a memory barrier (fence) as ensuring all loads and stores before the barrier complete before any loads and stores after it.',
  },
  {
    id: 'ch6-q5',
    topic: 'ch6',
    subtopic: 'Hardware Instructions',
    question:
      'How do test_and_set() and compare_and_swap() differ when building bounded-waiting locks?',
    options: [
      'Both are atomic; CAS updates only on expected match, and both need waiting[] for bounds.',
      'test_and_set() swaps two pointers unconditionally; CAS sleeps inside a wait queue.',
      'CAS automatically prevents starvation alone; test_and_set() only works on single cores.',
      'test_and_set() handles floating-point values; CAS disables hardware interrupts first.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.4.2 proves basic test_and_set() and CAS loops guarantee mutual exclusion but can starve a waiter unless paired with a circular waiting[] array.',
  },
  {
    id: 'ch6-q6',
    topic: 'ch6',
    subtopic: 'Spinlocks vs. Blocking',
    question:
      'When is a spinlock mutex typically BETTER than a blocking lock, and when is it WORSE?',
    options: [
      'Better for very short holds on multicore; worse on single-CPU or long holds.',
      'Better on single-CPU systems during disk I/O; worse during brief multicore updates.',
      'Better whenever priority inversion occurs; worse for updating single atomic counters.',
      'Better when threads share no memory; worse when all threads execute in user mode.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.5 notes spinlocks avoid context-switch cost when held briefly on multicore systems, but waste an entire slice on a single CPU because the holder cannot run while another thread spins.',
  },
  {
    id: 'ch6-q7',
    topic: 'ch6',
    subtopic: 'Semaphore Ordering',
    question:
      'To force statement S1 in process P1 to ALWAYS execute before S2 in P2 using semaphore synch, how should synch be initialized and used?',
    options: [
      'Init synch = 0; P1 runs S1 then signal(synch); P2 runs wait(synch) then S2.',
      'Init synch = 1; P1 runs wait(synch) then S1; P2 runs signal(synch) then S2.',
      'Init synch = 0; P1 runs wait(synch) then S1; P2 runs S2 then signal(synch).',
      'Init synch = 2; both run wait(synch) first and call signal(synch) upon completion.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.6.1 uses synch = 0 for ordering: P2 blocks on wait(synch) until P1 finishes S1 and calls signal(synch). Starting at 1 would allow S2 to run first.',
  },
  {
    id: 'ch6-q8',
    topic: 'ch6',
    subtopic: 'Blocking Semaphores',
    question:
      'In the non-busy-waiting semaphore implementation (§6.6.2), what does a value of −3 indicate?',
    options: [
      'Three processes are currently blocked and waiting in that semaphore’s list.',
      'Three free resource instances remain available for immediate acquisition.',
      'Three context switches occurred since the semaphore was initialized to zero.',
      'The semaphore overflowed three times because signal() ran before wait().',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.6.2 decrements value on every wait(); when value < 0, its magnitude |value| equals the exact number of processes blocked on S->list.',
  },
  {
    id: 'ch6-q9',
    topic: 'ch6',
    subtopic: 'Monitors & Condition Variables',
    question:
      'How do Signal-and-Wait and Signal-and-Continue differ when x.signal() wakes a thread inside a monitor?',
    options: [
      'Signal-and-Wait pauses the signaler immediately; Signal-and-Continue lets it finish.',
      'Signal-and-Wait discards empty signals; Signal-and-Continue increments a counter.',
      'Signal-and-Wait runs both threads concurrently; Signal-and-Continue kills the waiter.',
      'Signal-and-Wait requires a while re-check; Signal-and-Continue skips entry locking.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.7.1 contrasts Hoare Signal-and-Wait (signaler yields to the woken waiter right away) with Mesa/Java Signal-and-Continue (signaler continues until exiting/waiting, so waiters re-check conditions in a while loop).',
  },
  {
    id: 'ch6-q10',
    topic: 'ch6',
    subtopic: 'Liveness & Priority Inversion',
    question:
      'With priorities L < M < H, L holds a lock needed by H while M is ready to run. How does priority inheritance resolve the delay?',
    options: [
      'L temporarily inherits H’s priority so M cannot preempt L before releasing the lock.',
      'H drops down to L’s priority until M finishes all of its remaining CPU bursts.',
      'M forcibly steals the lock from L and hands ownership directly to waiting process H.',
      'The kernel converts the mutex into a counting semaphore shared by M and H.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.8.2 explains Priority Inheritance: raising L to H’s priority while holding the contested resource prevents medium-priority M from preempting L and indirectly delaying H.',
  },

  /* ================= Chapter 7 · Synchronization Examples (Topic 2.2 · 10 MCQs) ================= */
  {
    id: 'ch7-q1',
    topic: 'ch7',
    subtopic: 'Bounded-Buffer Semaphores',
    question:
      'In the n-slot Bounded-Buffer semaphore solution (§7.1.1), what happens if the producer swaps wait(empty) and wait(mutex) when the buffer is full?',
    options: [
      'Producer sleeps holding mutex, blocking the consumer from removing an item (deadlock).',
      'Consumer empties two slots simultaneously, causing empty to exceed capacity n.',
      'Buffer pointers overwrite slot 0 without modifying the full semaphore counter.',
      'Producer busy-waits harmlessly until the timer switches to the consumer thread.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.1.1 emphasizes ordering: if producer calls wait(mutex) first on a full buffer, it holds mutex while sleeping on wait(empty), deadlocking any consumer trying to acquire mutex.',
  },
  {
    id: 'ch7-q2',
    topic: 'ch7',
    subtopic: 'Readers–Writers Variations',
    question:
      'Compare starvation risks between the First and Second Readers–Writers variations (§7.1.2):',
    options: [
      'First variation can starve writers; second variation can starve readers.',
      'First variation can starve readers; second variation can starve writers.',
      'Both variations guarantee zero starvation by strictly alternating reader/writer turns.',
      'First allows one reader at a time; second lets multiple writers edit concurrently.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.1.2: First Readers–Writers lets new readers join whenever reading is active (starving waiting writers). Second Readers–Writers blocks new readers once a writer waits (starving readers).',
  },
  {
    id: 'ch7-q3',
    topic: 'ch7',
    subtopic: 'Reader–Writer Locks',
    question:
      'When are Reader–Writer locks most advantageous compared to a standard mutex lock?',
    options: [
      'When shared data is read far more frequently than it is modified.',
      'When nearly every operation mutates shared records inside short critical sections.',
      'When threads execute on a single core and spend most time blocked on sockets.',
      'When unrelated processes need mutual exclusion across separate virtual memory maps.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.1.2 explains that because RW locks have higher overhead than plain mutexes, they shine when many readers can run concurrently and writes are rare.',
  },
  {
    id: 'ch7-q4',
    topic: 'ch7',
    subtopic: 'Dining Philosophers Remedies',
    question:
      'Which Dining-Philosophers remedy prevents deadlock specifically by breaking the hold-and-wait condition?',
    options: [
      'Require a philosopher to pick up both chopsticks only if both are free together.',
      'Allow at most four philosophers to sit simultaneously around a five-seat table.',
      'Have odd philosophers grab left first and even philosophers grab right first.',
      'Assign each philosopher a strictly smaller integer priority number before eating.',
    ],
    correctIndex: 0,
    explanation:
      'Acquiring both chopsticks atomically inside a critical section (or via the DiningPhilosophers monitor test()) ensures no philosopher holds one chopstick while waiting on another.',
  },
  {
    id: 'ch7-q5',
    topic: 'ch7',
    subtopic: 'Dining-Philosophers Monitor',
    question:
      'In the OSC monitor solution to Dining Philosophers, how does putdown(i) resume hungry neighbors?',
    options: [
      'It sets state[i] = THINKING and runs test() on both left and right neighbors.',
      'It calls signalAll() on a global condition variable shared by all five seats.',
      'It passes chopstick[i] directly to neighbor (i + 1) % 5 regardless of hunger.',
      'It sets both neighbors to EATING immediately even if their far neighbors are eating.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.1.3.2 resets state[i] = THINKING and invokes test((i + 4) % 5) and test((i + 1) % 5) so either hungry neighbor transitions to EATING if both of its neighbors are idle.',
  },
  {
    id: 'ch7-q6',
    topic: 'ch7',
    subtopic: 'Windows & Linux Kernel Locks',
    question:
      'How does a Windows user-mode critical-section object handle contention on a multiprocessor system?',
    options: [
      'It spins briefly in user space first, then allocates a kernel event object if still held.',
      'It immediately disables interrupts on all cores via a privileged BIOS instruction.',
      'It enters the kernel wait set automatically using a JVM synchronized monitor lock.',
      'It converts into a POSIX named semaphore linked inside the /proc directory tree.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.2.1 explains Windows critical-section objects use adaptive user-space spinning on multicore systems and fall back to a kernel dispatcher event only when the lock remains busy.',
  },
  {
    id: 'ch7-q7',
    topic: 'ch7',
    subtopic: 'POSIX Semaphores',
    question:
      'When choosing between a POSIX named semaphore and an unnamed semaphore, which statement is accurate?',
    options: [
      'Named semaphores work across unrelated processes via sem_open(); unnamed use shared RAM.',
      'Named semaphores spin without blocking; unnamed semaphores only run inside kernel code.',
      'Unnamed semaphores require sem_unlink() cleanup; named semaphores initialize via pshared=0.',
      'Named semaphores limit waits to one thread; unnamed semaphores ignore initial counts.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.3.2 distinguishes sem_open() named semaphores (discoverable by string name across unrelated processes) from sem_init() unnamed semaphores placed in shared process/thread memory.',
  },
  {
    id: 'ch7-q8',
    topic: 'ch7',
    subtopic: 'POSIX Condition Variables',
    question:
      'Why does POSIX pthread_cond_wait(&cond, &mutex) take the mutex as a parameter and sit inside a while loop?',
    options: [
      'It atomically releases mutex to sleep, reacquires it on wake, and re-checks for spurious wakes.',
      'It locks mutex permanently for the signaler so no other condition variable can be created.',
      'It decrements a counting semaphore first and skips re-checking once signal() executes.',
      'It promotes the caller above real-time priority until pthread_cond_destroy() finishes.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.3.3 notes pthread_cond_wait() atomically unlocks mutex while sleeping and reacquires it upon waking; wrapping it in while (!predicate) guards against stolen conditions and spurious wake-ups.',
  },
  {
    id: 'ch7-q9',
    topic: 'ch7',
    subtopic: 'Java Monitors & ReentrantLock',
    question:
      'Inside a Java synchronized object, what separates the Entry Set from the Wait Set?',
    options: [
      'Entry set holds threads waiting to acquire the lock; wait set holds threads after wait().',
      'Entry set holds daemon background threads; wait set holds high-priority GUI threads.',
      'Entry set releases locks in finally blocks; wait set counts permits via Semaphore.',
      'Entry set spins via CAS instructions; wait set stores immutable Erlang message tuples.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.4.1 diagrams Java monitors: threads blocked trying to enter a synchronized method stay in the Entry Set, whereas the owner calling wait() drops the lock and moves to the Wait Set until notify()/notifyAll().',
  },
  {
    id: 'ch7-q10',
    topic: 'ch7',
    subtopic: 'Lock-Free Alternatives',
    question:
      'How do Transactional Memory and functional languages (like Erlang/Scala) avoid traditional mutex deadlocks?',
    options: [
      'Transactions roll back conflicts without locks; functional languages keep state immutable.',
      'Transactions disable multicore preemption; functional languages mandate global spinlocks.',
      'Transactions assign odd/even lock orders; functional languages wrap every call in wait().',
      'Transactions convert mutexes to binary semaphores; functional languages require /proc.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.5 explains Transactional Memory executes atomic read/write blocks with rollback/retry on conflicts (zero locks → zero lock deadlock), while pure functional languages use immutable data so shared races cannot occur.',
  },

  /* ================= Chapter 8 · Unit 4 (Deadlocks & Resource Allocation) ================= */
  {
    id: 'ch8-q1',
    topic: 'ch8',
    subtopic: 'Deadlock vs. Livelock',
    question:
      'How does livelock (e.g., two threads calling pthread_mutex_trylock() in opposite lock order) differ from deadlock?',
    options: [
      'Livelocked threads block in the OS wait queue with zero CPU usage.',
      'Livelock occurs only on single-core CPUs using spinlocks.',
      'Livelock requires at least three mutexes, while deadlock needs two.',
      'Livelocked threads remain runnable, retrying failed calls.',
    ],
    correctIndex: 3,
    explanation:
      'OSC §8.2.1 distinguishes deadlock (threads stay blocked waiting on peers) from livelock (threads repeatedly retry actions that fail—mitigated by randomized backoff).',
  },
  {
    id: 'ch8-q2',
    topic: 'ch8',
    subtopic: 'Resource-Allocation Graph Cycles',
    question:
      'In a resource-allocation graph where every resource type has multiple instances (k > 1), a directed cycle appears. What follows?',
    options: [
      'The system is definitely deadlocked across all threads in that cycle.',
      'The system stays safe whenever one unallocated instance exists.',
      'A cycle is necessary but not sufficient—deadlock may or may not exist.',
      'Hold-and-wait fails, so the cycle resolves itself without intervention.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §8.3.2 & Fig. 8.6 show that with multi-instance resources, a thread outside the cycle (such as T4 holding R2) can release an instance and break the cycle.',
  },
  {
    id: 'ch8-q3',
    topic: 'ch8',
    subtopic: 'Deadlock Prevention',
    question:
      'Why is breaking circular wait via total lock ordering the most practical prevention method, and what loophole remains?',
    options: [
      'Mutexes are made sharable, though write locks still serialize callers.',
      'Waiters yield all held locks, though priority inversion stalls callers.',
      'Ordering F(Rj) > F(Ri) blocks cycles, though dynamic locks can swap.',
      'Allocations preempt blocked holders, though semaphores lose wakeups.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §8.5.4 proves strict increasing ordering F(R_j) > F(R_i) forbids cycles, yet dynamic pairs like transaction(from, to) require canonical ordering (e.g., System.identityHashCode) to prevent transposed order.',
  },
  {
    id: 'ch8-q4',
    topic: 'ch8',
    subtopic: 'Safe vs. Unsafe States',
    question:
      'If a resource allocator enters an UNSAFE state after granting an available request, which statement holds true?',
    options: [
      'All waiting threads are already deadlocked and cannot finish.',
      'Threads may still exceed their declared Max claim vector.',
      'Single-instance resource types automatically enter a safe cycle.',
      'Not deadlocked yet, though worst-case requests may block threads.',
    ],
    correctIndex: 3,
    explanation:
      'OSC §8.6.1 Fig. 8.8 notes Deadlock ⊂ Unsafe: an unsafe state is not yet deadlocked because threads might finish without demanding all Max, but the OS cannot prevent deadlock if they do.',
  },
  {
    id: 'ch8-q5',
    topic: 'ch8',
    subtopic: "Banker's Safety & Request Check",
    question:
      'In OSC Example 8.6.3.3, after granting Request1=(1,0,2), Available=(2,3,0) and Need(T0)=(7,4,3). Why must T0’s Request0=(0,2,0) be denied?',
    options: [
      'New Available=(2,1,0) fails Need_i <= Work for every waiting thread.',
      'Request0=(0,2,0) exceeds T0’s declared maximum claim vector Max_0.',
      'Available=(2,3,0) has fewer C instances than T0 already requested.',
      'Granting (0,2,0) allows only T2 to finish, stranding T1 and T3.',
    ],
    correctIndex: 0,
    explanation:
      'Pretending to grant (0,2,0) drops Available to (2,1,0). Checking Need: T0(7,4,3), T1(0,2,0), T2(6,0,0), T3(0,1,1), T4(4,3,1)—none satisfy Need_i ≤ (2,1,0), so the state is unsafe.',
  },
  {
    id: 'ch8-q6',
    topic: 'ch8',
    subtopic: 'Detection vs. Avoidance Complexity',
    question:
      'How does the multi-instance deadlock detection algorithm differ from the Banker’s safety algorithm?',
    options: [
      'Detection tests Need_i <= Work and sets Finish[i]=true for all zero-Max threads.',
      'Banker’s ignores Allocation_i when updating Work, whereas Detection subtracts it.',
      'Detection checks Wait-For cycles in O(n) steps while Banker’s takes O(m * n).',
      'Detection tests Request_i <= Work and assumes runnable threads soon release.',
    ],
    correctIndex: 3,
    explanation:
      'Both run in O(m·n^2), but Banker’s checks worst-case future Need_i whereas Detection checks immediate Request_i, marks Allocation_i=0 as Finish[i]=true, and optimistically assumes runnable threads release resources.',
  },
  {
    id: 'ch8-q7',
    topic: 'ch8',
    subtopic: 'Wait-For Graph',
    question:
      'When collapsing a single-instance Resource-Allocation Graph into a Wait-For Graph, how is directed edge Ti -> Tj created?',
    options: [
      'Whenever Ti holds a resource Rq that Tj is waiting to acquire.',
      'Whenever Ti and Tj both hold instances of a multi-instance pool.',
      'Whenever Ti has a smaller Max vector than Tj across all types.',
      'Whenever Ti waits on resource Rq currently held by thread Tj.',
    ],
    correctIndex: 3,
    explanation:
      'OSC §8.7.1 defines Wait-For edge T_i → T_j iff the RAG contains request edge T_i → R_q and assignment edge R_q → T_j; cycles indicate deadlock in O(n^2) time.',
  },
  {
    id: 'ch8-q8',
    topic: 'ch8',
    subtopic: 'Deadlock Recovery & Starvation',
    question:
      'When recovering from deadlock via resource preemption, why should victim cost include the thread’s prior rollback count?',
    options: [
      'To prevent repeated low-cost victim selection from starving a thread.',
      'To make partial rollbacks execute without saving checkpointed state.',
      'To guarantee preempted mutex locks leave shared pointers consistent.',
      'To ensure aborting all processes drops cycle detection below O(n^2).',
    ],
    correctIndex: 0,
    explanation:
      'OSC §8.8.2 notes three preemption issues—victim selection, rollback, and starvation—and includes rollback count in cost so no process is preempted indefinitely.',
  },
  {
    id: 'ch8-q9',
    topic: 'ch8',
    subtopic: "Banker's Exercise 8.9",
    question:
      'In OSC Exercise 8.9 (Allocation/Max for T0..T4), testing Available=(0,3,0,1) vs. (1,0,0,2) gives which outcome?',
    options: [
      '(0,3,0,1) is safe <T2,T1,T3,T4,T0>; (1,0,0,2) is unsafe for every thread.',
      'Both vectors produce safe sequences ending with T0 finishing last.',
      '(0,3,0,1) leaves T0/T4 stuck after T3; (1,0,0,2) safely completes all.',
      'Both vectors are unsafe because Need_3=(4,1,0,2) blocks initially.',
    ],
    correctIndex: 2,
    explanation:
      'With Need rows (2,1,0,3), (1,0,0,1), (0,2,0,0), (4,1,0,2), (2,1,1,3): Available=(0,3,0,1) finishes T2→T1→T3 yielding Work=(5,11,4,2), leaving D=2 short for T0 and T4 (unsafe); Available=(1,0,0,2) completes <T1,T2,T3,T4,T0>.',
  },
  {
    id: 'ch8-q10',
    topic: 'ch8',
    subtopic: "Banker's Exercise 8.28",
    question:
      'In Exercise 8.28, Allocation=[[3,1,4,1],[2,1,0,2],[2,4,1,3],[4,1,1,0],[2,2,2,1]], Max=[[6,4,7,3],[4,2,3,2],[2,5,3,3],[6,3,3,2],[5,6,7,5]], Available=(2,2,2,4). Which statement is right?',
    options: [
      'A request of (0,1,1,0) from T2 leaves Work unsafe for T4.',
      'A request of (2,2,1,2) from T3 can be granted since Need_3 exceeds Work.',
      'Base state is unsafe because only T2 can finish with (2,2,2,4).',
      'Base state is safe via <T2,T3,T0,T1,T4> and T2 (0,1,1,0) is safe.',
    ],
    correctIndex: 3,
    explanation:
      'Base Need_2=(0,1,2,0) ≤ (2,2,2,4) finishes first, yielding Work=(4,6,3,7) which satisfies T3, T0, T1, and T4. Granting T2 (0,1,1,0) leaves Available=(2,1,1,4) and Need_2=(0,0,1,0), preserving the safe sequence.',
  },
  {
    id: 'ch8-q11',
    topic: 'ch8',
    subtopic: 'Single-Type Deadlock-Free Bound',
    question:
      'For m identical instances of one resource type shared by n threads (each requesting/releasing 1 unit at a time, 1 <= Max_i <= m), what guarantees zero deadlock?',
    options: [
      'The sum of all maximum needs across the n threads is less than m.',
      'The average maximum need per thread stays below m divided by n.',
      'Every thread declares Max_i strictly less than m minus n instances.',
      'The sum of maximum needs across all threads stays below m + n.',
    ],
    correctIndex: 3,
    explanation:
      'OSC Exercise 8.23 proves that even if all n threads hold Max_i − 1 units, Σ(Max_i − 1) = ΣMax_i − n < m ensures at least one resource remains free to let one thread finish.',
  },
  {
    id: 'ch8-q12',
    topic: 'ch8',
    subtopic: 'Containment vs. Lock Ordering',
    question:
      'What tradeoff distinguishes containment (acquiring one higher-order lock F before any lock A..E) from total lock ordering?',
    options: [
      'Containment serializes A..E under F; ordering runs disjoint pairs in parallel.',
      'Containment eliminates mutual exclusion while lock ordering limits concurrency.',
      'Lock ordering fails unless every thread holds F during its critical section.',
      'Containment requires Banker’s claims whereas lock ordering allows cycles.',
    ],
    correctIndex: 0,
    explanation:
      'OSC Exercise 8.4 shows containment prevents deadlock by making F a mandatory outer gate (forcing coarse serialization across all A..E users), while strict ordering lets threads locking {A,B} and {C,D} proceed in parallel.',
  },
  {
    id: 'ch8-q13',
    topic: 'ch8',
    subtopic: 'Preemption Policy (Exercise 8.8)',
    question:
      'If blocked threads have their held resources preempted to satisfy another active thread (added back to the blocked thread’s wait vector), what can still occur?',
    options: [
      'Deadlock occurs easily whenever three threads hold one unit each.',
      'Hold-and-wait disappears completely, ending all indefinite waiting.',
      'Preemption rules out deadlock, yet repeated stripping can starve.',
      'Circular wait forms whenever Available drops to zero across types.',
    ],
    correctIndex: 2,
    explanation:
      'OSC Exercise 8.8 notes stripping resources from blocked threads breaks No Preemption (so deadlock is impossible), yet a thread may repeatedly lose its resources and wait forever (indefinite blocking).',
  },
  {
    id: 'ch8-q14',
    topic: 'ch8',
    subtopic: 'Kernel & Runtime Detection Tools',
    question:
      'How do Linux lockdep and BCC deadlock_detector differ in scope and runtime suitability?',
    options: [
      'lockdep runs at low overhead in production; deadlock_detector only checks spinlocks.',
      'Both tools prevent deadlocks automatically by preempting lock holders in production.',
      'lockdep instruments user mutexes at compile time; deadlock_detector patches kernel IRQs.',
      'lockdep checks kernel locks/IRQs; deadlock_detector probes user Pthreads lock calls.',
    ],
    correctIndex: 3,
    explanation:
      'OSC §8.6 & §8.7.1: lockdep monitors kernel lock ordering and IRQ-enabled spinlock bugs (too heavy for production); BCC deadlock_detector probes pthread_mutex_lock/unlock calls in user processes.',
  },
  {
    id: 'ch8-q15',
    topic: 'ch8',
    subtopic: 'Hold-and-Wait Prevention Drawbacks',
    question:
      'Why are both Hold-and-Wait prevention protocols (request all upfront, or release all before requesting more) rarely used in general OSes?',
    options: [
      'They suffer low resource utilization and risk thread starvation.',
      'They require dynamic preemption of mutex locks and transaction logs.',
      'They break mutual exclusion on read-only files and shared pipes.',
      'They trigger wait-for cycles whenever two locks share one type.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §8.5.2 emphasizes two drawbacks of eliminating Hold-and-Wait: allocated resources sit idle for long spans (poor utilization), and threads needing popular resource sets can starve.',
  },
  {
    id: 'ch8-q16',
    topic: 'ch8',
    subtopic: 'Detection Invocation & Database Victims',
    question:
      'What information is lost when deadlock detection runs periodically (e.g., hourly) instead of on every ungranted request, and how does MySQL pick victims?',
    options: [
      'Multi-instance resources cannot be checked periodically; MySQL picks oldest locks.',
      'Periodic scans consume more CPU overhead; MySQL aborts all waiting queries.',
      'Hourly detection triggers circular livelock; MySQL rolls back random locks.',
      'The specific triggering request is lost; MySQL aborts fewest-row-edit jobs.',
    ],
    correctIndex: 3,
    explanation:
      'OSC §8.7.3 notes interval checks lower overhead (e.g., when CPU drops below 40%) but find multiple cycles without identifying the trigger request; MySQL aborts transactions touching the fewest inserted/updated/deleted rows.',
  },

  /* ================= Chapter 9 · Unit 5A (Main Memory) ================= */
  {
    id: 'ch9-q1',
    topic: 'ch9',
    subtopic: 'Base & Limit Hardware Protection',
    question:
      'With hardware base and limit registers protecting a process in physical memory, which range check passes without trapping to the OS?',
    options: [
      'base < address <= base + limit',
      '0 <= address <= base (physical)',
      'limit <= address < base + limit',
      'base <= address < base + limit',
    ],
    correctIndex: 3,
    explanation:
      'OSC §9.1.1 & Fig. 9.2 enforce base ≤ address < base + limit on every user-mode memory reference; loading base and limit registers is a privileged kernel operation.',
  },
  {
    id: 'ch9-q2',
    topic: 'ch9',
    subtopic: 'Address Binding Timing',
    question:
      'Which address-binding stage allows a running process to be relocated to a different physical region mid-execution?',
    options: [
      'Compile time, since absolute code uses fixed static offsets.',
      'Load time, since relocatable code resolves links at startup.',
      'Execution time, using hardware MMU relocation per access.',
      'Link time, since external libraries fix object locations once.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §9.1.2–9.1.3 explains compile-time and load-time binding fix locations prior to running; only execution-time binding with MMU hardware lets the OS move an active process.',
  },
  {
    id: 'ch9-q3',
    topic: 'ch9',
    subtopic: 'Contiguous Allocation (Unit 5 Practice #1)',
    question:
      'Holes in memory order are 300, 600, 350, 200, 750, 125 KB for requests 115, 500, 358, 200, 375 KB. Which algorithm FAILS on 375 KB?',
    options: [
      'First Fit fails because 300 shrinks to 185 and 600 shrinks to 100.',
      'Best Fit fails because every remaining hole stays below 350 KB.',
      'Worst Fit fails because 115 and 500 drain 750 and 358 splits 600.',
      'All three algorithms fail to place both 358 KB and 375 KB.',
    ],
    correctIndex: 2,
    explanation:
      'Worst Fit places 115→750 (635 left), 500→635 (135 left), 358→600 (242 left), 200→350 (150 left); the largest hole remaining is 300 KB, so 375 KB fails. First Fit and Best Fit fit all five.',
  },
  {
    id: 'ch9-q4',
    topic: 'ch9',
    subtopic: 'Fragmentation & 50-Percent Rule',
    question:
      'By First Fit’s 50-percent rule, if N allocated blocks coexist with ~0.5 N wasted holes under external fragmentation, what share of memory is unusable?',
    options: [
      'One-half (50%) of total memory',
      'Two-thirds (66.7%) of total memory',
      'One-quarter (25%) of total memory',
      'One-third (33.3%) of total memory',
    ],
    correctIndex: 3,
    explanation:
      'OSC §9.2.3 computes unused fraction = 0.5N / (N + 0.5N) = 0.5 / 1.5 = 1/3 of total memory lost to external fragmentation.',
  },
  {
    id: 'ch9-q5',
    topic: 'ch9',
    subtopic: 'Paging Address Split (Practice #2)',
    question:
      'With a 1-KB (1,024-byte) page size, what are the (page number p, offset d) pairs for logical addresses 3085 and 42095?',
    options: [
      '(3, 13) and (41, 111)',
      '(3, 85) and (42, 95)',
      '(2, 1037) and (40, 1135)',
      '(3, 13) and (42, 95)',
    ],
    correctIndex: 0,
    explanation:
      '3085 / 1024 = 3 remainder 13 (3 × 1024 = 3072). 42095 / 1024 = 41 remainder 111 (41 × 1024 = 41984; 42095 − 41984 = 111).',
  },
  {
    id: 'ch9-q6',
    topic: 'ch9',
    subtopic: 'TLB Effective Access Time (Practice #3)',
    question:
      'A paging system has a 95% TLB hit ratio with 10 ns main memory access (negligible TLB lookup time). What is the Effective Access Time (EAT)?',
    options: [
      '10.1 ns',
      '10.5 ns',
      '12.0 ns',
      '19.5 ns',
    ],
    correctIndex: 1,
    explanation:
      'EAT = 0.95 × 10 ns + 0.05 × 20 ns = 9.5 + 1.0 = 10.5 ns (a 5% slowdown vs. 10 ns direct RAM access).',
  },
  {
    id: 'ch9-q7',
    topic: 'ch9',
    subtopic: 'Page Sharing & Protection',
    question:
      'When processes P1, P2, and P3 share the standard C library (libc) under paging, how do they avoid duplicating RAM while staying isolated?',
    options: [
      'Read-only code entries map to shared frames; writable data is private.',
      'Each process keeps a private copy of libc frames marked write-only.',
      'The TLB merges all valid-invalid bits into a single global ASID register.',
      'Inverted page tables store multiple <pid, p> entries per physical frame.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §9.3.4 Fig. 9.14 shares re-entrant (read-only) code frames across every process’s page table while keeping writable process data in separate private frames.',
  },
  {
    id: 'ch9-q8',
    topic: 'ch9',
    subtopic: 'Inverted Page Tables',
    question:
      'A 32-bit logical space uses 4-KB pages on a machine with 512 MB RAM. Compare standard per-process entries vs. Inverted Page Table entries:',
    options: [
      '2^17 (~131K) per process vs. 2^20 (~1M) total',
      '2^20 (~1M) per process vs. 2^17 (~131K) total',
      '2^12 (~4K) per process vs. 2^32 (~4G) total',
      '2^20 (~1M) per process vs. 2^20 (~1M) total',
    ],
    correctIndex: 1,
    explanation:
      '32-bit logical / 4 KB (2^12) = 2^20 virtual pages per process. Physical 512 MB (2^29) / 2^12 = 2^17 frames total in one shared Inverted Page Table.',
  },
  {
    id: 'ch9-q9',
    topic: 'ch9',
    subtopic: 'Internal vs. External Fragmentation',
    question:
      'Why does paging eliminate external fragmentation while still allowing slight internal fragmentation?',
    options: [
      'Any free frame holds any page, yet each process’s final page can remain partly empty.',
      'Compaction runs inside every frame boundary, leaving unused holes between segments.',
      'Processes must occupy contiguous physical frames rounded up to power-of-2 sizes.',
      'Internal fragmentation happens whenever a process exceeds its base-plus-limit bound.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §9.2.3 & §9.3.1: Since any free frame satisfies a page request, no memory is stranded between allocations (zero external fragmentation), yet a process’s last page averages half a page unused.',
  },
  {
    id: 'ch9-q10',
    topic: 'ch9',
    subtopic: 'Compaction Prerequisites',
    question:
      'Under what condition is memory compaction able to merge scattered variable-partition holes into one large free block?',
    options: [
      'Only when address binding occurs statically at compile time.',
      'Only when address binding is delayed until load time with base bounds.',
      'Only when address binding occurs dynamically at execution time with MMU.',
      'Only when the OS eliminates internal fragmentation inside fixed frames.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §9.2.3 states compaction shuffles running processes in physical RAM, which is impossible unless relocation is dynamic (execution-time binding via MMU/relocation registers).',
  },
  {
    id: 'ch9-q11',
    topic: 'ch9',
    subtopic: 'Worked Example (100..600 KB)',
    question:
      'Holes `[100, 500, 200, 300, 600]` KB receive requests `[212, 417, 112, 426]` KB in order. After Best Fit places all four, which hole holds `426 KB`?',
    options: [
      'The 500-KB hole (leaving 74 KB unused)',
      'No hole fits 426 KB (only First Fit fits)',
      'The merged 300-KB and 200-KB hole (74 KB)',
      'The 600-KB hole saved last (174 KB left)',
    ],
    correctIndex: 3,
    explanation:
      'In OSC §9.2.2, Best Fit puts 212→300 (88 left), 417→500 (83 left), 112→200 (88 left), saving the 600-KB hole intact for 426 KB (174 KB left). Both First Fit and Worst Fit leave 426 KB waiting.',
  },
  {
    id: 'ch9-q12',
    topic: 'ch9',
    subtopic: 'TLB Flush & ASIDs',
    question:
      'How do Address-Space Identifiers (ASIDs) inside TLB entries improve context-switch performance?',
    options: [
      'They force a full TLB flush on every mode switch into the kernel.',
      'They store the valid-invalid protection bits outside the page table.',
      'They eliminate page walks by caching disk swap offsets inside RAM.',
      'They tag entries by process ID so TLB entries survive switches.',
    ],
    correctIndex: 3,
    explanation:
      'OSC §9.3.2 notes that without ASIDs the TLB must be flushed on context switches so one process cannot read another’s cached mappings; ASID tags let multiple processes share the TLB safely.',
  },
  {
    id: 'ch9-q13',
    topic: 'ch9',
    subtopic: 'Page Table Implementation Overhead',
    question:
      'Why does keeping the page table in main memory using PTBR/PTLR double memory access latency unless hardware caches it?',
    options: [
      'Each memory access reads the RAM page-table entry first, then the word.',
      'PTBR triggers a trap into the OS scheduler on every instruction fetch.',
      'PTLR copies the entire page table into registers on every memory load.',
      'The MMU walks both physical frames and swap backing slots sequentially.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §9.3.2 shows that with a RAM-resident page table, resolving a logical address takes one memory access for the page-table entry and a second memory access for the target word—solved by the associative TLB.',
  },
  {
    id: 'ch9-q14',
    topic: 'ch9',
    subtopic: 'Hashed vs. Hierarchical Page Tables',
    question:
      'How does a Hashed Page Table handle 64-bit virtual addresses cleanly without deep multi-level tree walks?',
    options: [
      'It hashes the virtual page number into a linked chain of mapped pairs.',
      'It indexes one entry per physical frame sorted by process ID and hash.',
      'It splits the 64-bit offset across four fixed page-directory levels.',
      'It maps only active stack pages using base and limit register pairs.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §9.4.2 explains Hashed Page Tables hash the virtual page number into a bucket containing a linked list of elements (virtual page, mapped frame, next pointer) to avoid deep 4–7 level page-table walks.',
  },
  {
    id: 'ch9-q15',
    topic: 'ch9',
    subtopic: 'PTLR & Hardware Protection',
    question:
      'What role does the Page-Table Length Register (PTLR) serve alongside valid-invalid bits in paged memory?',
    options: [
      'It locks shared re-entrant library frames against accidental writes.',
      'It tracks dirty pages modified since loading from backing storage.',
      'It stores page-table size so out-of-range virtual page numbers trap.',
      'It sets how many associative entries the TLB retains across switches.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §9.3.3 explains valid-invalid bits allow fine-grained invalidation, while PTLR stores the table size to reject logical page numbers beyond a small process’s allocated table without wasting invalid entries.',
  },
  {
    id: 'ch9-q16',
    topic: 'ch9',
    subtopic: '64-Bit Logical Bit Geometry',
    question:
      'Given a 32-bit logical address and a 4-KB (2^12) page size, how are the bits split into `(page p, offset d)`?',
    options: [
      'Top 12 bits for page number p; bottom 20 bits for page offset d.',
      'Top 20 bits for page number p; bottom 12 bits for page offset d.',
      'Top 22 bits for page number p; bottom 10 bits for page offset d.',
      'Top 16 bits for page number p; bottom 16 bits for page offset d.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §9.3.1: A 4-KB page size (2^12 bytes) needs n = 12 low-order bits for offset d, leaving m − n = 32 − 12 = 20 high-order bits for page number p.',
  },

  /* ================= Chapter 10 · Unit 5B (Virtual Memory) ================= */
  {
    id: 'ch10-q1',
    topic: 'ch10',
    subtopic: 'Demand Paging Fault Steps',
    question:
      'In the 6-step page-fault sequence (Figure 10.5), after the OS reads the missing page into a free frame, what occurs immediately BEFORE restarting the instruction?',
    options: [
      'Flush dirty modified pages from the free-frame pool to swap.',
      'Copy the parent page directory using Copy-on-Write page flags.',
      'Update the internal page-table entry and mark its valid bit set.',
      'Expand the process’s frame quota above its PFF upper threshold.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §10.2.1 Fig. 10.5 step 5 resets the internal and page tables so the page entry points to the loaded frame with bit v before step 6 restarts the trapped instruction.',
  },
  {
    id: 'ch10-q2',
    topic: 'ch10',
    subtopic: 'Demand Paging EAT Sensitivity',
    question:
      'With `ma = 200 ns` and `page-fault service = 8 ms`, what is the Effective Access Time if fault rate `p = 0.001` (1 fault per 1,000 accesses)?',
    options: [
      'EAT = 208 ns (4% slower)',
      'EAT ≈ 8.2 us (40x slower)',
      'EAT ≈ 800 ns (4x slower)',
      'EAT = 220 ns (10% slower)',
    ],
    correctIndex: 1,
    explanation:
      'EAT = (1 − 0.001)(200) + 0.001(8,000,000) ≈ 200 + 8,000 = 8,200 ns = 8.2 μs (40× slower). Keeping slowdown <10% requires p < 0.0000025.',
  },
  {
    id: 'ch10-q3',
    topic: 'ch10',
    subtopic: 'Copy-on-Write & vfork()',
    question:
      'How does Copy-on-Write (CoW) speed up `fork()` when the child often calls `exec()`, and how do zero-fill pages work?',
    options: [
      'CoW copies all parent frames eagerly at fork(), then resets dirty bits.',
      'vfork() keeps parent running concurrently with its child on one stack.',
      'Shared read-only CoW frames are duplicated into a zeroed page on write.',
      'Dirty pages on fork() are discarded cleanly without allocating new frames.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §10.3 shares parent/child pages initially marked read-only CoW; a fresh page (typically zero-fill-on-demand from the free pool) is copied only if either process attempts a write.',
  },
  {
    id: 'ch10-q4',
    topic: 'ch10',
    subtopic: 'Page Replacement Counts (Unit 5 Practice #4)',
    question:
      'Trace FIFO, OPT, and LRU with 3 frames on `1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6`. What are the fault counts?',
    options: [
      '15 / 9 / 12 faults',
      '16 / 12 / 14 faults',
      '14 / 10 / 13 faults',
      '16 / 11 / 15 faults',
    ],
    correctIndex: 3,
    explanation:
      'Step-by-step tracing of the 20-page Unit 5 Practice #4 string with 3 frames yields 16 faults (FIFO), 11 faults (OPT), and 15 faults (LRU).',
  },
  {
    id: 'ch10-q5',
    topic: 'ch10',
    subtopic: "Belady's Anomaly & Stack Algorithms",
    question:
      'Why are OPT and LRU immune to Belady’s anomaly, whereas FIFO can incur more faults with 4 frames than with 3 frames?',
    options: [
      'OPT and LRU clear reference bits periodically so hits always beat FIFO.',
      'FIFO always evicts modified pages ahead of clean resident pages.',
      'OPT and LRU allocate proportional frames dynamically after every fault.',
      'Both are stack algorithms whose n-frame residents stay in n+1 sets.',
    ],
    correctIndex: 3,
    explanation:
      'OSC §10.4.2–10.4.4 defines stack algorithms via the inclusion property (pages kept with n frames ⊆ pages kept with n+1 frames), proving fault counts never rise with extra frames.',
  },
  {
    id: 'ch10-q6',
    topic: 'ch10',
    subtopic: 'Enhanced Second-Chance Clock',
    question:
      'In the enhanced second-chance algorithm using `(reference, modify)` bits, which victim class is selected FIRST for eviction?',
    options: [
      '(1, 1) — recently used and dirty, to flush pending disk writes.',
      '(0, 1) — not recently used and dirty, to keep clean pages cached.',
      '(0, 0) — neither recently used nor modified, needing no writeback.',
      '(1, 0) — recently used and clean, skipping its reference bit directly.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §10.4.5 prioritizes (0,0) clean/unused pages first (no writeback needed), followed by (0,1), then (1,0), with (1,1) as the worst victim.',
  },
  {
    id: 'ch10-q7',
    topic: 'ch10',
    subtopic: 'Thrashing & Working-Set Model',
    question:
      'What triggers thrashing when CPU utilization drops and the OS scheduler reacts by raising the degree of multiprogramming?',
    options: [
      'Working-set demand D falls below m, leaving swap bandwidth completely idle.',
      'Processes hold too few frames for their localities, causing nonstop faults.',
      'Global replacement isolates faulty jobs inside fixed local frame quotas.',
      'Each job exceeds its page-fault frequency lower bound and yields frames.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §10.6 Fig. 10.20 shows fewer frames per process → incessant faults → long paging queues → low CPU utilization → OS adds more jobs → even fewer frames. Cure: suspend jobs when D > m.',
  },
  {
    id: 'ch10-q8',
    topic: 'ch10',
    subtopic: 'Kernel Memory & Array Locality',
    question:
      'Why does the Slab allocator eliminate Buddy-system internal fragmentation, and why does row-major C traversal outperform column-major?',
    options: [
      'Slab allocates exact kernel object sizes; row-major finishes each page.',
      'Slab rounds structs up to powers of 2; column-major hits 1 frame.',
      'Buddy merges unaligned user heaps while C stores matrices by column.',
      'Slab allocates user-mode stacks via vfork(), bypassing page tables.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §10.8 & §10.9.3: Slab caches exact kernel struct sizes (`kmem_cache`) with zero power-of-2 waste; C’s row-major `data[i][j]` finishes each 128-int page in turn (128 vs. 16,384 faults).',
  },
  {
    id: 'ch10-q9',
    topic: 'ch10',
    subtopic: 'Second-Chance Clock Degeneration',
    question:
      'When all resident pages have their reference bit set to `1`, what does the standard Second-Chance (Clock) replacement algorithm degenerate into?',
    options: [
      'Optimal (OPT) replacement across the entire working set.',
      'Least Frequently Used (LFU) eviction of low-count pages.',
      'First-In First-Out (FIFO) after one full clearing pass.',
      'Enhanced Second-Chance prioritizing dirty `(0,1)` pages.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §10.4.5 notes that if every reference bit equals 1, the clock hand sweeps through the whole circular list clearing every bit to 0 and returns to evict the oldest page—pure FIFO.',
  },
  {
    id: 'ch10-q10',
    topic: 'ch10',
    subtopic: 'Global vs. Local Frame Replacement',
    question:
      'What is the key tradeoff between Global page replacement and Local page replacement in a multiprogramming system?',
    options: [
      'Global prevents thrashing across processes; Local maximizes raw throughput.',
      'Global raises throughput; Local stops other jobs from hurting fault rates.',
      'Local lets processes dynamically borrow idle frames from sleeping peers.',
      'Global restricts every process to a static allocation decided at fork().',
    ],
    correctIndex: 1,
    explanation:
      'OSC §10.5.2 explains Global replacement lets processes tap less-used frames globally (higher overall throughput) but leaves a process’s fault rate at the mercy of other jobs, unlike Local.',
  },
  {
    id: 'ch10-q11',
    topic: 'ch10',
    subtopic: 'Minimum Frames Per Process',
    question:
      'What architectural factor determines the absolute MINIMUM number of physical frames a process must hold to execute without looping forever?',
    options: [
      'Twice the size of the process’s working-set delta window.',
      'One frame for text plus one frame for heap allocations only.',
      'Half the frames needed to fit the entire backing-store image.',
      'Enough frames for all pages a single instruction accesses.',
    ],
    correctIndex: 3,
    explanation:
      'OSC §10.5.1 stresses that restarting a faulting instruction requires enough frames to keep all pages touched by one instruction (instruction fetch + operands + indirection levels) in RAM simultaneously.',
  },
  {
    id: 'ch10-q12',
    topic: 'ch10',
    subtopic: 'Page-Fault Frequency (PFF)',
    question:
      'How does the Page-Fault Frequency (PFF) scheme regulate frame allocation directly to avoid thrashing?',
    options: [
      'Grant a frame above the upper bound and reclaim one below the lower limit.',
      'Reclaim a frame above the upper bound; grant a frame below the lower bound.',
      'Keep fault rate equal across all running threads via Equal Allocation.',
      'Swap out any process whose working-set size drops below two frames.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §10.6.3 Fig. 10.23 monitors fault rate: if faults exceed the upper bound, the job needs another frame (or gets swapped out if none are free); if below the lower bound, it holds excess frames.',
  },
  {
    id: 'ch10-q13',
    topic: 'ch10',
    subtopic: 'Page-Buffering Pools',
    question:
      'How does maintaining a pool of free frames (page buffering) hide victim write-out latency during a page fault?',
    options: [
      'It merges adjacent page faults into a single sequential DMA scatter transfer.',
      'It freezes modified pages in a CoW cache so dirty victims never reach disk.',
      'It reads the desired page into a pre-freed frame before writing the victim.',
      'It doubles TLB reach so faulting pages stay cached without main memory reads.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §10.4.7 keeps a pool of free frames (and optionally remembers what page was in each frame) so a faulting process loads immediately and resumes without waiting for dirty-victim writeout.',
  },
  {
    id: 'ch10-q14',
    topic: 'ch10',
    subtopic: 'Unit 5 Practice #4 with 4 Frames',
    question:
      'Re-run FIFO, OPT, and LRU with 4 frames (instead of 3) on `1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6`. What are the fault counts?',
    options: [
      '14 / 8 / 10 faults',
      '16 / 9 / 12 faults',
      '12 / 8 / 11 faults',
      '15 / 10 / 12 faults',
    ],
    correctIndex: 0,
    explanation:
      'Increasing frames from 3 to 4 on Practice #4 drops faults across all three policies: FIFO 16→14, OPT 11→8, and LRU 15→10.',
  },
  {
    id: 'ch10-q15',
    topic: 'ch10',
    subtopic: 'Page Size Tradeoffs',
    question:
      'What happens to page-table overhead, internal fragmentation, and disk I/O efficiency when an OS adopts larger page sizes?',
    options: [
      'Table size grows, internal fragmentation shrinks, and I/O transfers shrink.',
      'Internal fragmentation hits zero while page tables double in frame usage.',
      'Both table size and internal fragmentation shrink while TLB misses double.',
      'Page tables shrink, internal fragmentation grows, and large I/O speeds up.',
    ],
    correctIndex: 3,
    explanation:
      'OSC §10.9.2: Larger pages cut the total page count (smaller page tables, greater TLB reach) and improve bulk I/O transfer efficiency, at the cost of higher average internal fragmentation (`page_size / 2`).',
  },
  {
    id: 'ch10-q16',
    topic: 'ch10',
    subtopic: 'Pure Demand Paging & Locality',
    question:
      'What is Pure Demand Paging, and what program property keeps its steady-state fault rate low?',
    options: [
      'Preloading every library upfront, relying on CoW stack allocation.',
      'Starting with zero frames loaded, relying on strong locality of reference.',
      'Locking kernel slabs in physical memory, relying on proportional quotas.',
      'Evicting untouched heap pages before exec(), relying on global FIFO queues.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §10.2.1 & §10.6: Pure demand paging loads no pages until first faulted; locality of reference ensures execution clusters in small temporal/spatial neighborhoods rather than faulting every instruction.',
  },

  /* ================= Chapter 11 · Unit 5C (Mass-Storage & RAID) ================= */
  {
    id: 'ch11-q1',
    topic: 'ch11',
    subtopic: 'NVM Flash Rules & Write Amplification',
    question:
      'Why do NVMe SSDs exhibit "write amplification" and reserve roughly 20% capacity for over-provisioning?',
    options: [
      'NAND platters spin rapidly and reserve sectors for rotational drift.',
      'Block-level erases force GC to copy live pages into spare blocks.',
      'NVMe uses outer CLV track zones that carry 20% more sectors per pass.',
      'The OS triggers FTL wear-leveling traps on every 4-KB block read.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §11.1.2 & §11.3: Flash reads/writes pages (~fastest/medium) but erases multi-page blocks (slowest); GC copies live pages into over-provisioned space, amplifying actual device writes.',
  },
  {
    id: 'ch11-q2',
    topic: 'ch11',
    subtopic: 'HDD Geometry & Positioning Time',
    question:
      'Which two physical latency components combine to determine an HDD’s random-access positioning time?',
    options: [
      'Arm seek time to desired cylinder plus platter rotational delay',
      'Page-erase delay + Flash Translation Layer lookup latency',
      'Bus transfer rate + controller DRAM cache allocation delay',
      'Spindle spin-up time + Master Boot Record partition scan delay',
    ],
    correctIndex: 0,
    explanation:
      'OSC §11.1.1 defines positioning (random-access) time as seek time plus rotational latency—both typically several milliseconds on 5,400–15,000 RPM disks.',
  },
  {
    id: 'ch11-q3',
    topic: 'ch11',
    subtopic: 'SCAN Direction (Unit 5 Practice #5)',
    question:
      'For cylinders 0–199, head at 53, and queue `98, 183, 37, 122, 14, 124, 65, 67`, what total distance does SCAN move starting toward 199 vs. toward 0?',
    options: [
      '236 toward 199 vs. 331 toward 0',
      '183 toward 199 vs. 236 toward 0',
      '382 toward 199 vs. 640 toward 0',
      '331 toward 199 vs. 236 toward 0',
    ],
    correctIndex: 3,
    explanation:
      'Toward 199 first: 53→199 (146) + 199→14 (185) = 331 cylinders! Toward 0 first: 53→0 (53) + 0→183 (183) = 236 cylinders.',
  },
  {
    id: 'ch11-q4',
    topic: 'ch11',
    subtopic: 'C-SCAN vs. Linux Schedulers',
    question:
      'Why does Linux Deadline I/O combine LBA C-SCAN batches with 500-ms FCFS expiry queues, while NOOP uses merged FCFS for NVMe SSDs?',
    options: [
      'Deadline stops starvation and favors reads; NOOP suits head-less flash.',
      'NOOP sorts requests by outer track radius; Deadline targets linear tapes.',
      'Deadline caps travel at 183 cylinders; CFQ disables all SATA queues.',
      'NOOP enforces 4-disk read-modify-write cycles on every SSD page read.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §11.2.4 & §11.3: Deadline uses separate LBA (C-SCAN) and 500-ms FCFS read/write queues to avoid starvation and block-on-read stalls; NOOP simply merges adjacent LBAs on head-less NVM.',
  },
  {
    id: 'ch11-q5',
    topic: 'ch11',
    subtopic: 'Booting, Bad Blocks & Swap Space',
    question:
      'How do sector sparing and sector slipping differ when handling a defective HDD sector?',
    options: [
      'Sparing shifts blocks 17..202 down one slot; slipping links directly to a spare.',
      'Sparing remaps one bad sector to a spare; slipping shifts neighbors down.',
      'Both overwrite the MBR partition table and build a fresh initrd volume.',
      'Sparing repairs uncorrectable hard errors; slipping fixes software torn writes.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §11.5.3: Sector sparing forwards only the bad sector to a spare (ideally in the same cylinder); sector slipping shifts contiguous sectors down by one into the trailing spare.',
  },
  {
    id: 'ch11-q6',
    topic: 'ch11',
    subtopic: 'NAS vs. SAN vs. Cloud Storage',
    question:
      'How does a Storage-Area Network (SAN) overcome a major bandwidth limitation of Network-Attached Storage (NAS)?',
    options: [
      'SAN sends NFS/CIFS traffic across public WANs via REST object IDs.',
      'SAN mounts immutable content-addressable blocks exclusively over SMB.',
      'SAN replaces host-attached SATA buses with LTO-6 magnetic tape arrays.',
      'SAN connects servers and storage over a private fabric off client LANs.',
    ],
    correctIndex: 3,
    explanation:
      'OSC §11.7.2–11.7.4 contrasts NAS (RPC file shares or iSCSI riding on the client data LAN) against SAN (a private FC/iSCSI fabric linking servers and RAID storage arrays without LAN contention).',
  },
  {
    id: 'ch11-q7',
    topic: 'ch11',
    subtopic: 'RAID Parity & 1+0 vs. 0+1 (Practice #6)',
    question:
      'Why does RAID 1+0 withstand a single disk failure better than RAID 0+1, and why do small RAID 5 writes cost 4 I/Os?',
    options: [
      '1+0 keeps other pairs redundant; RAID 5 small writes run read-modify-write.',
      '0+1 loses only one disk; RAID 5 small writes compute Galois Q across 6 disks.',
      '1+0 writes parity on one dedicated disk; RAID 5 skips reading old blocks.',
      'Both 0+1 and 1+0 lose the full array on one failure, matching RAID 0.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §11.8.3 Fig. 11.16: In RAID 1+0 a failure affects only one mirrored pair, whereas in 0+1 it knocks out a whole stripe; small RAID 4/5 writes read old data+parity and write new data+parity (4 accesses).',
  },
  {
    id: 'ch11-q8',
    topic: 'ch11',
    subtopic: 'ZFS Checksums & Object Storage',
    question:
      'Why does ZFS store each block’s checksum in its PARENT pointer, and how does Object Storage differ from filesystems?',
    options: [
      'Checksummed parent pointers catch broken links; Object stores retrieve by ID.',
      'Trailing checksums inside data blocks fix software RAID controller bugs alone.',
      'Object stores mount POSIX tree directories directly atop raw swap partitions.',
      'ZFS freezes volume partitions independently of filesystem quotas or pools.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §11.8.6–11.8.7 Fig. 11.17: Keeping checksums in parent pointers catches hardware and pointer corruption (auto-healing mirrors); Object stores (HDFS, Ceph, S3) index self-describing blobs by ID.',
  },
  {
    id: 'ch11-q9',
    topic: 'ch11',
    subtopic: 'CLV vs. CAV Geometry',
    question:
      'How do Constant Linear Velocity (optical discs) and Constant Angular Velocity (HDDs) maintain steady data transfer rates across tracks?',
    options: [
      'CLV keeps spin RPM constant; CAV boosts bit density on outermost tracks.',
      'CLV varies spin RPM with ~40% more outer sectors; CAV keeps constant RPM.',
      'CLV stores equal sectors per track; CAV places spare sectors in cylinder 0.',
      'Both methods keep angular velocity and bit density uniform on every zone.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §11.1.5: CLV (CD/DVD) keeps uniform bit density (~40% more sectors outer vs. inner) and adjusts RPM dynamically; CAV (HDD) spins at fixed RPM with lower bit density on outer tracks.',
  },
  {
    id: 'ch11-q10',
    topic: 'ch11',
    subtopic: 'Effective vs. Streaming Transfer Rate',
    question:
      'Using OSC Exercise 11.7 (disk seek/access = 15 ms, streaming = 5 MB/s), what is the approximate effective transfer rate for an 8-KB transfer?',
    options: [
      '~5.0 MB/s (99% of streaming rate)',
      '~2.5 MB/s (50% of streaming rate)',
      '~480 KB/s (~10% utilization)',
      '~34 KB/s (under 1% utilization)',
    ],
    correctIndex: 2,
    explanation:
      '8 KB = 8,192 B (or 8,000 B). Transfer time = 8 KB / (5,000 KB/s) ≈ 1.6 ms. Total time = 15 ms + 1.6 ms = 16.6 ms ⇒ 8,192 B / 0.0166 s ≈ 493 KB/s (or ~482 KB/s using 5 MiB/s)—under 10% utilization.',
  },
  {
    id: 'ch11-q11',
    topic: 'ch11',
    subtopic: 'Disk Scheduling Exercise 11.13',
    question:
      'For 5,000 cylinders (0–4,999), head at 2,150 (previous 1,805), queue `2069, 1212, 2296, 2800, 544, 1618, 356, 1523, 4965, 3681`, what do FCFS, SCAN, and C-SCAN (with return) move?',
    options: [
      'FCFS 13,011 · SCAN 7,492 · C-SCAN 9,917',
      'FCFS 7,492 · SCAN 9,917 · C-SCAN 13,011',
      'FCFS 13,011 · SCAN 5,834 · C-SCAN 7,492',
      'FCFS 9,917 · SCAN 7,492 · C-SCAN 13,011',
    ],
    correctIndex: 0,
    explanation:
      'OSC Ex. 11.13: 1805→2150 means head moves toward 4,999. FCFS sums pairwise hops = 13,011; SCAN goes 2150→4999→356 = 2849 + 4643 = 7,492; C-SCAN goes 2150→4999→0→2069 = 2849 + 4999 + 2069 = 9,917.',
  },
  {
    id: 'ch11-q12',
    topic: 'ch11',
    subtopic: 'Linux Swap Map & Anonymous Memory',
    question:
      'In modern Linux and Solaris virtual memory, which pages use swap space and what does a Linux `swap map` counter of `3` indicate?',
    options: [
      'Code text pages are swapped; `3` means 3 consecutive disk sectors.',
      'Anonymous memory only; `3` means three processes map that swapped page.',
      'All file-backed caches; `3` means three ECC soft errors before sparing.',
      'Unmodified clean pages; `3` means three swap partitions share the RAID.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §11.6.3 Fig. 11.11: Clean code pages are simply discarded and reread from the filesystem; swap backs only anonymous memory (stack, heap, BSS), and swap-map counter `3` tracks 3 shared process mappings.',
  },
  {
    id: 'ch11-q13',
    topic: 'ch11',
    subtopic: 'RAID 4 vs. 5 vs. 6 vs. Multidimensional 6',
    question:
      'How does RAID 6 compute its second redundancy block Q to survive two simultaneous drive failures, and why does WAFL favor RAID 4?',
    options: [
      'RAID 6 mirrors XOR parity P identically; WAFL adds encrypted drives live.',
      'RAID 6 uses Galois field math for Q; WAFL adds zero-filled disks safely.',
      'RAID 6 stores Q in parent inodes; WAFL rotates parity using (n mod 5)+1.',
      'RAID 6 requires 8 mirrored pairs; WAFL runs purely inside raw memory.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §11.8.3: Repeating XOR yields identical bits (useless for 2 failures), so RAID 6 calculates Q with Galois field codes. WAFL uses RAID 4 because zero-initialized disks leave parity valid when added.',
  },
  {
    id: 'ch11-q14',
    topic: 'ch11',
    subtopic: 'SSD DWPD Endurance & Sector Sizing',
    question:
      'What does a `5 DWPD` endurance rating mean for a `1 TB` NAND SSD, and what tradeoff favors `4 KB` over `512 B` disk sectors?',
    options: [
      '5,000 program-erase cycles per block; 4 KB doubles track header overhead.',
      '5 TB/day sustained writes over warranty; 4 KB cuts header/trailer waste.',
      '5 MB/day maximum swap writes; 4 KB forces every OS into raw disk I/O.',
      '5 drives mirrored per array; 4 KB eliminates internal fragmentation on HDDs.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §11.1.2 & §11.5.1: 5 DWPD on 1 TB supports 5 TB written daily across the warranty period; migrating 512 B → 4 KB sectors reduces per-sector header/trailer/ECC overhead, freeing space for user data.',
  },
  {
    id: 'ch11-q15',
    topic: 'ch11',
    subtopic: 'Array Failure Rate (Exercise 11.24)',
    question:
      'If a data center houses 1,000 identical disk drives each rated at 750,000-hour MTBF, roughly how often does a drive failure occur?',
    options: [
      'About once every hour',
      'About once every week',
      'About once every month',
      'About once every year',
    ],
    correctIndex: 2,
    explanation:
      'OSC §11.8.1 & Ex. 11.24: Aggregate MTBF = 750,000 / 1,000 = 750 hours ≈ 31.25 days, meaning one drive fails roughly once per month.',
  },
  {
    id: 'ch11-q16',
    topic: 'ch11',
    subtopic: 'Single Request Queue Degeneration',
    question:
      'If a storage drive typically has at most one outstanding I/O request waiting in its queue, how do FCFS, SCAN, and C-SCAN compare?',
    options: [
      'SCAN still beats FCFS by holding the arm parked at cylinder 0.',
      'C-SCAN outperforms SCAN by wrapping silently across inner cylinders.',
      'All disk-scheduling algorithms behave identically to plain FCFS.',
      'Deadline switches automatically into CFQ idle anticipation mode.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §11.2.4 emphasizes that when at most one request sits in the queue, every scheduler has only one possible target cylinder, reducing all algorithms to FCFS.',
  },

  /* ================= Chapter 12 · Unit 5C (I/O Systems) ================= */
  {
    id: 'ch12-q1',
    topic: 'ch12',
    subtopic: 'Buses & Memory-Mapped I/O',
    question:
      'Why has modern PC hardware shifted toward memory-mapped I/O instead of special CPU I/O instructions for framebuffers and bulk transfers?',
    options: [
      'Memory-mapped I/O requires user processes to poll busy bits per pixel.',
      'Special I/O port instructions demand direct virtual memory (DVMA) hardware.',
      'PCIe Gen3 x8 links cannot address more than four 1-byte I/O ports.',
      'Standard memory writes fill large controller framebuffers much more quickly.',
    ],
    correctIndex: 3,
    explanation:
      'OSC §12.2.1 explains writing millions of bytes via regular store instructions into memory-mapped device regions is far faster and simpler than issuing millions of special I/O instructions.',
  },
  {
    id: 'ch12-q2',
    topic: 'ch12',
    subtopic: 'Polling Handshake Protocol',
    question:
      'In the 6-step polling handshake (§12.2.2), what action by the host causes the controller to set `busy = 1` and begin reading `data-out`?',
    options: [
      'Host clears `error = 0` inside status while waiting for `busy = 1`.',
      'Host sets `write`, writes byte to `data-out`, sets `command-ready`.',
      'DMA controller asserts `DMA-acknowledge` along interrupt vector 14.',
      'Interrupt controller upgrades vectors 32–255 to nonmaskable lines.',
    ],
    correctIndex: 1,
    explanation:
      'Host spins until `busy == 0`, sets the `write` bit and byte in `data-out`, and sets `command-ready = 1`; the controller notices `command-ready`, sets `busy = 1`, executes, then clears both.',
  },
  {
    id: 'ch12-q3',
    topic: 'ch12',
    subtopic: 'Interrupts, Vectors & FLIH/SLIH',
    question:
      'How are x86/Pentium interrupt vectors partitioned, and why do kernels split interrupt work across FLIH and SLIH?',
    options: [
      '0–31 handle maskable IRQs; 32–255 handle traps; FLIH handles user copies.',
      'Interrupt chaining handles vector 14 exclusively inside the page walker.',
      '0–31 handle traps/faults, 32–255 handle device IRQs; FLIH queues slow SLIH.',
      'SLIH always executes immediately while masking all nonmaskable faults.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §12.2.3 & Fig. 12.5 reserve vectors 0–31 for nonmaskable errors/page faults (vector 14) and 32–255 for maskable chained device IRQs; fast FLIH saves state and schedules deferred SLIH work.',
  },
  {
    id: 'ch12-q4',
    topic: 'ch12',
    subtopic: 'DMA & Scatter-Gather / DVMA',
    question:
      'What is "cycle stealing" during DMA transfers, and how does DVMA differ from standard DMA?',
    options: [
      'Cycle stealing stalls CPU caches; DVMA copies one byte per IRQ.',
      'DMA pauses CPU RAM access while caches run; DVMA uses virtual ones.',
      'Cycle stealing borrows timer ticks for polling; DVMA bypasses PCIe.',
      'DMA writes scatter-gather command descriptors safely inside user stacks.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §12.2.4 notes DMA steals memory-bus cycles momentarily while the CPU still runs out of cache; DVMA translates virtual addresses so two memory-mapped devices transfer without main RAM.',
  },
  {
    id: 'ch12-q5',
    topic: 'ch12',
    subtopic: 'Device Interface, ioctl() & Naming',
    question:
      'How does UNIX use `<major, minor>` tuples and `ioctl()` to manage heterogeneous devices?',
    options: [
      '`major` selects the driver, `minor` the unit; `ioctl()` passes commands.',
      '`major` stores the MS-DOS drive letter while `minor` enforces POSIX ACLs.',
      '`major` picks synchronous vs. async mode; `minor` toggles raw vs. cached.',
      '`ioctl()` converts every block disk automatically into a STREAMS socket.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §12.3 & §12.5: `/dev/sda2 (8, 2)` routes driver `8` to partition `2`; `ioctl(dev, cmd, argPtr)` provides a three-argument escape hatch for driver-specific controls.',
  },
  {
    id: 'ch12-q6',
    topic: 'ch12',
    subtopic: 'Nonblocking vs. Asynchronous vs. Vectored I/O',
    question:
      'What separates a nonblocking `read()` from an asynchronous `read()`, and what does vectored `readv()` avoid?',
    options: [
      'Nonblocking waits for full data; async returns 0 bytes synchronously.',
      'Nonblocking returns data now; async signals later; `readv()` avoids copies.',
      'Nonblocking enforces double buffering while async polls with `select(0)`.',
      '`readv()` dispatches each noncontiguous buffer via separate context switches.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §12.3.4–12.3.5 Fig. 12.9: Nonblocking returns available bytes immediately; Asynchronous initiates a complete background transfer signaled later; `readv()` scatters/gathers atomically in one syscall.',
  },
  {
    id: 'ch12-q7',
    topic: 'ch12',
    subtopic: 'Kernel Buffers, Caching, Copy Semantics & Spooling',
    question:
      'Which comparison accurately separates buffering, caching, copy semantics, and spooling in the kernel?',
    options: [
      'Caches hold the sole original data copy; buffers duplicate backing files.',
      'Double buffering forces producer and consumer into strict lockstep runs.',
      'Copy semantics ensures post-write user edits alter the queued disk block.',
      'Buffers can hold the sole data copy; spools serialize exclusive outputs.',
    ],
    correctIndex: 3,
    explanation:
      'OSC §12.4.2–12.4.4 distinguishes buffers (may be the only copy; copy semantics captures user data as of syscall entry) from caches (fast duplicate) and spools (serialize non-multiplexable devices like printers).',
  },
  {
    id: 'ch12-q8',
    topic: 'ch12',
    subtopic: 'STREAMS & Functionality Progression',
    question:
      'Why prototype I/O features (like FUSE) in user space before kernel/hardware (Figure 12.17), and when does a STREAMS driver end drop data?',
    options: [
      'Hardware controllers give peak flexibility and shortest build cycles.',
      'STREAMS modules halt incoming NIC interrupts whenever the stream head blocks.',
      'User mode eases safe prototyping; IRQ driver ends drop full-buffer data.',
      'A blocking read() finishes in two steps whenever cache hits trigger DMA.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §12.6–12.7 Figs. 12.15 & 12.17: User-mode FUSE avoids kernel crashes while prototyping; in STREAMS, user processes may block at the stream head while interrupt-driven driver ends must drop overflow.',
  },
  {
    id: 'ch12-q9',
    topic: 'ch12',
    subtopic: 'PCIe Lanes & Hybrid Polling',
    question:
      'What does a `PCIe gen3 x8` specification indicate physically, and when do drivers switch between interrupts and polling?',
    options: [
      '8 half-duplex wires at 4 GB/s; switch to interrupts under heavy I/O.',
      '8 full-duplex 4-wire lanes at 8 GB/s max; poll when IRQ rates overwhelm.',
      '3 shared parallel buses at 8 GB/s; keep polling active on idle keyboards.',
      '8 daisy-chained SATA lanes at 16 GB/s; disable DMA during burst rates.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §12.2 & §12.2.3: Each PCIe lane uses 4 wires (2 tx, 2 rx full-duplex); Gen3 x8 hits 8 GB/s. Drivers use interrupts at low rates (saving busy-wait) and switch to polling when high rates make IRQ overhead worse.',
  },
  {
    id: 'ch12-q10',
    topic: 'ch12',
    subtopic: 'Timers, Virtual Clocks & NTP',
    question:
      'How does an OS support more concurrent timer requests than hardware timer channels, and what fixes clock drift?',
    options: [
      'Sort virtual timers earliest-first in a kernel queue; NTP stops clock drift.',
      'Spawn one HPET comparator per process; `errno` resets drift on interrupts.',
      'Poll the high-resolution counter every millisecond; `select(0)` syncs drift.',
      'Share one interval timer round-robin without sorting; ACPI fixes drift.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §12.3.3 explains kernels simulate virtual clocks by sorting pending timer deadlines earliest-first (programming hardware for the next earliest) and correct long-term tick drift with NTP.',
  },
  {
    id: 'ch12-q11',
    topic: 'ch12',
    subtopic: 'Mobile & Data-Center Power Management',
    question:
      'How do Android component-level power management, device trees, wakelocks, and power collapse coordinate battery life?',
    options: [
      'Wakelocks shut down unused system buses; power collapse powers off memory.',
      'Device trees track component usage; wakelocks temporarily prevent sleep.',
      'ACPI polls the battery tree every 30s; power collapse wipes user RAM.',
      'Wakelocks disable interrupt vectors 0–31 whenever the screen wakes up.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §12.4.8 details Android’s physical device tree (drivers track active children so idle buses and CPUs enter power collapse) alongside application wakelocks that prevent premature sleep during tasks.',
  },
  {
    id: 'ch12-q12',
    topic: 'ch12',
    subtopic: 'Protection, Raw I/O & Open-File Tables',
    question:
      'How does UNIX handle uniform `read()` semantics across user files, raw disks, and process images, and how are games allowed fast graphics writes?',
    options: [
      'UNIX uses Windows IRP messages; graphics drivers disable all protection bits.',
      'Open-file records hold dispatch pointers; kernel locks mapped window buffers.',
      'Raw disks probe the buffer cache first; games run in kernel monitor mode.',
      'UNIX maps all devices into `C:` ports; games bypass memory protection globally.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §12.4.6–12.4.7 Fig. 12.13: UNIX’s system-wide open-file table uses object-oriented function pointer dispatch tables; to speed graphics without sacrificing safety, kernels lock a mapped window buffer to one process.',
  },
  {
    id: 'ch12-q13',
    topic: 'ch12',
    subtopic: 'Error Reporting & O_DIRECT',
    question:
      'Why do database engines prefer raw partitions or `O_DIRECT`, and what three SCSI error tiers exceed UNIX `errno`?',
    options: [
      'Databases want buffer-cache double copies; SCSI sends base, limit, and offset.',
      'Databases need byte-stream `get()`; SCSI reports IRQ, major, and minor IDs.',
      'Databases avoid redundant OS caching/locks; SCSI adds key, code, qualifier.',
      'Databases run inside STREAMS modules; SCSI logs `select()`, `ioctl()`, `mmap()`.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §12.3.1 & §12.4.5: Databases manage their own buffers and locking, using raw I/O or Linux `O_DIRECT` to bypass redundant OS caching; SCSI failures detail sense key, additional sense code, and qualifier.',
  },
  {
    id: 'ch12-q14',
    topic: 'ch12',
    subtopic: 'Blocking Read I/O Lifecycle (Fig. 12.14)',
    question:
      'In the 10-step blocking `read()` lifecycle (Figure 12.14), what happens immediately after the DMA interrupt handler wakes the device driver?',
    options: [
      'Kernel transfers data to the caller buffer and moves it to ready queue.',
      'Process traps straight to the PCIe controller and clears the command-ready bit.',
      'Driver polls the status register byte-by-byte until `data-in` empties.',
      'Kernel flushes all dirty buffer-cache pages across every mounted filesystem.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §12.5 steps 7–10: Interrupt handler notifies the driver, which signals the I/O subsystem; the kernel copies data into the caller’s buffer and moves the process from wait queue to ready queue.',
  },
  {
    id: 'ch12-q15',
    topic: 'ch12',
    subtopic: 'Device Namespace Mapping',
    question:
      'How does resolving a device path in UNIX differ from resolving a hardware volume in MS-DOS / Windows?',
    options: [
      'UNIX uses colon prefixes (`C:`); MS-DOS searches a unified mount table.',
      'UNIX resolves paths via a unified mount table; MS-DOS splits drives at `C:`.',
      'Both systems separate file permissions from device permissions via inodes.',
      'MS-DOS assigns `<major, minor>` tuples while UNIX maps drive letters.',
    ],
    correctIndex: 1,
    explanation:
      'OSC §12.5 contrasts MS-DOS (separate device namespace via `X:` colon prefix) with UNIX (unified namespace resolved through longest-prefix match in the mount table down to `<major, minor>` special files).',
  },
  {
    id: 'ch12-q16',
    topic: 'ch12',
    subtopic: 'Disk Completion Split Priorities',
    question:
      'Why does finishing a disk read split into two interrupt priorities—starting the next pending I/O before copying data to user memory?',
    options: [
      'User copies must finish inside nonmaskable vector 14 traps.',
      'Copying to user memory clears the DMA controller’s scatter-gather list.',
      'Next I/O starts quickly; slow user copies wait on a low IRQ.',
      'Solaris threaded interrupts prohibit user-space copies from running cleanly.',
    ],
    correctIndex: 2,
    explanation:
      'OSC §12.2.3 keeps disk utilization high by recording status, clearing the IRQ, and launching the next queued disk transfer at high priority before posting a low-priority interrupt for the slower kernel→user copy.',
  },
];
