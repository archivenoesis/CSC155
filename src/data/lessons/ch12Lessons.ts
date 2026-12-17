import { LessonItem } from '../../types/exam';

export const ch12Lessons: LessonItem[] = [
  {
    id: 'io-hardware-app',
    number: 33,
    topic: 'ch12',
    title: 'I/O Hardware, Polling vs. Interrupts vs. DMA & App Interfaces',
    source: 'OSC Ch. 12 (§12.1–12.3)',
    summary:
      'Trace PCIe/controller hardware registers and handshaking across polling, vectored interrupts, and DMA cycle stealing, then map application I/O calls across block, character, socket, timer, blocking/nonblocking/async, and vectored APIs.',
    sections: [
      {
        heading: '1. Ports, Buses, Controllers & Memory-Mapped I/O (§12.2–12.2.1)',
        paragraphs: [
          'Devices connect via ports (PHYs), shared buses (or daisy chains), and Host Bus Adapters (HBAs) / device controllers. High-speed PCIe connects CPU/memory via full-duplex 4-wire lanes (e.g., PCIe gen3 x8 = 8 GB/s).',
        ],
        bullets: [
          {
            term: 'Port-Mapped vs. Memory-Mapped I/O',
            text: 'Special I/O instructions address fixed PC port ranges (e.g., 000–00F DMA, 3F8–3FF serial), whereas Memory-Mapped I/O maps controller registers directly into physical address space so standard loads/stores write graphics framebuffers at high speed.',
          },
          {
            term: 'Four Device-Controller Registers',
            text: '(1) data-in (host reads input), (2) data-out (host writes output), (3) status (busy/ready/error bits), and (4) control (starts commands or configures mode/speed/parity); small FIFO chips buffer bursts.',
          },
        ],
      },
      {
        heading: '2. Polling vs. Interrupts vs. DMA (§12.2.2–12.2.4)',
        table: {
          headers: ['Transfer Mechanism', 'Hardware / Protocol Flow', 'When Optimal'],
          rows: [
            ['Polling (PIO)', '6-step handshake using busy & command-ready bits (read status, AND, branch = ~3 cycles/loop).', 'Ultra-fast/high-throughput devices where busy-wait spins are shorter than interrupt + context-switch cost.'],
            ['Interrupt-Driven', 'Device asserts interrupt-request line -> CPU saves state & jumps via Interrupt Vector (0–31 NMI/traps; 32–255 maskable; interrupt chaining for shared slots). Split into fast FLIH and deferred SLIH.', 'Asynchronous/slow human or network events; avoids wasting CPU cycles waiting.'],
            ['DMA (Direct Memory Access)', 'CPU writes command block (src, dst, count or scatter-gather list) to DMA controller -> DMA-req/DMA-ack handshaking moves words directly over memory bus via cycle stealing -> single interrupt on completion.', 'Large block transfers (disk/SSD/network); frees main CPU cleanly. DVMA translates virtual addresses directly.'],
          ],
        },
      },
      {
        heading: '3. Application I/O Interface & Sync vs. Async Models (§12.3)',
        bullets: [
          {
            term: 'Device Abstraction & ioctl()',
            text: 'Device drivers hide controller quirks behind uniform kernel classes: Block (read/write/seek, raw I/O, O_DIRECT, mmap()), Character-Stream (get/put byte), and Network Sockets (socket/connect/listen/select()). The ioctl(fd, cmd, ptr) syscall provides a three-argument escape hatch to driver-specific commands using <major, minor> device numbers.',
          },
          {
            term: 'Clocks & Timers',
            text: 'Programmable interval timers (PIT) and 10-MHz+ HPET comparators drive scheduler quantum preempts, dirty-cache flushes, and network timeouts; kernels simulate unlimited virtual clocks via earliest-time-first sorted queues and combat drift with NTP.',
          },
          {
            term: 'Blocking vs. Nonblocking vs. Asynchronous vs. Vectored',
            text: 'Blocking suspends the thread on a wait queue until I/O finishes. Nonblocking read() returns immediately with whatever bytes are ready (full, partial, or 0—often paired with select()). Asynchronous read() returns immediately and fires a signal/callback when the full transfer later completes. Vectored I/O (readv/writev) transfers multiple noncontiguous buffers in one atomic syscall.',
          },
        ],
      },
    ],
    walkthroughTitle: 'Trace: The 6-Step Host-to-Controller Polling Handshake (§12.2.2)',
    walkthroughSteps: [
      {
        tag: 'Steps 1–3 (Host)',
        line: '(1) Poll busy bit until 0 -> (2) Set write bit in control register & write byte to data-out -> (3) Set command-ready = 1.',
        why: 'Host waits until controller signals idle before loading payload and raising command-ready.',
      },
      {
        tag: 'Steps 4–5 (Controller)',
        line: '(4) Controller sees command-ready = 1 and sets busy = 1 -> (5) Reads command & data-out byte, drives device I/O.',
        why: 'Setting busy prevents the host from overwriting the registers mid-transfer.',
      },
      {
        tag: 'Step 6 (Done)',
        line: '(6) Controller clears command-ready = 0, clears error bit (success), and clears busy = 0.',
        why: 'Clearing busy atomically signals completion so the next byte handshake can start (or an interrupt fires if enabled).',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'io-kernel-perf',
    number: 34,
    topic: 'ch12',
    title: 'Kernel I/O Subsystem, Power, STREAMS & I/O Performance',
    source: 'OSC Ch. 12 (§12.4–12.8)',
    summary:
      'Organize kernel scheduling, double buffering, unified caching, spooling, and UNIX vs. Windows I/O structures, trace a blocking read end-to-end, manage server/mobile power, and apply STREAMS and the 6 I/O performance principles.',
    sections: [
      {
        heading: '1. Kernel I/O Subsystem Services & Structures (§12.4)',
        bullets: [
          {
            term: 'I/O Scheduling & Device-Status Table',
            text: 'Maintains per-device wait queues attached to a system Device-Status Table (type, address, state: idle/busy/not-functioning) to track concurrent async requests and reorder waits fairly.',
          },
          {
            term: 'Buffering vs. Caching vs. Spooling',
            text: 'Buffering may hold the ONLY copy of data for (1) speed mismatches via double buffering, (2) packet size fragmentation/reassembly, or (3) copy semantics (freezing user-buffer snapshot on write()). Caching holds a faster duplicate of data stored elsewhere (often unified in one buffer cache). Spooling queues exclusive single-job streams (printers) into files.',
          },
          {
            term: 'Error Handling, Protection & Kernel Design',
            text: 'Transient faults trigger retries; permanent ones set UNIX errno or rich 3-level SCSI codes (sense key, additional code, qualifier). Privileged I/O instructions + protected MMIO guard hardware. UNIX tracks state via per-process -> system open-file dispatch tables (function pointers); Windows passes message-oriented I/O Request Packets (IRPs).',
          },
          {
            term: 'Data-Center & Android Power Management (§12.4.8)',
            text: 'Servers suspend idle CPU cores and power off consolidated nodes via ACPI. Mobile OSs (Android) combine deep CPU power collapse, dependency-aware device-tree component shutdown, and application wakelocks to guard active updates/playback.',
          },
        ],
      },
      {
        heading: '2. Name Translation, Blocking Life Cycle, STREAMS & Performance (§12.5–12.7)',
        paragraphs: [
          'Unlike MS-DOS drive letters (C: separate namespace), UNIX embeds devices inside the root directory tree: mount tables find longest prefix -> inode resolves <major, minor> (driver index + unit index) -> controller MMIO/port address.',
        ],
        table: {
          headers: ['Mechanism / Principle', 'Core Idea & Benefit', 'OSC Key Takeaway'],
          rows: [
            ['UNIX System V STREAMS', 'Dynamic full-duplex pipeline (stream head <-> pushed modules via ioctl() <-> driver end), each with read/write queues & flow control.', 'Incremental modular protocols (sockets/terminals); putmsg()/getmsg() preserve message boundaries, though full driver buffers must drop frames.'],
            ['Remote Login Traffic Cost', 'Every keystroke causes keyboard IRQ -> driver -> kernel -> user -> socket write -> NIC IRQ -> remote NIC IRQ -> daemon -> echo back!', 'High interrupt + context-switch load drives data-center front-end processors & mainframe I/O channels.'],
            ['I/O Progression (Fig. 12.17)', 'App level (FUSE: fast iteration, safe, slow switches) -> Kernel (integrated locking/buffers) -> Controller/Hardware (fastest, inflexible).', 'Six I/O Principles: cut context switches, cut memory copies, cut interrupts (big transfers/DMA/hybrid poll), boost DMA concurrency, offload primitives to HW, and balance CPU/RAM/bus/IO.'],
          ],
        },
      },
    ],
    walkthroughTitle: 'End-to-End Life Cycle of a Blocking Read (§12.5, Fig. 12.14)',
    walkthroughSteps: [
      {
        tag: 'Steps 1–3 (Syscall & Queue)',
        line: '(1) App calls blocking read(fd) -> (2) Kernel traps, validates, checks buffer cache (hit returns immediately) -> (3) On miss, thread moves to device wait queue and I/O subsystem dispatches to driver.',
        why: 'Context switches run another ready thread while disk/network hardware works.',
      },
      {
        tag: 'Steps 4–6 (Driver & DMA)',
        line: '(4) Driver allocates kernel buffer & writes controller registers -> (5) Controller operates hardware -> (6) DMA transfers words into kernel buffer and raises interrupt at count == 0.',
        why: 'CPU stays free during slow mechanical/bus transfer.',
      },
      {
        tag: 'Steps 7–10 (IRQ & Resume)',
        line: '(7) Interrupt vector dispatches handler -> (8) Signals driver & I/O subsystem complete -> (9) Kernel copies buffer to user space & moves thread to ready queue -> (10) Scheduler resumes process.',
        why: 'Illustrates why a single uncached read burns substantial CPU cycles across kernel, driver, and interrupt transitions.',
        isAnswer: true,
      },
    ],
  },
];
