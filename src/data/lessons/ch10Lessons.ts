import { LessonItem } from '../../types/exam';

export const ch10Lessons: LessonItem[] = [
  {
    id: 'vm-demand-cow',
    number: 26,
    topic: 'ch10',
    title: 'Virtual Memory, Demand Paging & Copy-on-Write',
    source: 'OSC Ch. 10 (§10.1–10.3) · Unit 5 Part B Slides',
    summary:
      'Separate logical address spaces from physical RAM via demand paging, trace the 6-step page-fault sequence, calculate Demand Paging EAT, and optimize fork() with Copy-on-Write.',
    sections: [
      {
        heading: '1. Why Virtual Memory? (§10.1)',
        paragraphs: [
          'Programs rarely execute all error-handling code, oversized array allocations, or unused library routines at once. Virtual memory lets programs execute when only partially loaded, lifting the ceiling of physical RAM size.',
        ],
        bullets: [
          {
            term: 'Sparse Address Spaces',
            text: 'Heap grows upward while Stack grows downward across a huge unused virtual hole; physical frames are only allocated when those middle addresses are actually referenced.',
          },
          {
            term: 'System Benefits',
            text: 'Enables programs larger than RAM, raises multiprogramming degree (less RAM per process), cuts initial load/swap I/O, and simplifies sharing libraries, IPC shared memory, and fast fork().',
          },
        ],
      },
      {
        heading: '2. Demand Paging & The 6-Step Page-Fault Sequence (§10.2.1)',
        paragraphs: [
          'Instead of swapping an entire process in beforehand, demand paging (a lazy pager) loads a page only when referenced. In the page table, valid (v) now means legal AND in memory; invalid (i) means either illegal OR valid on backing store. Pure demand paging starts a process with zero pages in RAM—practical because of locality of reference.',
        ],
        table: {
          headers: ['Step', 'Action in Hardware / OS', 'Key Detail'],
          rows: [
            ['1. Reference', 'Instruction accesses a page marked invalid (i).', 'Triggers memory-management hardware check.'],
            ['2. Trap', 'Hardware traps to the OS page-fault handler.', 'OS checks internal PCB table: illegal address -> abort; valid -> continue.'],
            ['3. Locate', 'Find desired page on backing store (swap or executable file).', 'Anonymous memory (heap/stack) uses swap; clean code reloads from binary.'],
            ['4. Bring In', 'Allocate a free frame and schedule disk read into it.', 'Free-frame list often uses zero-fill-on-demand to erase prior process bytes.'],
            ['5. Reset', 'Update internal & hardware page table: set frame f and bit v.', 'Now translated normally by the MMU.'],
            ['6. Restart', 'Re-execute the interrupted instruction.', 'Instruction must be restartable (e.g., overlapping IBM MVC or ADD A,B->C must not corrupt operands).'],
          ],
        },
      },
      {
        heading: '3. Demand Paging EAT & Copy-on-Write (§10.2.3, §10.3)',
        bullets: [
          {
            term: 'Effective Access Time (EAT)',
            text: 'With memory access time ma and page-fault probability p (0 <= p <= 1): EAT = (1 − p) × ma + p × page_fault_time. A page fault incurs three major components: interrupt/state service, reading the page (~8 ms = 3 ms latency + 5 ms seek + 0.05 ms transfer), and restarting the process.',
          },
          {
            term: '40x Slowdown vs. 10% Degradation Target',
            text: 'For ma = 200 ns and page-fault service = 8 ms (8,000,000 ns): EAT = 200 + 7,999,800 × p. At p = 0.001 (1 fault per 1,000 accesses), EAT jumps to 8.2 µs (40× slower!). Keeping slowdown under 10% (EAT <= 220 ns) requires p < 0.0000025—fewer than 1 fault in 399,990 accesses.',
          },
          {
            term: 'Copy-on-Write (CoW) & vfork()',
            text: 'During fork(), parent and child initially share identical physical frames marked read-only CoW. Only when either process writes to a shared page does the kernel allocate a duplicate frame for the writer. By contrast, vfork() suspends the parent and lets the child directly share parent pages without CoW until exec().',
          },
        ],
      },
    ],
    walkthroughTitle: 'Solved Example: Demand Paging EAT Budget (Unit 5 Slide 17)',
    walkthroughSteps: [
      {
        tag: 'Given Parameters',
        line: 'ma = 200 ns, page-fault service time = 8 ms = 8,000,000 ns.',
        why: 'Convert milliseconds to nanoseconds so both terms share the same unit.',
      },
      {
        tag: 'EAT at p = 0.001',
        line: 'EAT = (1 − 0.001) × 200 + 0.001 × 8,000,000 = 199.8 + 8,000 = 8,199.8 ns ≈ 8.2 µs',
        why: '8,200 ns / 200 ns = 41× (40× slower than unpaged RAM). Only 0.1% faulting completely dominates performance.',
      },
      {
        tag: 'Max p for ≤10% Loss',
        line: '220 ≥ 200 + 7,999,800 × p => 20 ≥ 7,999,800 × p => p ≤ 20 / 7,999,800 ≈ 0.0000025',
        why: 'At most 1 page fault per 399,990 memory accesses is tolerable to stay within 10% overhead.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'vm-replacement',
    number: 27,
    topic: 'ch10',
    title: 'Page Replacement, Belady’s Anomaly & LRU/Clock Policies',
    source: 'OSC Ch. 10 (§10.4) · Unit 5 Part B Slides',
    summary:
      'Cut victim I/O with the dirty bit, trace FIFO, OPT, and LRU on standard reference strings, explain Belady’s anomaly via stack inclusion, and evaluate Clock, Enhanced Second-Chance, and Page Buffering.',
    sections: [
      {
        heading: '1. Page Replacement & The Modify (Dirty) Bit (§10.4.1)',
        paragraphs: [
          'When all frames are occupied, the OS runs a page-replacement algorithm to pick a victim frame, changes its page-table entry to invalid (i), frees the frame, reads in the desired page, updates the page table, and restarts the instruction.',
        ],
        bullets: [
          {
            term: 'Modify (Dirty) Bit Optimization',
            text: 'Set by hardware whenever any word in a page is written. If the victim page is clean (dirty = 0), it still matches the copy on disk and need not be written back—halving page-fault disk I/O.',
          },
          {
            term: 'Frame-Allocation vs. Replacement',
            text: 'Virtual memory solves two orthogonal problems: frame-allocation determines how many frames each process gets, while page-replacement decides which frame to evict.',
          },
        ],
      },
      {
        heading: '2. Comparing FIFO, OPT & LRU + Belady’s Anomaly (§10.4.2–10.4.4)',
        table: {
          headers: ['Algorithm', 'Eviction Rule', 'OSC Ref String (3 fr)', 'Practice #4 (3 fr)', 'Stack / Belady?'],
          rows: [
            ['FIFO', 'Oldest loaded page in memory (FIFO queue).', '15 faults', '16 faults', 'Not a stack algo -> CAN suffer Belady’s anomaly!'],
            ['OPT / MIN', 'Page unused for the longest time in the future.', '9 faults (minimum)', '11 faults', 'Stack algorithm -> immune to Belady; impossible online (benchmark).'],
            ['LRU', 'Page unused for the longest time in the past.', '12 faults', '15 faults', 'Stack algorithm -> immune; needs counters or 6-pointer stack updates.'],
          ],
        },
        example: {
          title: 'Belady’s Anomaly Reference String: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5',
          text: 'Under FIFO replacement, giving the process MORE RAM actually hurts: 3 frames produce 9 page faults, whereas 4 frames produce 10 page faults! Stack algorithms (OPT, LRU) guarantee the m-frame set is always a subset of the (m+1)-frame set, proving faults never increase when adding frames.',
        },
      },
      {
        heading: '3. LRU Approximations, Counting & Page Buffering (§10.4.5–10.4.8)',
        bullets: [
          {
            term: 'Exact LRU Hardware',
            text: 'Counter approach stores a logical clock in every PTE (costly page-table search to find minimum). Stack approach maintains a doubly-linked list of page numbers (requires changing up to 6 pointers per memory reference without hardware acceleration).',
          },
          {
            term: 'Reference-Bit Shift & Second-Chance (Clock)',
            text: 'Software shifts the hardware reference bit into an 8-bit history byte periodically, or arranges pages in a circular queue with a clock hand: if ref = 1, clear to 0 and advance; if ref = 0, replace it (degenerates to FIFO if all bits are 1).',
          },
          {
            term: 'Enhanced Second-Chance (ref, modify)',
            text: 'Evaluates 4 ordered victim classes: (0,0) neither recently used nor dirty [best victim] < (0,1) not recently used, dirty [needs writeout] < (1,0) recently used, clean < (1,1) recently used, dirty [worst victim; may scan circular queue multiple passes].',
          },
          {
            term: 'Counting (LFU/MFU) & Page Buffering',
            text: 'LFU/MFU track access counts (rarely matches OPT well). Practical systems keep a free-frame pool so faulting processes restart BEFORE the dirty victim writes out, and keep evicted pages cached in the free pool for cheap soft reclaim before reuse.',
          },
        ],
      },
    ],
    walkthroughTitle: 'Unit 5 Practice #4: Trace FIFO, OPT & LRU on 1,2,3,4,2,1,5,6,2,1,2,3,7,6,3,2,1,2,3,6 (3 Frames)',
    walkthroughSteps: [
      {
        tag: 'FIFO (16 Faults)',
        line: 'Queue hits only on 2@step5, 2@step11, 3@step15, 2@step18 (4 hits out of 20 refs -> 16 faults).',
        why: 'Even pages accessed very recently get evicted purely because they entered early.',
      },
      {
        tag: 'LRU (15 Faults)',
        line: 'MRU reordering hits on 2@step5, 2@step11, 3@step15, 2@step18, 3@step19 (5 hits -> 15 faults).',
        why: 'Better than FIFO on the final cluster, but struggles on the mid-stream working set 1,2,5,6.',
      },
      {
        tag: 'OPT (11 Faults)',
        line: 'Hits at 2, 1, 2, 1, 2, 6, 3, 2, 3 (9 hits -> 11 faults). E.g. on 4, evict 3 (used at step12); on 5 & 6, evict 4 then 5.',
        why: 'Future lookahead protects heavily reused pages across long gaps.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'vm-alloc-thrash',
    number: 28,
    topic: 'ch10',
    title: 'Frame Allocation, Thrashing, Kernel Slabs & TLB Reach',
    source: 'OSC Ch. 10 (§10.5–10.10) · Unit 5 Part B Slides',
    summary:
      'Size frame budgets with equal/proportional rules and global/local scope, prevent thrashing using Working-Set and PFF control, allocate kernel objects with Buddy/Slab allocators, and optimize row-major locality.',
    sections: [
      {
        heading: '1. Allocation of Frames, Reapers & OOM (§10.5)',
        paragraphs: [
          'Every process has an architectural minimum number of frames defined by the worst-case number of distinct pages a single instruction can touch (e.g., an instruction crossing a page boundary with indirect operands).',
        ],
        bullets: [
          {
            term: 'Equal vs. Proportional Allocation',
            text: 'Equal gives m / n frames (e.g., 93 frames across 5 processes = 18 each, leaving 3 free). Proportional assigns a_i = floor((s_i / S) × m): splitting 62 frames between a 10-page and a 127-page process gives 4 and 57 frames (priority-weighted variants also exist).',
          },
          {
            term: 'Global vs. Local Replacement',
            text: 'Global allows a process to steal frames from any other process (higher overall throughput, used by Linux/Windows/Solaris, though one process’s fault rate depends on others). Local restricts eviction to a process’s own frames (predictable performance, can underuse free frames).',
          },
          {
            term: 'Kernel Reapers, OOM Killer & NUMA',
            text: 'When free frames dip below a minimum watermark, a kernel reaper (e.g., Linux kswapd) evicts pages until reaching a maximum threshold; if critically exhausted, Linux’s OOM killer terminates highest oom_score processes. On NUMA hardware, allocators allocate frames on the same board as the executing CPU.',
          },
        ],
      },
      {
        heading: '2. Thrashing, Working Sets & Page-Fault Frequency (§10.6–10.7)',
        paragraphs: [
          'If a process lacks enough frames for its active locality, it faults immediately, evicts a page it needs again moments later, and spends more time paging than executing—a state called thrashing.',
        ],
        bullets: [
          {
            term: 'The Thrashing Feedback Loop',
            text: 'Processes page-fault -> wait in paging device queue -> CPU utilization drops -> naive medium-term scheduler admits MORE processes -> per-process frame count shrinks -> fault rate explodes and CPU utilization collapses near zero.',
          },
          {
            term: 'Working-Set Model (Denning)',
            text: 'Working set WS(t, Δ) is the set of distinct pages referenced in the most recent Δ references. Total demand D = Σ WSS_i. If D > available frames m, thrashing occurs; the OS suspends a process and swaps out its frames until D ≤ m.',
          },
          {
            term: 'Page-Fault Frequency (PFF) & Compression',
            text: 'Direct closed-loop control: if a process’s fault rate exceeds an upper bound, allocate it another frame; if it drops below a lower bound, reclaim a frame. Mobile OSs (and macOS/Windows) also compress inactive frames in RAM instead of writing to slow swap.',
          },
        ],
      },
      {
        heading: '3. Kernel Memory, TLB Reach, Program Structure & I/O Pinning (§10.8–10.9)',
        table: {
          headers: ['Kernel / VM Mechanism', 'How It Works', 'Key Trade-Off / Metric'],
          rows: [
            ['Buddy System Allocator', 'Splits a power-of-2 physical chunk in half into "buddies"; coalesces free adjacent buddies back upward.', 'Fast coalescing & physically contiguous DMA pages, but rounding to 2^k wastes up to ~50% internal fragmentation.'],
            ['Slab Allocator (SLAB/SLUB)', 'Groups contiguous pages into slabs per kernel object cache (PCBs, mutexes, inodes); pre-initializes objects.', 'Zero internal fragmentation and instant allocation of constructed objects (states: full, empty, partial).'],
            ['Prepaging & TLB Reach', 'Loads predicted working-set pages upfront (cost vs wasted I/O of s*(1−α)). TLB Reach = entries × page_size.', 'Supporting multiple page sizes (huge pages) grows TLB reach without enlarging expensive associative TLB silicon.'],
            ['Row- vs Column-Major & Pinning', 'Row-major C loop on int data[128][128] (128×4KB array): 128 page faults vs 16,384 faults column-major!', 'Also use I/O interlock (pinning) to lock active DMA buffers in frames so replacement cannot evict them mid-transfer.'],
          ],
        },
      },
    ],
    walkthroughTitle: 'Solved Diagnostic: Program Structure Locality (OSC §10.9.5)',
    walkthroughSteps: [
      {
        tag: 'Array & Page Layout',
        line: 'Page size = 4 KB (1,024 ints). int data[128][128] spans 128 rows × 128 cols; each row takes 128 ints, so 8 rows fit? Wait: OSC assumes 512B/word or 1 row = 1 page (128×128 with 128-word pages).',
        why: 'Specifically in OSC §10.9.5 (4KB page, each row spans 128 ints or conceptual 1-row-per-page with 128 frames? Wait: exact OSC formula: int data[128][128] assigned 1 frame -> Wait: row-major assigns 1 page per row -> 128 total pages accessed once each!).',
      },
      {
        tag: 'Column-Major Loop',
        line: 'for (j=0; j<128; j++) for (i=0; i<128; i++) data[i][j] = 0; -> if OS allocates fewer than 128 frames (e.g., 1 frame): every i step hits a new row page = 128 × 128 = 16,384 faults!',
        why: 'Stride jumps across all 128 pages before touching the second element of the first page.',
      },
      {
        tag: 'Row-Major Fix',
        line: 'for (i=0; i<128; i++) for (j=0; j<128; j++) data[i][j] = 0; -> accesses all 128 elements in a row sequentially -> only 128 page faults!',
        why: 'Matching loop traversal order to C row-major memory layout cuts page faults by 128×.',
        isAnswer: true,
      },
    ],
  },
];
