import { GlossaryTerm } from '../types/exam';

export const GLOSSARY_BANK: GlossaryTerm[] = [
  /* ================= Chapter 1 · Topic 1 / Unit 1 (OS Introduction) ================= */
  {
    id: 'gl-bootstrap-program',
    term: 'Bootstrap Program (Bootloader)',
    topic: 'ch1',
    category: 'Boot & Startup',
    shortMeaning: 'Nonvolatile firmware run at power-on that initializes hardware and loads the OS kernel.',
    definition:
      'The initial firmware program stored in ROM or EEPROM (such as BIOS/UEFI plus bootloader) that runs when a computer powers on or reboots, initializes CPU registers and device controllers, and loads the OS kernel into RAM.',
    examTip: 'Firmware must be nonvolatile so it survives power loss before RAM or disk drivers exist.',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-cache-coherency',
    term: 'Cache Coherency',
    topic: 'ch1',
    category: 'Memory & Storage',
    shortMeaning: 'Hardware guarantee that all CPU cores see the latest updated value in shared memory.',
    definition:
      'The hardware guarantee in multiprocessor and multicore systems that if one core updates a shared variable in its private cache, all other cores reading that address see the most recent value rather than stale cached data.',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-clustered-system',
    term: 'Clustered System',
    topic: 'ch1',
    category: 'System Architecture',
    shortMeaning: 'Multiple independent computers linked over a LAN sharing storage for high availability.',
    definition:
      'Two or more independent computer systems (nodes) joined together, usually sharing common storage over a local network, to provide high availability (graceful degradation) or high-performance parallel computing.',
    examTip: 'Asymmetric clustering keeps a hot-standby node idle; symmetric clustering runs applications on all nodes while monitoring peers.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-dma',
    term: 'Direct Memory Access (DMA)',
    topic: 'ch1',
    category: 'Hardware & I/O',
    shortMeaning: 'Device controller transfers data blocks directly to RAM, interrupting CPU only once at completion.',
    definition:
      'A high-speed I/O transfer mechanism where a device controller moves an entire block of data directly between buffer storage and main memory without CPU intervention per byte, raising only one interrupt when the whole block finishes.',
    examTip: 'Interrupt-driven I/O per byte works for slow keyboards; DMA is essential for disks and NICs.',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-dual-mode',
    term: 'Dual-Mode Operation (Mode Bit)',
    topic: 'ch1',
    category: 'Protection',
    shortMeaning: 'Hardware mode bit separating restricted user mode (1) from privileged kernel mode (0).',
    definition:
      'Hardware execution protection using a mode bit to separate user mode (bit = 1, restricted instructions) from kernel mode (bit = 0, unrestricted privileged instructions) so buggy or malicious apps cannot corrupt the OS.',
    examTip: 'If user mode tries to execute a privileged instruction (halt, timer load, I/O), hardware traps it as illegal.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-emulation',
    term: 'Emulation',
    topic: 'ch1',
    category: 'Virtualization',
    shortMeaning: 'Software translation of machine code compiled for one CPU architecture to run on a different ISA.',
    definition:
      'Translating machine instructions written for one CPU instruction-set architecture (such as ARM or PowerPC) in software so they can execute on a completely different host CPU (such as x86-64).',
    examTip: 'Virtualization runs same-ISA binaries natively; emulation translates across different ISAs (much slower).',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-hardware-interrupt',
    term: 'Hardware Interrupt',
    topic: 'ch1',
    category: 'Interrupts',
    shortMeaning: 'Asynchronous bus signal from a hardware device telling the CPU to run an interrupt handler.',
    definition:
      'An asynchronous signal sent to the CPU over the system bus by a hardware device (keyboard, disk controller, network card, timer) indicating that an event needs kernel attention.',
    examTip: 'CPU saves the current PC, looks up the interrupt vector table, runs the ISR, and restores state.',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-interrupt-vector',
    term: 'Interrupt Vector',
    topic: 'ch1',
    category: 'Interrupts',
    shortMeaning: 'Low-memory table of pointers mapping each interrupt number to its service routine.',
    definition:
      'A table of memory addresses stored in low memory (indexed by interrupt number) pointing directly to each specific Interrupt Service Routine (ISR).',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-kernel',
    term: 'Kernel',
    topic: 'ch1',
    category: 'Core OS',
    shortMeaning: 'The single core privileged program running continuously to manage hardware and processes.',
    definition:
      'The single core program running at all times on the computer in privileged mode, managing hardware, memory, processes, and I/O; everything else is a system program, middleware, or application.',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-multicore',
    term: 'Multicore Processor',
    topic: 'ch1',
    category: 'System Architecture',
    shortMeaning: 'Single physical chip housing multiple independent cores with shared memory and L3 cache.',
    definition:
      'A single integrated physical chip containing multiple independent computing cores, each with its own architectural state (registers) and private L1/L2 caches while typically sharing an L3 cache and main memory.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-multiprogramming',
    term: 'Multiprogramming',
    topic: 'ch1',
    category: 'CPU Utilization',
    shortMeaning: 'Keeping multiple jobs in RAM so the CPU switches to another job whenever one waits for I/O.',
    definition:
      'Keeping multiple ready jobs in main memory simultaneously so whenever the running job pauses for I/O, the OS immediately switches the CPU to another job, preventing CPU idleness.',
    examTip: 'Goal is CPU utilization; it does not guarantee quick interactive response times by itself.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-multitasking',
    term: 'Multitasking (Time Sharing)',
    topic: 'ch1',
    category: 'CPU Utilization',
    shortMeaning: 'Rapidly time-slicing CPU execution across jobs so every user gets interactive response times.',
    definition:
      'A logical extension of multiprogramming where the CPU switches rapidly among processes on short timer intervals so every user can interact smoothly with running programs.',
    examTip: 'Requires fast context switching and short response times (typically < 1 second).',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-nmi',
    term: 'Nonmaskable Interrupt (NMI)',
    topic: 'ch1',
    category: 'Interrupts',
    shortMeaning: 'Unmaskable highest-priority interrupt reserved for critical unrecoverable hardware errors.',
    definition:
      'A highest-priority hardware interrupt reserved for critical unrecoverable errors (like memory parity errors) that cannot be turned off or ignored by software masking flags.',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-numa',
    term: 'NUMA (Non-Uniform Memory Access)',
    topic: 'ch1',
    category: 'System Architecture',
    shortMeaning: 'Multiprocessor memory layout where local RAM access is faster than remote socket RAM.',
    definition:
      'A shared-memory multiprocessor design where each CPU socket has fast local RAM and slower access to remote RAM attached to other CPU sockets across a system interconnect.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-protection-vs-security',
    term: 'Protection vs. Security',
    topic: 'ch1',
    category: 'Protection',
    shortMeaning: 'Protection enforces internal resource access rules; security defends against external/malicious attacks.',
    definition:
      'Protection controls internal access by processes or users to OS-defined resources (file permissions, memory bounds); security defends the system against external and internal attacks (authentication, malware, privilege escalation).',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-smp',
    term: 'Symmetric Multiprocessing (SMP)',
    topic: 'ch1',
    category: 'System Architecture',
    shortMeaning: 'Peer multiprocessor design where every CPU runs the same OS code and shares main memory.',
    definition:
      'A multiprocessing architecture in which all processors are peers running identical OS responsibilities and sharing main memory without a single master CPU.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-timer',
    term: 'Programmable Hardware Timer',
    topic: 'ch1',
    category: 'Protection',
    shortMeaning: 'Countdown hardware clock that interrupts to return CPU control to the OS and stop infinite loops.',
    definition:
      'A hardware counter decremented by clock ticks that generates an interrupt when reaching zero, ensuring the OS regains CPU control and prevents user infinite loops.',
    examTip: 'Setting or modifying the timer value is a privileged instruction allowed only in kernel mode.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-trap',
    term: 'Trap (Exception)',
    topic: 'ch1',
    category: 'Interrupts',
    shortMeaning: 'Synchronous software-triggered interrupt caused by an error or a system call.',
    definition:
      'A synchronous, software-generated interrupt triggered either by a runtime error (division by zero, illegal memory access) or by an explicit system-call instruction requesting OS service.',
    examTip: 'Hardware interrupts are asynchronous (external device); traps are synchronous (caused by the current instruction).',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-virtualization',
    term: 'Virtualization',
    topic: 'ch1',
    category: 'Virtualization',
    shortMeaning: 'Hypervisor runs multiple isolated guest OSes natively on the same CPU instruction set.',
    definition:
      'Technology that abstracts a computer’s physical hardware (via a Virtual Machine Manager / hypervisor) into multiple isolated execution environments, each running its own guest operating system natively on matching CPU architecture.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-volatile-storage',
    term: 'Volatile vs. Nonvolatile Storage',
    topic: 'ch1',
    category: 'Memory & Storage',
    shortMeaning: 'Volatile memory (RAM/cache) loses data without power; nonvolatile storage (SSD/HDD) retains it.',
    definition:
      'Volatile storage (registers, SRAM cache, DRAM main memory) loses its contents when power turns off; nonvolatile storage (NVMe/SSD, HDD, magnetic tape) retains data persistently without power.',
    lessonId: 'os-intro',
  },

  /* ================= Chapter 2 · Topic 1 / Unit 1 (OS Structures) ================= */
  {
    id: 'gl-abi',
    term: 'ABI (Application Binary Interface)',
    topic: 'ch2',
    category: 'Interfaces',
    shortMeaning: 'Binary-level contract for calling conventions, registers, and syscall layout on a CPU/OS.',
    definition:
      'The low-level binary contract defining how compiled machine code calls system libraries and the kernel on a specific CPU architecture and OS (register usage, data sizes, calling conventions, system-call numbers).',
    examTip: 'API gives source-code compatibility; ABI gives compiled binary compatibility.',
    lessonId: 'os-syscalls',
  },
  {
    id: 'gl-api',
    term: 'API (Application Programming Interface)',
    topic: 'ch2',
    category: 'Interfaces',
    shortMeaning: 'Source-level library functions (POSIX, Win32) wrapping OS system calls for portability.',
    definition:
      'A standardized set of source-level functions available to programmers (such as POSIX, Win32, or Java API) that wrap lower-level OS system calls for portability and convenience.',
    lessonId: 'os-syscalls',
  },
  {
    id: 'gl-core-vs-crash-dump',
    term: 'Core Dump vs. Crash Dump',
    topic: 'ch2',
    category: 'Debugging',
    shortMeaning: 'Core dump captures a crashed user process; crash dump captures failed kernel memory state.',
    definition:
      'A core dump captures the memory image of a failed user-space process for debugger inspection; a crash dump records kernel memory and state when the operating system kernel itself panics or fails.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-dynamic-linking',
    term: 'Dynamic Linking (.so / .dll)',
    topic: 'ch2',
    category: 'Build & Execution',
    shortMeaning: 'Linking shared libraries (.so/.dll) at load or runtime instead of copying them into every binary.',
    definition:
      'Deferring the linking of shared libraries until load time or runtime instead of copying library code into every executable binary, saving disk space and RAM across running programs.',
    lessonId: 'os-syscalls',
  },
  {
    id: 'gl-ebpf',
    term: 'eBPF (Extended Berkeley Packet Filter)',
    topic: 'ch2',
    category: 'Debugging',
    shortMeaning: 'Linux in-kernel sandboxed VM for live tracing, profiling, and packet filtering.',
    definition:
      'A modern Linux in-kernel virtual machine that verifies and safely executes sandboxed bytecode programs dynamically for live tracing, performance profiling, and network filtering without modifying kernel source.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-hybrid-kernel',
    term: 'Hybrid Kernel',
    topic: 'ch2',
    category: 'Kernel Design',
    shortMeaning: 'Combines microkernel and monolithic/modular designs (e.g., macOS Darwin, Windows NT).',
    definition:
      'An OS architecture combining multiple structural approaches—for example macOS Darwin (Mach microkernel messaging + BSD monolithic kernel + I/O Kit modules) or Windows NT.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-layered-os',
    term: 'Layered Approach',
    topic: 'ch2',
    category: 'Kernel Design',
    shortMeaning: 'Strict hierarchy of OS layers where each layer calls only the layer directly below it.',
    definition:
      'Structuring the OS into strict hierarchical layers (Layer 0 hardware up to Layer N user interface) where each layer only invokes operations provided by lower layers.',
    examTip: 'Clean modularity for debugging, but carefully ordering layers is hard and crossing many layers adds performance overhead.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-linker-loader',
    term: 'Linker vs. Loader',
    topic: 'ch2',
    category: 'Build & Execution',
    shortMeaning: 'Linker combines object files into an executable; loader places it into RAM and starts it.',
    definition:
      'A linker merges compiler-produced relocatable object files and libraries into one executable binary; a loader places that executable into main memory, performs final address relocation, and starts execution.',
    lessonId: 'os-syscalls',
  },
  {
    id: 'gl-lkm',
    term: 'Loadable Kernel Modules (LKM)',
    topic: 'ch2',
    category: 'Kernel Design',
    shortMeaning: 'Core kernel dynamically loads and unloads drivers/subsystems into kernel space at runtime.',
    definition:
      'An object-oriented kernel structure (used by Linux, Solaris, macOS) where a compact core kernel dynamically loads and unloads device drivers or file systems into kernel space at runtime.',
    examTip: 'Gives microkernel-like modularity without message-passing overhead since modules communicate via direct kernel calls.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-microkernel',
    term: 'Microkernel',
    topic: 'ch2',
    category: 'Kernel Design',
    shortMeaning: 'Minimal kernel with only IPC, basic memory, and scheduling; other OS services run in user space.',
    definition:
      'A minimal kernel architecture keeping only essential services (IPC, basic memory, CPU scheduling) in kernel mode while running device drivers, file systems, and network stacks as isolated user-space processes.',
    examTip: 'Strong fault isolation and security, but higher IPC message-passing overhead between user-space servers.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-monolithic-kernel',
    term: 'Monolithic Kernel',
    topic: 'ch2',
    category: 'Kernel Design',
    shortMeaning: 'All core OS services and drivers run inside one single privileged address space.',
    definition:
      'An OS design placing virtually all kernel subsystems (file system, memory manager, CPU scheduler, drivers) inside one single address space and binary running in kernel mode.',
    examTip: 'Fast direct function calls inside kernel space, but tighter coupling and harder maintenance.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-policy-vs-mechanism',
    term: 'Policy vs. Mechanism',
    topic: 'ch2',
    category: 'Design Principle',
    shortMeaning: 'Mechanism is HOW a task works; policy is WHAT rule/limit is chosen—kept separate for flexibility.',
    definition:
      'Mechanism defines HOW something is implemented (e.g., hardware countdown timer); policy defines WHAT decision is chosen (e.g., allowing 100s timeout vs. 10ms quantum). Separating them lets policies change without rewriting mechanisms.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-procfs',
    term: '/proc Filesystem (procfs)',
    topic: 'ch2',
    category: 'Debugging',
    shortMeaning: 'Virtual in-memory pseudo-filesystem exposing live kernel and per-process stats under /proc.',
    definition:
      'A virtual pseudo-filesystem in UNIX/Linux residing only in memory that presents live kernel statistics and per-process details (/proc/<pid>) as readable files.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-shell',
    term: 'Shell (Command Interpreter)',
    topic: 'ch2',
    category: 'User Interfaces',
    shortMeaning: 'User-space command interpreter (bash, zsh, PowerShell) that parses and launches user commands.',
    definition:
      'A user-space program (like bash, zsh, or PowerShell) that reads typed commands and executes them either via built-in shell logic or by loading and running external system utilities.',
    lessonId: 'os-syscalls',
  },
  {
    id: 'gl-system-call',
    term: 'System Call',
    topic: 'ch2',
    category: 'Interfaces',
    shortMeaning: 'Trap-based programmatic gateway for user programs to request privileged kernel services.',
    definition:
      'The programmatic entry point into the operating system kernel (typically invoked via a trap instruction using a system-call number in a dispatch table) so user programs can request privileged services.',
    examTip: 'Three parameter-passing methods: CPU registers, memory block/table address in a register, or pushed onto the stack.',
    lessonId: 'os-syscalls',
  },
  {
    id: 'gl-uefi',
    term: 'BIOS vs. UEFI',
    topic: 'ch2',
    category: 'Boot & Startup',
    shortMeaning: 'BIOS is legacy 16-bit MBR boot firmware; UEFI is modern 64-bit firmware supporting GPT >2 TB and Secure Boot.',
    definition:
      'BIOS is legacy 16-bit PC firmware reading a 512-byte Master Boot Record; UEFI is modern 32/64-bit firmware supporting larger >2 TB GPT partitions, faster multi-stage bootloading, and Secure Boot.',
    lessonId: 'os-arch-boot',
  },

  /* ================= Chapter 3 · Topic 2.1 / Unit 2 (Processes & IPC) ================= */
  {
    id: 'gl-bounded-buffer',
    term: 'Circular Bounded Buffer',
    topic: 'ch3',
    category: 'IPC',
    shortMeaning: 'Fixed-size ring buffer using in/out pointers; empty when in==out, full when (in+1)%N==out.',
    definition:
      'A fixed-size shared-memory ring buffer used in producer–consumer IPC with write index `in` and read index `out`. Empty when `in == out`; full when `(in + 1) % BUFFER_SIZE == out` (stores at most `BUFFER_SIZE - 1` items).',
    lessonId: 'ipc',
  },
  {
    id: 'gl-cascading-termination',
    term: 'Cascading Termination',
    topic: 'ch3',
    category: 'Process Lifecycle',
    shortMeaning: 'OS policy that automatically terminates all child processes when their parent exits or is killed.',
    definition:
      'An OS policy (implemented on some systems like VMS) where terminating a parent process automatically forces the operating system to terminate all of its descendant child processes.',
    lessonId: 'proc',
  },
  {
    id: 'gl-context-switch',
    term: 'Context Switch',
    topic: 'ch3',
    category: 'CPU Switching',
    shortMeaning: 'Saving the running process state into its PCB and restoring the next process state; pure overhead.',
    definition:
      'Saving the complete hardware state of the currently running process into its PCB and loading the saved state of the next process from its PCB so the CPU switches execution streams.',
    examTip: 'Context switch time is pure overhead—the CPU does no useful user work during the switch.',
    lessonId: 'proc',
  },
  {
    id: 'gl-exec',
    term: 'exec() System Call',
    topic: 'ch3',
    category: 'Process Creation',
    shortMeaning: 'Replaces the calling process memory image with a new program while keeping the same PID.',
    definition:
      'Replaces the calling process’s current memory image (text, data, heap, stack) with a brand-new program loaded from disk while keeping the same PID; normally does not return unless loading fails.',
    lessonId: 'proc',
  },
  {
    id: 'gl-fork',
    term: 'fork() System Call',
    topic: 'ch3',
    category: 'Process Creation',
    shortMeaning: 'Duplicates parent address space into a child; returns 0 in child and child PID in parent.',
    definition:
      'Creates a new child process by duplicating the parent’s address space. Returns 0 to the child process and returns the child’s positive PID to the parent process.',
    examTip: 'n unconditional sequential fork() calls create 2^n total processes (2^n − 1 children).',
    lessonId: 'proc',
  },
  {
    id: 'gl-io-vs-cpu-bound',
    term: 'I/O-Bound vs. CPU-Bound Process',
    topic: 'ch3',
    category: 'Workloads',
    shortMeaning: 'I/O-bound has frequent short CPU bursts and waits on I/O; CPU-bound runs long compute bursts.',
    definition:
      'An I/O-bound process spends more time doing I/O with many short CPU bursts; a CPU-bound process spends most of its time performing long, intensive calculations with infrequent I/O waits.',
    examTip: 'A balanced ready-queue mix of both keeps both the CPU and I/O devices busy.',
    lessonId: 'proc',
  },
  {
    id: 'gl-ipc',
    term: 'Interprocess Communication (IPC)',
    topic: 'ch3',
    category: 'IPC',
    shortMeaning: 'Mechanisms for cooperating processes to exchange data via Shared Memory or Message Passing.',
    definition:
      'Mechanisms allowing independent cooperating processes to exchange data and synchronize actions—fundamentally split into Shared Memory (fast, user-managed sync) and Message Passing (kernel-mediated send/receive).',
    lessonId: 'ipc',
  },
  {
    id: 'gl-marshaling',
    term: 'Parameter Marshaling (XDR)',
    topic: 'ch3',
    category: 'IPC / RPC',
    shortMeaning: 'Encoding RPC arguments into a standard machine-independent byte format (like XDR).',
    definition:
      'Packing procedure arguments into a standardized, machine-independent byte representation (such as XDR) during an RPC call so machines with different endianness or word sizes decode values identically.',
    lessonId: 'ipc',
  },
  {
    id: 'gl-message-passing',
    term: 'Message Passing IPC',
    topic: 'ch3',
    category: 'IPC',
    shortMeaning: 'Kernel-mediated send()/receive() IPC without shared RAM; ideal for small data and networks.',
    definition:
      'Communication via kernel-managed `send()` and `receive()` calls without shared memory; simpler for small messages and works across networked machines, though each message incurs kernel traps and data copies.',
    lessonId: 'ipc',
  },
  {
    id: 'gl-ordinary-vs-named-pipe',
    term: 'Ordinary Pipe vs. Named Pipe (FIFO)',
    topic: 'ch3',
    category: 'IPC',
    shortMeaning: 'Ordinary pipes are one-way for parent–child; named pipes (FIFOs) persist in filesystem for any process.',
    definition:
      'Ordinary pipes are unidirectional conduits accessible only between parent–child related processes while alive; Named Pipes (FIFOs) exist as filesystem entries allowing bidirectional communication among unrelated processes.',
    lessonId: 'ipc',
  },
  {
    id: 'gl-orphan-process',
    term: 'Orphan Process',
    topic: 'ch3',
    category: 'Process Lifecycle',
    shortMeaning: 'Running child whose parent exited without wait(); reparented to init/systemd (PID 1).',
    definition:
      'A still-executing child process whose parent terminated without calling wait(). UNIX/Linux automatically reparents orphans to `init`/`systemd` (PID 1) so they get properly reaped when finished.',
    lessonId: 'proc',
  },
  {
    id: 'gl-pcb',
    term: 'Process Control Block (PCB)',
    topic: 'ch3',
    category: 'Process Representation',
    shortMeaning: 'Kernel record holding a process’s state, PID, PC, registers, scheduling, memory, and open files.',
    definition:
      'The kernel data structure storing everything representing a single process: process state, PID, program counter, CPU registers, scheduling priority, memory-management pointers, accounting info, and open files.',
    lessonId: 'proc',
  },
  {
    id: 'gl-process-memory-layout',
    term: 'Process Memory Layout (Text / Data / Heap / Stack)',
    topic: 'ch3',
    category: 'Process Representation',
    shortMeaning: 'Four segments: fixed Text (code) and Data (globals), upward-growing Heap, downward-growing Stack.',
    definition:
      'The four standard regions of a process address space: Text (fixed read-only machine code), Data (fixed global/static variables), Heap (dynamic runtime allocations growing upward), and Stack (local variables and call frames growing downward).',
    lessonId: 'proc',
  },
  {
    id: 'gl-process-states',
    term: 'Five Process States',
    topic: 'ch3',
    category: 'Process Lifecycle',
    shortMeaning: 'New, Ready, Running, Waiting, Terminated; I/O completion moves Waiting → Ready (never Running).',
    definition:
      'The lifecycle states a process moves through: New (being created), Running (executing instructions), Waiting (blocked for I/O or event), Ready (in RAM waiting for CPU), and Terminated (finished execution).',
    examTip: 'A process completing I/O transitions Waiting → Ready, NEVER directly Waiting → Running.',
    lessonId: 'proc',
  },
  {
    id: 'gl-rpc',
    term: 'Remote Procedure Call (RPC)',
    topic: 'ch3',
    category: 'IPC / RPC',
    shortMeaning: 'Uses client/server stubs so calling a procedure on a remote machine feels like a local call.',
    definition:
      'An IPC mechanism abstracting network calls to look like local function calls by using client and server stubs to pack, transmit, and unpack arguments across machines or processes.',
    lessonId: 'ipc',
  },
  {
    id: 'gl-shared-memory-ipc',
    term: 'Shared Memory IPC',
    topic: 'ch3',
    category: 'IPC',
    shortMeaning: 'Processes map the same RAM region and exchange data at memory speed without kernel intervention.',
    definition:
      'IPC where the kernel attaches one physical region of RAM into two processes’ address spaces; once mapped, processes read/write at raw memory speed without kernel intervention, though programmers must synchronize access.',
    lessonId: 'ipc',
  },
  {
    id: 'gl-socket',
    term: 'Socket',
    topic: 'ch3',
    category: 'IPC',
    shortMeaning: 'Network communication endpoint identified by an IP address and port number.',
    definition:
      'A communication endpoint identified by an IP address plus a port number (e.g., 127.0.0.1:8080), supporting connection-oriented TCP byte streams, connectionless UDP datagrams, or multicast packets.',
    lessonId: 'ipc',
  },
  {
    id: 'gl-zombie-process',
    term: 'Zombie Process',
    topic: 'ch3',
    category: 'Process Lifecycle',
    shortMeaning: 'Terminated process whose process-table entry remains until its parent reads exit status via wait().',
    definition:
      'A process that has already terminated and released its memory, yet its entry remains in the kernel process table holding its exit code until its parent calls wait().',
    lessonId: 'proc',
  },

  /* ================= Chapter 4 · Topic 2.1 / Unit 2 (Threads & Concurrency) ================= */
  {
    id: 'gl-amdahls-law',
    term: "Amdahl's Law",
    topic: 'ch4',
    category: 'Multicore Scaling',
    shortMeaning: 'Speedup ≤ 1 / (S + (1−S)/N); the serial fraction S caps maximum speedup at 1/S.',
    definition:
      'Formula bounding parallel speedup: speedup ≤ 1 / (S + (1 − S) / N), where S is the strictly serial fraction of a program and N is the number of cores. As N → ∞, speedup converges to 1 / S.',
    examTip: 'Even with 1,000 cores, a 25% serial program can NEVER run faster than 1 / 0.25 = 4×.',
    lessonId: 'threads',
  },
  {
    id: 'gl-async-cancellation',
    term: 'Asynchronous vs. Deferred Cancellation',
    topic: 'ch4',
    category: 'Thread Lifecycle',
    shortMeaning: 'Asynchronous kills immediately (risky); deferred waits until the target hits a safe cancellation point.',
    definition:
      'Asynchronous cancellation kills a target thread immediately (risking leaked locks or corrupted shared structures); Deferred cancellation (default) lets the thread terminate only at safe cancellation points.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-clone-syscall',
    term: 'Linux clone() System Call',
    topic: 'ch4',
    category: 'OS Internals',
    shortMeaning: 'Linux syscall creating either processes or shared-resource threads based on CLONE_* flags.',
    definition:
      'Linux’s unified task-creation syscall that spawns either a separate process or a sibling thread sharing VM, file descriptors, filesystem info, and signals depending on flags (CLONE_VM, CLONE_FILES, CLONE_FS, CLONE_SIGHAND).',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-concurrency-vs-parallelism',
    term: 'Concurrency vs. Parallelism',
    topic: 'ch4',
    category: 'Multicore Concepts',
    shortMeaning: 'Concurrency interleaves progress on 1+ cores; parallelism runs tasks simultaneously on multiple cores.',
    definition:
      'Concurrency allows multiple tasks to make progress (possible on a single core via rapid time-slicing); Parallelism means multiple tasks physically execute at the exact same instant on multiple cores.',
    lessonId: 'threads',
  },
  {
    id: 'gl-data-vs-task-parallelism',
    term: 'Data Parallelism vs. Task Parallelism',
    topic: 'ch4',
    category: 'Multicore Concepts',
    shortMeaning: 'Data parallelism runs the same op on data slices; task parallelism runs distinct tasks across cores.',
    definition:
      'Data parallelism splits pieces of the same dataset across cores performing the same operation; Task parallelism assigns distinct threads/operations to different cores (possibly operating on the same or different data).',
    lessonId: 'threads',
  },
  {
    id: 'gl-fork-join',
    term: 'Fork–Join Parallelism',
    topic: 'ch4',
    category: 'Implicit Threading',
    shortMeaning: 'Recursive pattern that forks subtasks to a worker pool and joins their results.',
    definition:
      'An implicit-threading pattern where a parent task recursively splits work ("forks") into smaller subtasks executed by worker pool threads and waits ("joins") for their combined results.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-gcd',
    term: 'Grand Central Dispatch (GCD)',
    topic: 'ch4',
    category: 'Implicit Threading',
    shortMeaning: 'Apple’s queue-based runtime dispatching code blocks automatically onto managed thread pools.',
    definition:
      'Apple’s macOS/iOS implicit-threading framework where developers submit work units (blocks/closures) to serial or concurrent dispatch queues, and the runtime schedules them onto a managed thread pool.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-lwp',
    term: 'Lightweight Process (LWP)',
    topic: 'ch4',
    category: 'Thread Models',
    shortMeaning: 'Kernel-scheduled virtual CPU bridging user threads and kernel threads in M:N systems.',
    definition:
      'An intermediate kernel-scheduled virtual processor sitting between user threads and kernel threads in Many-to-Many or Two-Level implementations.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-many-to-many',
    term: 'Many-to-Many Thread Model',
    topic: 'ch4',
    category: 'Thread Models',
    shortMeaning: 'Multiplexes M user threads onto N ≤ M kernel threads for multicore parallelism and bounded kernel cost.',
    definition:
      'Multiplexes M user-level threads onto a smaller or equal pool of N kernel threads, allowing multicore parallelism without exhausting kernel resources when creating huge numbers of user threads.',
    lessonId: 'threads',
  },
  {
    id: 'gl-many-to-one',
    term: 'Many-to-One Thread Model',
    topic: 'ch4',
    category: 'Thread Models',
    shortMeaning: 'All user threads map to one kernel thread; no multicore parallelism and blocking stalls the process.',
    definition:
      'Maps all user-level threads onto a single kernel thread. Fast user-space switching, but no multicore parallelism and any blocking system call freezes the entire process.',
    lessonId: 'threads',
  },
  {
    id: 'gl-one-to-one',
    term: 'One-to-One Thread Model',
    topic: 'ch4',
    category: 'Thread Models',
    shortMeaning: 'Each user thread maps 1:1 to a kernel thread (Linux/Windows); full multicore parallelism.',
    definition:
      'Maps each user thread directly to its own kernel thread (used by Linux and Windows). Supports full multicore parallelism and non-blocking sibling execution, limited only by kernel thread overhead.',
    lessonId: 'threads',
  },
  {
    id: 'gl-openmp',
    term: 'OpenMP',
    topic: 'ch4',
    category: 'Implicit Threading',
    shortMeaning: 'Compiler pragmas (#pragma omp) that auto-parallelize loops across multicore threads.',
    definition:
      'A compiler directive specification (e.g., `#pragma omp parallel for` in C/C++) that instructs the compiler and runtime to automatically parallelize loops across available cores.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-pthreads',
    term: 'Pthreads (POSIX Threads)',
    topic: 'ch4',
    category: 'Thread APIs',
    shortMeaning: 'IEEE POSIX C standard API specification (not a single implementation) for multithreading.',
    definition:
      'The IEEE 1003.1c API specification for thread creation and synchronization in C/UNIX systems; it defines the standard behavior (`pthread_create`, `pthread_join`) implemented differently by each OS.',
    examTip: 'Remember: Pthreads is a specification, not a single implementation.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-scheduler-activation',
    term: 'Scheduler Activations & Upcalls',
    topic: 'ch4',
    category: 'Thread Models',
    shortMeaning: 'Kernel notifies a user thread library via upcall callbacks whenever a thread blocks or unblocks.',
    definition:
      'A coordination scheme for Many-to-Many threading where the kernel allocates LWPs to an app and notifies the user-level thread library via callback events ("upcalls") whenever a thread blocks or unblocks.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-thread-private-vs-shared',
    term: 'Thread Private vs. Shared Resources',
    topic: 'ch4',
    category: 'Thread Anatomy',
    shortMeaning: 'Private per thread: TID, PC, registers, stack; Shared across threads: code, globals, heap, open files.',
    definition:
      'Every thread keeps private its Thread ID, Program Counter (PC), Register Set, and Stack; all threads in the same process share Code (Text), Data (Globals), Heap, and Open Files.',
    examTip: 'Classic exam favorite — never put Heap or Global Data in "private", and never put Stack in "shared"!',
    lessonId: 'threads',
  },
  {
    id: 'gl-thread-pool',
    term: 'Thread Pool',
    topic: 'ch4',
    category: 'Implicit Threading',
    shortMeaning: 'Pre-spawned worker threads waiting for queued tasks to avoid creation overhead and bound concurrency.',
    definition:
      'A pool of pre-created worker threads kept ready to service incoming tasks, eliminating per-request thread creation latency and capping maximum concurrent threads.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-tls',
    term: 'Thread-Local Storage (TLS)',
    topic: 'ch4',
    category: 'OS Internals',
    shortMeaning: 'Gives each thread a private instance of a static/global variable (like errno) without locking.',
    definition:
      'A mechanism giving each thread its own private copy of specific global/static variables (e.g., `errno` or transaction IDs) so threads do not overwrite one another without requiring locks.',
    lessonId: 'thr-lib',
  },

  /* ================= Chapter 5 · Topic 3 / Unit 3 (CPU Scheduling) ================= */
  {
    id: 'gl-aging',
    term: 'Aging',
    topic: 'ch5',
    category: 'Scheduling Fixes',
    shortMeaning: 'Gradually boosts the priority of long-waiting processes to prevent starvation.',
    definition:
      'A technique solving starvation (indefinite blocking) in priority scheduling by gradually raising the priority of processes that wait in the ready queue for a long period of time.',
    lessonId: 'sch-prio',
  },
  {
    id: 'gl-cfs',
    term: 'CFS (Completely Fair Scheduler)',
    topic: 'ch5',
    category: 'Linux Scheduling',
    shortMeaning: 'Default Linux scheduler using a red-black tree to run whichever task has the lowest weighted vruntime.',
    definition:
      'Linux’s default scheduler that allocates CPU proportion based on nice weights, tracks each task’s weighted virtual runtime (`vruntime`) in a red-black tree, and always dispatches the leftmost node (lowest vruntime).',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-convoy-effect',
    term: 'Convoy Effect',
    topic: 'ch5',
    category: 'FCFS Pathology',
    shortMeaning: 'Short/I/O-bound jobs pile behind one long CPU-bound job under FCFS, hurting average wait time.',
    definition:
      'A performance degradation in non-preemptive FCFS where many short CPU-burst / I/O-bound processes get stuck queuing behind a single long CPU-bound process, inflating average waiting time.',
    lessonId: 'sch-fcfs',
  },
  {
    id: 'gl-cpu-io-burst-cycle',
    term: 'CPU–I/O Burst Cycle',
    topic: 'ch5',
    category: 'Foundations',
    shortMeaning: 'Processes alternate between CPU bursts and I/O waits, dominated by many short CPU bursts.',
    definition:
      'The alternating pattern of every running process: CPU execution burst followed by I/O wait, repeating until the final CPU burst terminates the program. Most workloads have an exponential curve of many short bursts and few long ones.',
    lessonId: 'sch-found',
  },
  {
    id: 'gl-dispatcher',
    term: 'Dispatcher & Dispatch Latency',
    topic: 'ch5',
    category: 'Foundations',
    shortMeaning: 'Kernel module performing context switch and user-mode jump; its switch time is dispatch latency.',
    definition:
      'The kernel module that carries out the scheduler’s decision by switching context, switching to user mode, and jumping to the selected process’s PC. The time required to stop one process and start another is dispatch latency.',
    lessonId: 'sch-found',
  },
  {
    id: 'gl-edf',
    term: 'Earliest-Deadline-First (EDF)',
    topic: 'ch5',
    category: 'Real-Time Scheduling',
    shortMeaning: 'Dynamic real-time scheduler giving highest priority to the closest deadline; up to 100% utilization.',
    definition:
      'A dynamic-priority real-time scheduling algorithm assigning highest priority to whichever runnable task has the closest upcoming deadline; theoretically optimal up to 100% CPU utilization.',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-exp-averaging',
    term: 'Exponential Burst Averaging',
    topic: 'ch5',
    category: 'Burst Prediction',
    shortMeaning: 'Predicts next CPU burst via τ_{n+1} = α·t_n + (1−α)·τ_n weighting recent bursts more heavily.',
    definition:
      'SJF prediction formula τ_{n+1} = α·t_n + (1 − α)·τ_n blending the latest actual burst t_n and previous guess τ_n with weight α (0 ≤ α ≤ 1), causing older bursts to fade geometrically by (1 − α)^j.',
    lessonId: 'sch-sjf',
  },
  {
    id: 'gl-fcfs',
    term: 'First-Come, First-Served (FCFS)',
    topic: 'ch5',
    category: 'Classic Algorithms',
    shortMeaning: 'Non-preemptive FIFO queue ordered by arrival time; simple and starvation-free, suffers convoy effect.',
    definition:
      'The simplest non-preemptive scheduling algorithm servicing processes strictly in arrival order (FIFO ready queue); trivial to implement, but prone to high average waiting time via the convoy effect.',
    lessonId: 'sch-fcfs',
  },
  {
    id: 'gl-littles-law',
    term: "Little's Law",
    topic: 'ch5',
    category: 'Evaluation',
    shortMeaning: 'Steady-state queue relation n = λ × W (queue length = arrival rate × average wait time).',
    definition:
      'Steady-state queueing formula `n = λ × W` linking average queue length `n`, average arrival rate `λ`, and average waiting time `W` in the queue.',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-mlfq',
    term: 'Multilevel Feedback Queue (MLFQ)',
    topic: 'ch5',
    category: 'Queue Architectures',
    shortMeaning: 'Multi-queue scheduler that demotes CPU-hogs and promotes interactive or aging processes across queues.',
    definition:
      'An adaptive multi-queue scheduler allowing processes to move between priority queues: CPU-heavy jobs demote to lower queues with larger quanta, while interactive/aging jobs stay or promote upward.',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-mlq',
    term: 'Multilevel Queue (MLQ)',
    topic: 'ch5',
    category: 'Queue Architectures',
    shortMeaning: 'Splits ready processes into permanent separate queues by class, each with its own scheduler.',
    definition:
      'Partitions the ready queue into permanent separate queues by process type (e.g., real-time, interactive, batch), where processes do not move between queues and each queue runs its own algorithm.',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-pcs-vs-scs',
    term: 'PCS vs. SCS Contention Scope',
    topic: 'ch5',
    category: 'Thread Scheduling',
    shortMeaning: 'PCS schedules user threads inside one process; SCS schedules kernel threads globally across CPUs.',
    definition:
      'Process-Contention Scope (PCS) schedules Many-to-One/Many-to-Many user threads competing inside one process on LWPs; System-Contention Scope (SCS) schedules kernel threads competing across the entire system (One-to-One default).',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-preemptive-vs-non',
    term: 'Preemptive vs. Non-Preemptive Scheduling',
    topic: 'ch5',
    category: 'Foundations',
    shortMeaning: 'Non-preemptive runs until exit/block; preemptive can interrupt a running job on timer or arrival.',
    definition:
      'Non-preemptive scheduling keeps the CPU until a process terminates or voluntarily blocks; preemptive scheduling can interrupt a running process when a timer expires or a higher-priority/shorter process arrives.',
    lessonId: 'sch-found',
  },
  {
    id: 'gl-processor-affinity',
    term: 'Processor Affinity (Soft vs. Hard)',
    topic: 'ch5',
    category: 'Multicore Scheduling',
    shortMeaning: 'Keeps a thread on one core to preserve warm cache (soft = preference, hard = enforced CPU mask).',
    definition:
      'Keeping a process running on the same CPU core so its L1/L2 cache stays warm. Soft affinity tries to preserve the same core; hard affinity uses OS bitmasks (`sched_setaffinity`) to forbid migration.',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-rate-monotonic',
    term: 'Rate-Monotonic (RM) Scheduling',
    topic: 'ch5',
    category: 'Real-Time Scheduling',
    shortMeaning: 'Static real-time scheduler prioritizing shorter periods (1/p); ~69.3% utilization bound as N grows.',
    definition:
      'A static-priority real-time scheduler for periodic tasks assigning higher fixed priority to tasks with shorter periods (`1 / period`). Worst-case utilization guarantee is N(2^{1/N} − 1) → ~69.3%.',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-response-time',
    term: 'Response Time (RT)',
    topic: 'ch5',
    category: 'Metrics',
    shortMeaning: 'Time from arrival until the process first starts running on the CPU (First Start − AT).',
    definition:
      'Time elapsed from process arrival until it first receives the CPU (`First Start − AT`). Crucial for interactive responsiveness; differs from total waiting time whenever preempted tasks take multiple turns.',
    lessonId: 'sch-found',
  },
  {
    id: 'gl-round-robin',
    term: 'Round Robin (RR) & Time Quantum',
    topic: 'ch5',
    category: 'Classic Algorithms',
    shortMeaning: 'Preemptive FIFO cycling each ready task for at most one fixed time quantum q; max wait ≤ (n−1)q.',
    definition:
      'Preemptive time-sharing scheduling giving each ready process up to one fixed time quantum `q` before rotating it to the back of the FIFO queue. Guarantees max wait per turn ≤ (n − 1) × q.',
    examTip: 'Rule of thumb: choose q so roughly 80% of CPU bursts finish within one quantum without excessive context switches.',
    lessonId: 'sch-rr',
  },
  {
    id: 'gl-sjf-srtf',
    term: 'SJF & SRTF (Shortest-Job-First / Shortest-Remaining-Time-First)',
    topic: 'ch5',
    category: 'Classic Algorithms',
    shortMeaning: 'Shortest-next-CPU-burst (SJF) and its preemptive form (SRTF); minimizes average waiting time.',
    definition:
      'SJF (non-preemptive) picks the smallest total next CPU burst; SRTF (preemptive) interrupts if a newly arrived burst is strictly shorter than the current process’s remaining time. Both give provably minimum average waiting time.',
    examTip: 'Main challenge in real OS kernels is that exact future CPU burst length is unknown in advance.',
    lessonId: 'sch-sjf',
  },
  {
    id: 'gl-starvation',
    term: 'Starvation (Indefinite Blocking)',
    topic: 'ch5',
    category: 'Scheduling Pathologies',
    shortMeaning: 'Ready low-priority job waits forever while higher-priority or shorter jobs keep arriving ahead.',
    definition:
      'A condition in Priority (or SJF/SRTF) scheduling where a low-priority or long-burst process sits ready indefinitely because higher-priority or shorter tasks continuously jump ahead of it.',
    lessonId: 'sch-prio',
  },
  {
    id: 'gl-turnaround-vs-waiting',
    term: 'Turnaround Time (TAT) vs. Waiting Time (WT)',
    topic: 'ch5',
    category: 'Metrics',
    shortMeaning: 'Turnaround = CT − AT (total stay); Waiting = TAT − BT (ready-queue wait only).',
    definition:
      'Turnaround Time (`CT − AT`) is total time from arrival until completion; Waiting Time (`TAT − BT = CT − AT − BT`) counts only time spent waiting in the ready queue, excluding actual CPU burst execution.',
    lessonId: 'sch-found',
  },

  /* ================= Chapter 6 · Topic 2.2 / Unit 2 (Synchronization Tools) ================= */
  {
    id: 'gl-atomic-variable',
    term: 'Atomic Variable',
    topic: 'ch6',
    category: 'Hardware Synchronization',
    shortMeaning: 'Single counter/flag updated indivisibly via hardware instructions without explicit mutex locks.',
    definition:
      'A specialized integer/boolean data type (such as C11 `atomic_int` or Java `AtomicInteger`) whose increments, stores, and updates run via hardware CAS instructions without explicit mutexes.',
    examTip: 'Great for single shared counters, but cannot atomically guard multi-variable invariants like producer–consumer buffers.',
    lessonId: 'sync-tools',
  },
  {
    id: 'gl-binary-vs-counting-sem',
    term: 'Binary vs. Counting Semaphore',
    topic: 'ch6',
    category: 'Synchronization Primitives',
    shortMeaning: 'Counting semaphore tracks N resource units (any integer); binary semaphore is restricted to 0 or 1.',
    definition:
      'A counting semaphore ranges over unrestricted integer values (initialized to N available resource instances); a binary semaphore is restricted to 0 and 1 (functionally similar to a mutex without ownership).',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-compare-and-swap',
    term: 'Compare-and-Swap (CAS)',
    topic: 'ch6',
    category: 'Hardware Synchronization',
    shortMeaning: 'Atomic hardware op that writes new_val only if *val == expected and returns the original value.',
    definition:
      'An atomic CPU instruction `CAS(&val, expected, new_val)` that updates `*val = new_val` ONLY if `*val == expected`, returning the original value of `*val` in one indivisible hardware cycle.',
    lessonId: 'sync-tools',
  },
  {
    id: 'gl-condition-variable',
    term: 'Condition Variable',
    topic: 'ch6',
    category: 'Monitors',
    shortMeaning: 'Monitor wait queue (wait/signal); signal() wakes one waiter and has no effect if queue is empty.',
    definition:
      'A monitor synchronization queue supporting `x.wait()` (suspend caller & release monitor lock) and `x.signal()` (wake one waiting thread, doing nothing if the queue is empty).',
    examTip: 'Unlike semaphore `signal()`, condition variable `signal()` has no memory—if nobody is waiting, the signal is simply discarded.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-critical-section-reqs',
    term: 'Critical-Section Requirements (ME, Progress, Bounded Waiting)',
    topic: 'ch6',
    category: 'Foundations',
    shortMeaning: 'Three critical-section rules: Mutual Exclusion, Progress, and Bounded Waiting.',
    definition:
      'Any valid critical-section solution must guarantee: (1) Mutual Exclusion (at most 1 thread inside), (2) Progress (only contenders decide next entry without indefinite delay), and (3) Bounded Waiting (finite cap on bypasses after a request).',
    lessonId: 'sync-tools',
  },
  {
    id: 'gl-deadlock',
    term: 'Deadlock',
    topic: 'ch6',
    category: 'Liveness Failures',
    shortMeaning: 'Threads block forever waiting for locks or events held only by other blocked threads in the set.',
    definition:
      'A permanent state where two or more threads wait indefinitely for resources/signals held only by other blocked threads in the same waiting cycle (e.g., acquiring `mutexA` then `mutexB` vs. `mutexB` then `mutexA`).',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-liveness',
    term: 'Liveness',
    topic: 'ch6',
    category: 'Liveness Failures',
    shortMeaning: 'Properties guaranteeing threads make progress (violated by deadlock, livelock, and starvation).',
    definition:
      'A set of system properties ensuring that processes make forward progress and eventually finish execution—violated by deadlock, livelock, and starvation.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-memory-barrier',
    term: 'Memory Barrier (Memory Fence)',
    topic: 'ch6',
    category: 'Hardware Synchronization',
    shortMeaning: 'CPU instruction ensuring prior memory loads/stores become visible across cores before later ones.',
    definition:
      'A hardware instruction forcing all pending memory loads and stores before the barrier to become visible to all other CPU cores before any subsequent memory operation executes.',
    lessonId: 'sync-tools',
  },
  {
    id: 'gl-monitor',
    term: 'Monitor',
    topic: 'ch6',
    category: 'Synchronization Primitives',
    shortMeaning: 'Language-level construct enclosing shared data and procedures so only one thread executes inside at once.',
    definition:
      'A high-level language Synchronization ADT bundling shared private variables and mutually exclusive operations so the compiler guarantees only one thread is active inside the monitor at a time.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-mutex-spinlock',
    term: 'Mutex Lock & Spinlock',
    topic: 'ch6',
    category: 'Synchronization Primitives',
    shortMeaning: 'Mutex blocks/sleeps via kernel with ownership; spinlock busy-waits in a loop for short multicore holds.',
    definition:
      'A Mutex Lock protects critical sections with `acquire()`/`release()` owned by the acquiring thread. A Spinlock busy-waits in a tight loop until unlocked—efficient for short holds on multicore CPUs, wasteful on a single core.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-petersons-solution',
    term: "Peterson's Solution",
    topic: 'ch6',
    category: 'Software Synchronization',
    shortMeaning: 'Two-thread software critical-section algorithm using flag[] and turn; broken on modern out-of-order CPUs without fences.',
    definition:
      'A classic two-process software solution combining `flag[2]` (intent) and `turn` (deference). Valid conceptually under sequential consistency, but fails on modern CPUs without memory barriers due to instruction/store reordering.',
    lessonId: 'sync-tools',
  },
  {
    id: 'gl-priority-inversion',
    term: 'Priority Inversion & Priority Inheritance',
    topic: 'ch6',
    category: 'Liveness Failures',
    shortMeaning: 'High-priority thread waits on low-priority lock-holder preempted by medium thread; fixed by inheriting priority.',
    definition:
      'Priority Inversion occurs when a high-priority task H waits for a lock held by low-priority task L, while medium-priority task M preempts L indefinitely. Priority Inheritance fixes it by temporarily raising L’s priority to H’s until L releases the lock.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-race-condition',
    term: 'Race Condition',
    topic: 'ch6',
    category: 'Foundations',
    shortMeaning: 'Concurrent read/write outcome depends on the exact order in which thread instructions interleave.',
    definition:
      'A bug where multiple threads read and write shared data concurrently and the final result depends on the exact instruction interleaving (e.g., `count++` and `count--` interleaving their load/add/store micro-steps).',
    lessonId: 'sync-tools',
  },
  {
    id: 'gl-semaphore',
    term: 'Semaphore (`wait()` / `signal()`)',
    topic: 'ch6',
    category: 'Synchronization Primitives',
    shortMeaning: 'Integer counter modified only by atomic wait() (decrement/block if ≤0) and signal() (increment/wake).',
    definition:
      'An integer synchronization tool accessed solely via two atomic operations: `wait()`/`P` (decrement, blocking if ≤ 0) and `signal()`/`V` (increment, waking a waiting process if blocked).',
    examTip: 'In non-busy-waiting blocking-list semaphores, a negative value −k means exactly k processes are waiting on its queue.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-signal-wait-vs-continue',
    term: 'Signal-and-Wait vs. Signal-and-Continue',
    topic: 'ch6',
    category: 'Monitors',
    shortMeaning: 'Signal-and-Wait hands the monitor immediately to the woken thread; Signal-and-Continue lets the signaler finish first.',
    definition:
      'In a monitor `x.signal()`, Signal-and-Wait immediately suspends the signaler so the woken waiter runs next; Signal-and-Continue lets the signaler finish leaving the monitor first, requiring the waiter to re-check conditions with `while`.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-test-and-set',
    term: 'Test-and-Set (`test_and_set`)',
    topic: 'ch6',
    category: 'Hardware Synchronization',
    shortMeaning: 'Atomic hardware op that sets a boolean flag true and returns its prior boolean value.',
    definition:
      'An atomic hardware instruction that reads a boolean target’s previous value, sets `*target = true`, and returns the old value in one uninterruptible step.',
    lessonId: 'sync-tools',
  },

  /* ================= Chapter 7 · Topic 2.2 / Unit 2 (Synchronization Examples) ================= */
  {
    id: 'gl-bounded-buffer-sync',
    term: 'Bounded-Buffer (Producer–Consumer) Semaphores',
    topic: 'ch7',
    category: 'Classic Problems',
    shortMeaning: 'Uses mutex, empty, and full semaphores; always wait(empty/full) before wait(mutex).',
    definition:
      'Classic 3-semaphore pattern using `mutex = 1` (buffer access), `empty = n` (free slots), and `full = 0` (filled items). Producers always call `wait(empty)` BEFORE `wait(mutex)` to prevent deadlock.',
    lessonId: 'sync-classic',
  },
  {
    id: 'gl-dining-philosophers',
    term: 'Dining Philosophers Problem',
    topic: 'ch7',
    category: 'Classic Problems',
    shortMeaning: 'Circular resource contention problem solved via monitors, asymmetry, or capping diners.',
    definition:
      'Five philosophers around a table sharing five chopsticks, demonstrating deadlock when everyone grabs their left chopstick first. Solved deadlock-free by monitors (`THINKING/HUNGRY/EATING`), asymmetry, atomic pickup, or seating at most 4.',
    lessonId: 'sync-classic',
  },
  {
    id: 'gl-dispatcher-objects',
    term: 'Windows Dispatcher Objects & Adaptive Locks',
    topic: 'ch7',
    category: 'OS Implementations',
    shortMeaning: 'Signaled/nonsignaled kernel sync objects plus user-mode locks that spin then sleep.',
    definition:
      'Windows kernel synchronization objects (mutexes, events, timers, semaphores) toggling between Signaled and Nonsignaled states. User-mode `CRITICAL_SECTION` uses an adaptive mutex (spin briefly on multicore, sleep if contended).',
    lessonId: 'sync-impl',
  },
  {
    id: 'gl-java-synchronized',
    term: 'Java `synchronized`, Entry Set & Wait Set',
    topic: 'ch7',
    category: 'Language APIs',
    shortMeaning: 'Per-object Java monitor lock pairing a lock Entry Set with a wait/notify Wait Set.',
    definition:
      'Every Java object carries an intrinsic monitor lock with an Entry Set (threads waiting to acquire the lock) and a Wait Set (threads paused via `wait()` until `notify()`/`notifyAll()` moves them back to the Entry Set).',
    lessonId: 'sync-impl',
  },
  {
    id: 'gl-linux-seqlock-rcu',
    term: 'Linux Preemption Disable, Spinlocks & Seqlocks',
    topic: 'ch7',
    category: 'OS Implementations',
    shortMeaning: 'SMP spinlocks, UP preempt_disable(), and sequence-counted locks for fast lockless readers.',
    definition:
      'Linux uses spinlocks for short SMP kernel holds (replaces them with `preempt_disable()`/`preempt_enable()` on uniprocessor kernels) plus atomic variables and seqlocks for fast lockless-reader updates.',
    lessonId: 'sync-impl',
  },
  {
    id: 'gl-posix-sync',
    term: 'POSIX Mutexes, Named vs. Unnamed Semaphores & Condvars',
    topic: 'ch7',
    category: 'Language APIs',
    shortMeaning: 'Pthreads mutex/condvars (looped wait) plus named inter-process and unnamed semaphores.',
    definition:
      'Pthreads provides `pthread_mutex_t`, `pthread_cond_wait(&cond, &mutex)` (always wrapped in a `while` loop), Named Semaphores (`sem_open` shared across unrelated processes), and Unnamed Semaphores (`sem_init` shared among threads/mapped memory).',
    lessonId: 'sync-impl',
  },
  {
    id: 'gl-readers-writers',
    term: 'Readers–Writers Problem (First vs. Second) & RW Locks',
    topic: 'ch7',
    category: 'Classic Problems',
    shortMeaning: 'Allows parallel reads or one exclusive write; First favors readers, Second favors writers.',
    definition:
      'Shared data allowing concurrent readers OR one exclusive writer. First Readers–Writers favors readers (writers may starve); Second Readers–Writers favors waiting writers once ready (readers may starve). Kernel RW locks implement this directly.',
    lessonId: 'sync-classic',
  },
  {
    id: 'gl-transactional-memory',
    term: 'Transactional Memory (STM & HTM)',
    topic: 'ch7',
    category: 'Lock-Free Alternatives',
    shortMeaning: 'Lock-free atomic memory blocks that commit or roll back and retry on conflict.',
    definition:
      'An alternative to explicit locks marking code blocks as atomic transactions that either commit cleanly or roll back and retry on data conflict—implemented in software libraries (STM) or CPU cache hardware (HTM).',
    lessonId: 'sync-impl',
  },

  /* ================= Chapter 8 · Unit 4 (Deadlocks) ================= */
  {
    id: 'gl-deadlock-livelock',
    term: 'Deadlock vs. Livelock',
    topic: 'ch8',
    category: 'Deadlock Basics',
    shortMeaning: 'Deadlock blocks threads forever waiting; livelock keeps threads actively retrying in sync without progress.',
    definition:
      'Deadlock occurs when every thread in a set is blocked waiting for a resource held by another member. Livelock occurs when unblocked threads continuously retry failing operations (such as synchronized `pthread_mutex_trylock()`) in lockstep without progress.',
    lessonId: 'deadlock-char',
  },
  {
    id: 'gl-four-conditions',
    term: 'Four Necessary Deadlock Conditions',
    topic: 'ch8',
    category: 'Deadlock Basics',
    shortMeaning: 'All four must hold together: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.',
    definition:
      'Deadlock requires all four conditions simultaneously: Mutual Exclusion (nonsharable resource), Hold and Wait, No Preemption, and Circular Wait (closed wait chain `T_0 → ... → T_n → T_0`).',
    lessonId: 'deadlock-char',
  },
  {
    id: 'gl-rag-waitfor',
    term: 'Resource-Allocation Graph (RAG) & Wait-For Graph',
    topic: 'ch8',
    category: 'Graph Models',
    shortMeaning: 'Request/assignment edge graph; collapsing single-instance resources gives O(n^2) Wait-For cycle detection.',
    definition:
      'Bipartite directed graph connecting threads (`T_i → R_j` request edge) and resource classes (`R_j → T_i` assignment edge). Collapsing single-instance resource nodes yields an `O(n^2)` Wait-For Graph where a cycle is necessary and sufficient for deadlock.',
    lessonId: 'deadlock-char',
  },
  {
    id: 'gl-lock-ordering',
    term: 'Total Lock Ordering (Circular-Wait Prevention)',
    topic: 'ch8',
    category: 'Prevention',
    shortMeaning: 'Breaks circular wait by requiring threads to acquire resources in strictly increasing ID order.',
    definition:
      'Maps resource types via `F: R → N` and mandates requesting only strictly increasing numbers (`F(R_j) > F(R_i)`). Practical prevention when paired with canonical object ordering (e.g., `System.identityHashCode`) and audited by Linux `lockdep`.',
    lessonId: 'deadlock-char',
  },
  {
    id: 'gl-safe-unsafe',
    term: 'Safe State vs. Unsafe State',
    topic: 'ch8',
    category: 'Avoidance',
    shortMeaning: 'Safe guarantees a finishing sequence for all threads; unsafe allows possible future deadlock.',
    definition:
      'A state is safe if a finishing sequence `<T_1, ..., T_n>` exists meeting each thread’s worst-case `Need_i` from `Available + earlier Allocations`. Unsafe is NOT deadlocked yet, but cannot guarantee deadlock avoidance.',
    lessonId: 'deadlock-avoid',
  },
  {
    id: 'gl-claim-edge',
    term: 'Claim Edge (`T_i ---> R_j`)',
    topic: 'ch8',
    category: 'Avoidance',
    shortMeaning: 'Dashed RAG edge declaring a potential future request; prevents cycles upon allocation.',
    definition:
      'Dashed edge in a single-instance avoidance RAG declaring a priori that thread `T_i` may request resource `R_j` later. Grants proceed only if converting to an assignment edge creates zero cycles.',
    lessonId: 'deadlock-avoid',
  },
  {
    id: 'gl-bankers-algorithm',
    term: "Banker's Algorithm (`Safety` & `Resource-Request`)",
    topic: 'ch8',
    category: 'Avoidance',
    shortMeaning: 'O(m·n^2) avoidance algorithm granting requests only if a simulated safe sequence still exists.',
    definition:
      'Dijkstra’s `O(m · n^2)` multi-instance avoidance algorithm keeping `Available`, `Max`, `Allocation`, and `Need = Max − Allocation`. Pretends to grant `Request_i` and commits only if Safety still finds a finishing order.',
    lessonId: 'deadlock-avoid',
  },
  {
    id: 'gl-deadlock-detection-recovery',
    term: 'Multi-Instance Detection & Rollback Recovery',
    topic: 'ch8',
    category: 'Detection & Recovery',
    shortMeaning: 'Tests current Request_i <= Work in O(m·n^2); breaks cycles via minimum-cost aborts or rollback.',
    definition:
      'Runs `O(m · n^2)` checks on current `Request_i ≤ Work` with `Finish[i]=true` for zero-holding threads. Recovers via selective aborts or resource preemption while counting rollbacks in victim cost to avoid starvation.',
    lessonId: 'deadlock-detect',
  },

  /* ================= Chapter 9 · Unit 5A (Main Memory) ================= */
  {
    id: 'gl-base-limit-mmu',
    term: 'Base & Limit Registers and MMU',
    topic: 'ch9',
    category: 'Memory Hardware',
    shortMeaning: 'Hardware bounds check (base <= addr < base+limit) plus runtime logical-to-physical relocation.',
    definition:
      'Hardware registers checking `base ≤ addr < base + limit` on every user access, managed by kernel-privileged instructions. The MMU dynamically adds a relocation register to bind logical addresses to physical RAM at execution time.',
    lessonId: 'mem-binding-contig',
  },
  {
    id: 'gl-fit-strategies',
    term: 'Contiguous Fits (First, Best, Worst Fit)',
    topic: 'ch9',
    category: 'Allocation',
    shortMeaning: 'Hole selection policies: earliest fit (First), tightest fit (Best), or largest hole (Worst).',
    definition:
      'Strategies scanning variable-partition holes: First Fit takes the earliest sufficient hole; Best Fit picks the tightest fit (minimizing immediate waste); Worst Fit splits the largest hole first.',
    lessonId: 'mem-binding-contig',
  },
  {
    id: 'gl-ext-int-frag',
    term: 'External vs. Internal Fragmentation (50% Rule)',
    topic: 'ch9',
    category: 'Fragmentation',
    shortMeaning: 'External wastes fragmented gaps between blocks; internal wastes unused tail inside fixed blocks.',
    definition:
      'External fragmentation scatters free RAM into unusable gaps between partitions (First Fit loses ~0.5 N blocks ⇒ 1/3 RAM unusable). Internal fragmentation wastes tiny excess space inside an allocated fixed unit (last page only under paging).',
    lessonId: 'mem-binding-contig',
  },
  {
    id: 'gl-paging-frames',
    term: 'Paging, Pages, Frames & `(p, d)`',
    topic: 'ch9',
    category: 'Paging',
    shortMeaning: 'Maps fixed logical pages (p, d) to noncontiguous physical frames, eliminating external fragmentation.',
    definition:
      'Splits physical RAM into fixed frames and logical space into identical power-of-2 pages (`p = addr ÷ P`, `d = addr mod P`). Eliminates external fragmentation and allows sharing re-entrant code frames across page tables.',
    lessonId: 'mem-paging-tlb',
  },
  {
    id: 'gl-tlb-asid',
    term: 'Translation Lookaside Buffer (TLB) & ASIDs',
    topic: 'ch9',
    category: 'Paging',
    shortMeaning: 'Fast associative page-table cache tagged by ASID so switches avoid flushing entries.',
    definition:
      'Small associative hardware cache (32–1,024 entries) storing recent `p → f` mappings so lookups stay single-access on hit. Address-Space Identifiers (ASIDs) tag entries per process to skip TLB flushes on context switch.',
    lessonId: 'mem-paging-tlb',
  },
  {
    id: 'gl-page-table-variants',
    term: 'Hierarchical, Hashed/Clustered & Inverted Page Tables',
    topic: 'ch9',
    category: 'Page Tables',
    shortMeaning: 'Compact table designs: trees omit empty regions, hashes suit 64-bit, inverted uses one global frame table.',
    definition:
      'Multi-level trees avoid allocating unused ranges at the cost of deeper walks; Hashed/Clustered tables store sparse 64-bit mappings compactly; Inverted Page Tables hold ONE global physical-frame-sized `<pid, p>` table.',
    lessonId: 'mem-tables-swap',
  },

  /* ================= Chapter 10 · Unit 5B (Virtual Memory) ================= */
  {
    id: 'gl-demand-paging',
    term: 'Demand Paging & 6-Step Page Fault',
    topic: 'ch10',
    category: 'Virtual Memory',
    shortMeaning: 'Loads pages lazily on invalid-bit trap: check legal, locate disk, fetch frame, update PTE, restart.',
    definition:
      'Loads pages into RAM lazily only upon referencing an `invalid (i)` entry, which traps to the OS to verify legality, locate backing store, allocate a free frame, set valid `v`, and restart the trapped instruction.',
    lessonId: 'vm-demand-cow',
  },
  {
    id: 'gl-cow-zfod',
    term: 'Copy-on-Write (CoW) & Zero-Fill-on-Demand',
    topic: 'ch10',
    category: 'Virtual Memory',
    shortMeaning: 'Lets fork() share read-only pages until modified, copying privately from a zeroed pool on write.',
    definition:
      'Optimization letting `fork()` parent and child share identical physical pages marked read-only until a write traps and allocates a private duplicate from a zeroed free-frame pool.',
    lessonId: 'vm-demand-cow',
  },
  {
    id: 'gl-dirty-bit',
    term: 'Modify (Dirty) Bit',
    topic: 'ch10',
    category: 'Page Replacement',
    shortMeaning: 'Hardware PTE bit indicating a modified page; clean victims (0) skip swap writeback on eviction.',
    definition:
      'Hardware-set PTE bit marking pages written since loading. Clean victims (`modify == 0`) require zero swap writeback, cutting page-fault disk transfers in half.',
    lessonId: 'vm-replacement',
  },
  {
    id: 'gl-belady-stack',
    term: "Belady's Anomaly & Stack Algorithms",
    topic: 'ch10',
    category: 'Page Replacement',
    shortMeaning: 'FIFO faults can rise with more frames; stack algorithms (OPT, LRU) prevent this via subset inclusion.',
    definition:
      'Counter-intuitive increase in FIFO page faults when physical frames grow (e.g., 9→10 faults on `1,2,3,4,1,2,5,1,2,3,4,5`). Stack algorithms (OPT, LRU) preserve subset inclusion and are immune.',
    lessonId: 'vm-replacement',
  },
  {
    id: 'gl-enhanced-clock',
    term: 'Second-Chance (Clock) & `(R, M)` Classes',
    topic: 'ch10',
    category: 'Page Replacement',
    shortMeaning: 'Circular hand clears R=1 for a second chance; Enhanced Clock prioritizes (0,0) clean unused victims.',
    definition:
      'Circular hand inspects reference bits (`R=1→0` skips; `R=0` evicts). Enhanced Clock prefers evicting `(0,0)` → `(0,1)` → `(1,0)` → `(1,1)` to skip both recent use and dirty writebacks.',
    lessonId: 'vm-replacement',
  },
  {
    id: 'gl-thrashing-ws-pff',
    term: 'Thrashing, Working-Set (`Δ`) & PFF',
    topic: 'ch10',
    category: 'Frame Allocation',
    shortMeaning: 'Heavy paging collapsing CPU utilization; stopped by matching frames to working set or PFF bounds.',
    definition:
      'Collapse of CPU utilization when overcommitted processes fault incessantly. Prevented by tracking Working-Set window demand `D = Σ WSS_i` (suspend if `D > m`) or adjusting frames dynamically via Page-Fault Frequency (PFF) bounds.',
    lessonId: 'vm-alloc-thrash',
  },
  {
    id: 'gl-buddy-slab',
    term: 'Buddy System & Slab Allocator',
    topic: 'ch10',
    category: 'Kernel Memory',
    shortMeaning: 'Buddy grants coalescing power-of-2 pages; Slab caches pre-built kernel objects with zero waste.',
    definition:
      'Buddy allocates physically contiguous power-of-2 pages with fast binary coalescing (high internal waste). Slab layers pre-initialized object caches (`task_struct`, inodes) atop Buddy pages for zero internal fragmentation.',
    lessonId: 'vm-alloc-thrash',
  },

  /* ================= Chapter 11 · Unit 5C (Mass-Storage Structure) ================= */
  {
    id: 'gl-hdd-geometry',
    term: 'HDD Geometry, Seek Time, Rotational Latency & CAV',
    topic: 'ch11',
    category: 'Storage Media',
    shortMeaning: 'Tracks, sectors, and aligned cylinders under constant RPM; positioning = seek + rotation delay.',
    definition:
      'Platters divided into tracks, sectors (512 B / 4 KB), and vertical cylinders at constant RPM (CAV). Positioning time = mechanical seek time + rotational latency.',
    lessonId: 'storage-hw-geom',
  },
  {
    id: 'gl-nvm-ftl',
    term: 'NAND Flash, FTL, Over-Provisioning & Write Amplification',
    topic: 'ch11',
    category: 'NVM / SSD',
    shortMeaning: 'Erase-before-write flash managed by FTL, ~20% over-provisioning, wear leveling, and GC write overhead.',
    definition:
      'Flash pages cannot overwrite in place; blocks (~100K P/E cycles, DWPD) must erase first. The controller’s Flash Translation Layer (FTL), ~20% over-provisioning, wear leveling, and GC manage extra write amplification I/Os.',
    lessonId: 'storage-hw-geom',
  },
  {
    id: 'gl-disk-scheduling',
    term: 'FCFS, SCAN, C-SCAN & Linux Deadline / NOOP',
    topic: 'ch11',
    category: 'I/O Scheduling',
    shortMeaning: 'Request ordering: FCFS (FIFO), SCAN (elevator), C-SCAN (one-way sweep); NOOP merges for SSDs.',
    definition:
      'HDD arm-order algorithms trading fairness for low seek (`FCFS` vs. elevator `SCAN` vs. one-way `C-SCAN`). Linux uses C-SCAN+expiry `Deadline`/`CFQ` for HDDs and merged `NOOP` for seek-free NVMe SSDs.',
    lessonId: 'storage-sched',
  },
  {
    id: 'gl-format-mbr-badblocks',
    term: 'Low-Level vs. Logical Formatting, MBR & Sector Sparing/Slipping',
    topic: 'ch11',
    category: 'Device Management',
    shortMeaning: 'Physical sectors + ECC, LBA-0 MBR boot/partitions, FS creation, and spare/slip bad-block remapping.',
    definition:
      'Physical formatting builds sector headers/ECC; partitioning + logical formatting create file systems while MBR holds LBA-0 boot code + partition map. Bad blocks remap via same-cylinder sparing or shifted slipping.',
    lessonId: 'storage-mgmt',
  },
  {
    id: 'gl-swap-map',
    term: 'Anonymous Swap Space & Linux Swap Map',
    topic: 'ch11',
    category: 'Swap Space',
    shortMeaning: 'Backs stack/heap pages in raw partitions or swap files indexed by swap-map reference counts.',
    definition:
      'Backing store for anonymous stack/heap pages (code reloads directly from executable files) stored in fast raw partitions or swap files tracked via `swap map` reference counters.',
    lessonId: 'storage-mgmt',
  },
  {
    id: 'gl-nas-san-cloud',
    term: 'NAS (`NFS`/`CIFS`/`iSCSI`) vs. SAN vs. Cloud Storage',
    topic: 'ch11',
    category: 'Storage Attachment',
    shortMeaning: 'NAS shares files/iSCSI over LAN; SAN connects arrays over private FC fabric; Cloud uses WAN APIs.',
    definition:
      'NAS shares files (`NFS`/`CIFS`) or IP-carried blocks (`iSCSI`) over the corporate LAN; SAN isolates storage arrays on a private Fibre Channel/InfiniBand fabric; Cloud storage exposes WAN-resilient APIs (e.g., S3).',
    lessonId: 'storage-attach-raid',
  },
  {
    id: 'gl-raid-levels',
    term: 'RAID 0 / 1 / 4 / 5 / 6 & 0+1 vs. 1+0 (MTTDL)',
    topic: 'ch11',
    category: 'RAID',
    shortMeaning: 'Multi-drive striping (0), mirroring (1), distributed parity (5), dual P+Q (6), and stripe-of-mirrors (1+0).',
    definition:
      'Redundant Arrays of Independent Disks combining striping (`i mod n + 1`), mirroring (`MTBF^2 / 2·MTTR`), distributed parity (`RAID 5`, 4-access small RMW write), dual `P+Q` Galois coding (`RAID 6`), and mirrored pairs (`1+0` > `0+1`).',
    lessonId: 'storage-attach-raid',
  },
  {
    id: 'gl-zfs-object',
    term: 'ZFS Checksum Pools & Object Storage',
    topic: 'ch11',
    category: 'Advanced Storage',
    shortMeaning: 'ZFS pools self-heal with pointer checksums; object stores scale horizontally via flat object IDs.',
    definition:
      'ZFS merges volume pools with parent-pointer checksums to catch/heal silent bit rot and torn writes. Object storage (HDFS, Ceph, S3) stores self-describing unstructured blobs horizontally by object ID.',
    lessonId: 'storage-attach-raid',
  },

  /* ================= Chapter 12 · Unit 5C (I/O Systems) ================= */
  {
    id: 'gl-pcie-mmio',
    term: 'PCIe Buses, Controller Registers & Memory-Mapped I/O',
    topic: 'ch12',
    category: 'I/O Hardware',
    shortMeaning: 'Full-duplex PCIe lanes connecting controllers whose status/control/data registers map into RAM space.',
    definition:
      'Full-duplex lanes (PCIe Gen3 x8 = 8 GB/s) connect CPU/RAM to controllers exposing `status`, `control`, `data-in`, and `data-out` registers mapped directly into physical memory space.',
    lessonId: 'io-hardware-app',
  },
  {
    id: 'gl-polling-interrupts',
    term: 'Polling Handshake, Vectors (`0–31` vs. `32–255`) & FLIH/SLIH',
    topic: 'ch12',
    category: 'I/O Hardware',
    shortMeaning: 'Busy-bit polling vs. vectored IRQ lines splitting immediate capture (FLIH) from deferred work (SLIH).',
    definition:
      'Polling busy-waits on the status `busy` bit alongside `command-ready`. Maskable interrupts (`32–255` chained vectors, vs. `0–31` nonmaskable traps/page faults) split immediate capture (FLIH) from deferred processing (SLIH).',
    lessonId: 'io-hardware-app',
  },
  {
    id: 'gl-dma-dvma',
    term: 'DMA Cycle Stealing, Scatter-Gather & DVMA',
    topic: 'ch12',
    category: 'I/O Hardware',
    shortMeaning: 'DMA controller steals bus cycles for scatter-gather transfers; DVMA moves directly between devices.',
    definition:
      'Offloads bulk memory transfers using `DMA-request`/`DMA-acknowledge` bus cycle stealing and linked scatter-gather lists (1 completion IRQ). DVMA translates virtual addresses between devices without main RAM.',
    lessonId: 'io-hardware-app',
  },
  {
    id: 'gl-ioctl-major-minor',
    term: 'UNIX `<major, minor>` Numbers & `ioctl()` Escape Hatch',
    topic: 'ch12',
    category: 'Application Interface',
    shortMeaning: 'Major ID picks driver, minor picks device; ioctl() sends device-specific control commands.',
    definition:
      'Files in `/dev` store `(major = driver type, minor = device instance)`. `ioctl(dev, cmd, ptr)` lets apps pass custom hardware commands without adding new syscalls.',
    lessonId: 'io-hardware-app',
  },
  {
    id: 'gl-blocking-nonblock-async',
    term: 'Blocking, Nonblocking, Asynchronous & Vectored (`readv`) I/O',
    topic: 'ch12',
    category: 'Application Interface',
    shortMeaning: 'Blocking sleeps; nonblocking returns now; async signals on completion; readv uses multiple buffers.',
    definition:
      'Blocking suspends on a wait queue; Nonblocking returns immediately with available bytes (even 0); Async starts a full deferred transfer notifying later via callback/signal; `readv()` scatters/gathers multiple buffers atomically.',
    lessonId: 'io-hardware-app',
  },
  {
    id: 'gl-buffer-cache-spool',
    term: 'Buffering (Copy Semantics), Caching & Spooling',
    topic: 'ch12',
    category: 'Kernel I/O Subsystem',
    shortMeaning: 'Buffer holds sole copy/freezes writes; cache keeps fast copies; spool queues exclusive-device jobs.',
    definition:
      'A buffer may hold the only copy (handling double buffering, size mismatches, and freezing bytes at `write()` for copy semantics), a cache holds faster copies of disk data, and a spool serializes jobs to exclusive printers.',
    lessonId: 'io-kernel-perf',
  },
  {
    id: 'gl-streams-fuse',
    term: 'UNIX System V STREAMS & Functionality Progression (FUSE)',
    topic: 'ch12',
    category: 'Kernel I/O & Perf',
    shortMeaning: 'Bidirectional stackable driver queues in STREAMS; FUSE prototypes new filesystems safely in user mode.',
    definition:
      'STREAMS pushes bidirectional queue modules via `ioctl()` between stream head and driver end. New I/O algorithms (like FUSE user-space file systems) prototype safely in user mode before moving to kernel/hardware.',
    lessonId: 'io-kernel-perf',
  },
];
