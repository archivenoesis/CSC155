import { LessonItem } from '../../types/exam';

export const ch9Lessons: LessonItem[] = [
  {
    id: 'mem-binding-contig',
    number: 23,
    topic: 'ch9',
    title: 'Address Binding, MMU Protection & Contiguous Allocation',
    source: 'OSC Ch. 9 (§9.1–9.2) · Unit 5 Part A Slides',
    summary:
      'Trace compile/load/execution-time address binding, distinguish logical vs. physical addresses mapped by the MMU, and apply First-Fit, Best-Fit, and Worst-Fit against external and internal fragmentation.',
    sections: [
      {
        heading: '1. Base/Limit Hardware Protection & Address Binding (§9.1)',
        paragraphs: [
          'The CPU accesses only main memory and registers directly. To isolate processes without OS intervention on every memory access, hardware compares every user-mode address against privileged Base (smallest legal physical address) and Limit (range size) registers: base <= addr < base + limit; violations trap to the OS.',
        ],
        bullets: [
          {
            term: 'Compile-Time Binding',
            text: 'Produces absolute code when load address R is known beforehand; requires recompiling if R changes.',
          },
          {
            term: 'Load-Time Binding',
            text: 'Compiler generates relocatable addresses; final physical binding waits until load time (reload to move).',
          },
          {
            term: 'Execution-Time Binding',
            text: 'Delayed until run time; required whenever a process can move during execution. Logical (virtual) address (0..max) differs from physical address (R..R+max), translated live by the MMU via physical = logical + relocation_register (e.g., 346 + 14000 = 14346).',
          },
          {
            term: 'Dynamic Loading vs. Dynamic Linking (DLLs)',
            text: 'Dynamic loading defers loading rarely executed routines (e.g., error handlers) until called, needing no OS support. Dynamic linking postpones linking libraries (libc, DLLs) until execution, requires OS protection/sharing help, and lets one shared copy serve all processes with version checks.',
          },
        ],
      },
      {
        heading: '2. Contiguous Memory Allocation & Placement Strategies (§9.2)',
        paragraphs: [
          'Each process sits in one contiguous variable-sized partition; exiting processes leave holes that merge with adjacent free holes.',
        ],
        table: {
          headers: ['Strategy', 'Selection Rule', 'Trade-Off & Simulation Result'],
          rows: [
            ['First Fit', 'First hole big enough (scan from start or last position).', 'Fastest search; stops early. Performs as well as or better than Best Fit.'],
            ['Best Fit', 'Smallest hole big enough (full scan unless sorted by size).', 'Leaves smallest leftover sliver; creates many tiny unusable holes.'],
            ['Worst Fit', 'Largest available hole (full scan unless sorted).', 'Leaves largest leftover, yet performs worst in both time and utilization.'],
          ],
        },
        example: {
          title: 'OSC & Unit 5 Slide Example: Holes [100, 500, 200, 300, 600 KB] for [212, 417, 112, 426 KB]',
          text: 'First Fit: 212->500(288), 417->600(183), 112->288(176), 426->WAITS! Worst Fit: 212->600(388), 417->500(83), 112->388(276), 426->WAITS! Best Fit: 212->300(88), 417->500(83), 112->200(88), 426->600(174) — ONLY Best Fit places all four because it preserved the 600 KB hole.',
        },
      },
      {
        heading: '3. External vs. Internal Fragmentation & Compaction (§9.2.3)',
        bullets: [
          {
            term: 'External Fragmentation',
            text: 'Enough total free bytes exist to satisfy a request, but they are split into noncontiguous holes. By the 50-percent rule under First Fit, N allocated blocks yield 0.5N lost hole blocks—up to 1/3 of memory unusable.',
          },
          {
            term: 'Internal Fragmentation',
            text: 'Unused memory trapped INSIDE a fixed-size allocation unit (e.g., allocating an 18,464-byte hole to an 18,462-byte request rather than tracking a 2-byte hole).',
          },
          {
            term: 'Compaction vs. Paging',
            text: 'Compaction shuffles live processes together to coalesce holes—only possible with execution-time relocation and very expensive. Paging removes external fragmentation completely by letting physical frames be noncontiguous.',
          },
        ],
      },
    ],
    walkthroughTitle: 'Unit 5 Practice #1: Holes [300, 600, 350, 200, 750, 125] for [115, 500, 358, 200, 375 KB]',
    walkthroughSteps: [
      {
        tag: 'First Fit',
        line: '115->300(185), 500->600(100), 358->750(392), 200->350(150), 375->392(17)',
        why: 'All 5 placed! Notice 375 barely fits into the 392 KB remnant of the 750 KB hole.',
      },
      {
        tag: 'Best Fit',
        line: '115->125(10), 500->600(100), 358->750(392), 200->200(0), 375->392(17)',
        why: 'All 5 placed! Better preserves large unfragmented holes (300 KB and 350 KB remain untouched).',
        isAnswer: true,
      },
      {
        tag: 'Worst Fit',
        line: '115->750(635), 500->635(135), 358->600(242), 200->350(150), 375->WAITS (max remaining hole = 300 KB)',
        why: 'Splitting the largest 750 KB hole immediately on the tiny 115 KB request strands the final 375 KB process.',
      },
    ],
  },
  {
    id: 'mem-paging-tlb',
    number: 24,
    topic: 'ch9',
    title: 'Paging Hardware, TLB Effective Access Time & Shared Pages',
    source: 'OSC Ch. 9 (§9.3) · Unit 5 Part A Slides',
    summary:
      'Break logical addresses into page number p and offset d, eliminate TLB flush overhead using ASIDs, compute TLB Effective Access Time (EAT), and share reentrant code cleanly across processes.',
    sections: [
      {
        heading: '1. Paging Address Translation (§9.3.1)',
        paragraphs: [
          'Physical memory is divided into fixed-size frames and logical memory into same-sized pages (a power of 2, P = 2^n, typically 4 KB to 1 GB). Logical addresses become (p, d) where p indexes the per-process page table to yield frame f, giving physical address = f * P + d. Offset d never changes.',
        ],
        table: {
          headers: ['Quantity', 'Bit / Arithmetic Rule', 'Example: 32B Phys, P = 4B (m=4, n=2)'],
          rows: [
            ['Page number p', 'High (m − n) bits = addr ÷ P (integer division)', 'Logical 13 -> p = 13 ÷ 4 = 3'],
            ['Page offset d', 'Low n bits = addr mod P', 'Logical 13 -> d = 13 mod 4 = 1'],
            ['Physical addr', 'Replace p with frame f (physical = f × P + d)', 'Page 3 -> Frame 2 => 2 × 4 + 1 = 9'],
            ['Fragmentation', 'Zero external fragmentation; last-page internal only', 'Average internal loss = ½ page per process'],
          ],
        },
      },
      {
        heading: '2. Frame Table, PTBR, TLB & ASIDs (§9.3.2)',
        bullets: [
          {
            term: 'System Frame Table vs. PTBR',
            text: 'The OS maintains one system-wide frame table tracking whether each frame is free or which <process, page> holds it. Each process’s page table lives in memory, pointed to by the Page-Table Base Register (PTBR)—requiring two memory accesses (page table + data) without a cache.',
          },
          {
            term: 'Translation Look-Aside Buffer (TLB)',
            text: 'A small (32–1,024 entries), fast associative cache storing (p -> f) pairs checked in parallel inside the CPU pipeline. TLB hit = 1 memory access; TLB miss = page-table walk + memory access + insert.',
          },
          {
            term: 'Address-Space Identifiers (ASIDs)',
            text: 'Tagging TLB entries with an ASID protects process isolation AND lets multiple processes coexist in the TLB. Without ASIDs, every context switch must flush the entire TLB.',
          },
          {
            term: 'Effective Access Time (EAT)',
            text: 'With 1-access hit cost ma (e.g., 10 ns) and miss cost 2×ma (20 ns): EAT = α × ma + (1 − α) × 2ma. With 10 ns memory: 80% hit -> 12 ns (20% slower); 95% -> 10.5 ns; 99% -> 10.1 ns (1% slower).',
          },
        ],
      },
      {
        heading: '3. Protection, PTLR & Shared Reentrant Code (§9.3.3–9.3.4)',
        bullets: [
          {
            term: 'Protection & Valid-Invalid Bits',
            text: 'Page-table entries store r/w/x bits (writing to read-only traps) and a valid-invalid (v/i) bit flagging pages outside the process’s legal logical space. Page-Table Length Register (PTLR) saves memory by bounding table size without allocating trailing invalid entries.',
          },
          {
            term: 'Shared Reentrant Code (libc)',
            text: 'Reentrant (non-self-modifying, OS-enforced read-only) pages allow multiple processes’ page tables to point to the exact same physical frames (e.g., 40 processes sharing 2 MB libc use 2 MB total instead of 80 MB).',
          },
        ],
      },
    ],
    walkthroughTitle: 'Unit 5 Practice #2 & #3: Address Split (1-KB Pages) & 95% TLB EAT',
    walkthroughSteps: [
      {
        tag: 'Given P = 1 KB',
        line: 'P = 1,024 bytes (n = 10 offset bits). Logical addresses: 3085 and 42095.',
        why: 'Divide decimal address by 1,024 for p; take remainder for d.',
      },
      {
        tag: 'Address 3085',
        line: '3085 ÷ 1024 = 3 (since 3 × 1024 = 3072), remainder 3085 − 3072 = 13 -> (p = 3, d = 13)',
        why: 'Page 3, byte offset 13.',
      },
      {
        tag: 'Address 42095',
        line: '42095 ÷ 1024 = 41 (since 41 × 1024 = 41,984), remainder 42095 − 41984 = 111 -> (p = 41, d = 111)',
        why: 'Page 41, byte offset 111.',
      },
      {
        tag: '95% TLB EAT',
        line: 'EAT = 0.95 × 10 ns + 0.05 × (10 + 10) ns = 9.5 + 1.0 = 10.5 ns (only 5% slowdown)',
        why: 'With TLB hit lookup at ~0 ns (part of pipeline) and ma = 10 ns, only the 5% miss penalty adds a second 10 ns read.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'mem-tables-swap',
    number: 25,
    topic: 'ch9',
    title: 'Page-Table Structures, Swapping & Mobile Reclamation',
    source: 'OSC Ch. 9 (§9.4–9.7)',
    summary:
      'Solve huge 32/64-bit page-table footprints using hierarchical, hashed/clustered, and inverted page tables, trace x86-64/ARMv8 levels, and compare desktop swapping vs. mobile non-swap reclamation.',
    sections: [
      {
        heading: '1. Why Flat Page Tables Explode in Size (§9.4)',
        paragraphs: [
          'A 32-bit address space with 4-KB pages has 2^20 (>1M) entries = 4 MB per process—too big to allocate contiguously. For 64-bit spaces, a 2-level table still requires 2^52 entries (42+10+12 split => 2^44-byte outer table), and even 3 levels leaves a 16-GB outer table.',
        ],
        table: {
          headers: ['Page-Table Structure', 'Core Design', 'Pros & Trade-Offs'],
          rows: [
            ['Hierarchical (Multi-Level)', 'Page the page table itself (32-bit: 10+10+12; x86-64/ARMv8: 48-bit virtual, 4 levels 9+9+9+9+12).', 'Saves contiguous RAM by allocating only used branches; misses require up to 4+ memory walks.'],
            ['Hashed / Clustered', 'Hash virtual p to linked chain of (p, frame, next) nodes; Clustered holds ~16 consecutive pages/entry.', 'Excellent for sparse 64-bit spaces; clustered cuts hash chain length.'],
            ['Inverted Page Table', 'One global table indexed by physical frame <pid, page>: size scales with RAM, not virtual space!', 'Tiny table memory, but slow O(RAM) lookup (needs hash table) and breaks multi-mapping shared memory (<i,d> holds one virtual owner).'],
          ],
        },
        callout: {
          kind: 'info',
          label: 'Architectures at a Glance (§9.6–9.7)',
          text: 'IA-32 combines segmentation (LDT/GDT) + 2-level paging (4 KB/4 MB, PAE expands 32->36-bit physical). x86-64 uses 4-level paging on 48-bit virtual -> 52-bit physical. ARMv8 supports 4 KB, 16 KB, and 64 KB translation granules with micro/main TLBs and TTBR.',
        },
      },
      {
        heading: '2. Swapping & Mobile Memory Management (§9.5)',
        bullets: [
          {
            term: 'Standard Swapping vs. Paging',
            text: 'Moving entire processes (including all per-thread data) to backing store is prohibitively slow today; modern OSs (Linux/Windows) page out/in individual pages instead.',
          },
          {
            term: 'Why iOS & Android Disallow Flash Swapping',
            text: 'Mobile devices use constrained flash storage with limited write endurance (erase-cycle wear) and lower main-memory-to-flash throughput.',
          },
          {
            term: 'Mobile Alternatives',
            text: 'Apple iOS asks apps to voluntarily free memory and discards clean read-only code (reloaded on demand), killing non-compliant apps without touching dirty stacks unless terminated. Android saves application state to flash before terminating processes.',
          },
        ],
      },
    ],
    walkthroughTitle: 'Comparing Conventional vs. Inverted Table Size (OSC Ex. 9.10)',
    walkthroughSteps: [
      {
        tag: 'Given System',
        line: '32-bit logical address, 4-KB page size (2^12 bytes), 512 MB physical memory (2^29 bytes).',
        why: 'Note that conventional tables scale with logical address space per process; inverted tables scale with physical frames globally.',
      },
      {
        tag: 'Conventional Entries',
        line: '2^32 / 2^12 = 2^20 = 1,048,576 entries PER process.',
        why: 'Every process gets one entry per virtual page in its 4-GB virtual space.',
      },
      {
        tag: 'Inverted Entries',
        line: '512 MB / 4 KB = 2^29 / 2^12 = 2^17 = 131,072 entries TOTAL system-wide.',
        why: 'One global entry per physical frame (<pid, p>), saving 8x per process and avoiding per-process growth—at the cost of needing hashing and losing multi-alias shared frames.',
        isAnswer: true,
      },
    ],
  },
];
