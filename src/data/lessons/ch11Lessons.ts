import { LessonItem } from '../../types/exam';

export const ch11Lessons: LessonItem[] = [
  {
    id: 'storage-hw-geom',
    number: 29,
    topic: 'ch11',
    title: 'HDD Mechanics, NVM/SSD Controllers & LBA Mapping',
    source: 'OSC Ch. 11 (§11.1) · Unit 5 Part C Slides',
    summary:
      'Contrast mechanical HDD platters, tracks, cylinders, and seek/rotational latency against flash NAND SSDs with FTL, garbage collection, over-provisioning, wear leveling, and write amplification.',
    sections: [
      {
        heading: '1. Hard Disk Drives (HDD) Geometry & Timing (§11.1.1)',
        paragraphs: [
          'An HDD stores bits magnetically across flat spinning platters (typically 5,400, 7,200, 10,000, or 15,000 RPM). A read-write head flies microns above each surface on an air/helium cushion, moving in unison via the disk arm.',
        ],
        bullets: [
          {
            term: 'Tracks, Sectors & Cylinders',
            text: 'Each platter surface is partitioned into concentric circular tracks subdivided into fixed-size sectors (historically 512 B, modern drives 4 KB)—the smallest unit of transfer. All tracks under a given arm position form one cylinder.',
          },
          {
            term: 'Positioning (Random-Access) Time',
            text: 'Total positioning time = seek time (moving the disk arm mechanically to the target cylinder) + rotational latency (waiting for the platter to spin the target sector under the head). Both measure in milliseconds; effective transfer rate to the OS is always lower than raw head bit rate.',
          },
          {
            term: 'Head Crash & Hot-Swap',
            text: 'If a head touches the platter surface, magnetic material is scratched away (head crash)—irreparable data loss unless RAID/backed up. Controller DRAM caches improve throughput.',
          },
        ],
      },
      {
        heading: '2. Nonvolatile Memory (NVM / SSD) & Controller Algorithms (§11.1.2)',
        paragraphs: [
          'Flash NAND semiconductor drives (SSDs, eMMC, USB flash) have zero moving parts, slashing random latency and power draw while delivering hundreds of thousands of IOPS (vs. hundreds of IOPS on HDDs). However, NAND imposes strict physical rules.',
        ],
        table: {
          headers: ['NAND Flash Property / Algorithm', 'Why It Exists', 'Operational Impact'],
          rows: [
            ['Page Read/Write vs. Block Erase', 'Reads are fastest; writes are in pages, but NAND cells CANNOT be overwritten without erasing an entire multi-page block first.', 'Slow block erases plus stale invalid pages left behind whenever files update.'],
            ['Flash Translation Layer (FTL)', 'Controller map translating logical block addresses (LBAs) to valid physical chip/block/page tuples and tracking erasable blocks.', 'Hides NAND physics so the OS just reads/writes 1D LBAs.'],
            ['Garbage Collection & Over-Provisioning', 'Copies valid pages out of mixed blocks so whole blocks can be erased; sets aside ~20% free over-provisioned space.', 'Ensures writes always find clean pages even when the logical drive looks full.'],
            ['Wear Leveling & DWPD', 'Flash cells fail after ~100,000 program-erase cycles; spreads erases across less-worn blocks.', 'Lifespan measured in Drive Writes Per Day (DWPD); old/full SSDs suffer write amplification (extra internal I/Os per write).'],
          ],
        },
      },
      {
        heading: '3. RAM Drives, Interconnects & LBA Mapping (§11.1.3–11.1.5)',
        bullets: [
          {
            term: 'Volatile RAM Drives & Magnetic Tape',
            text: 'RAM drives (Linux /dev/ram, tmpfs, initrd) carve DRAM into an ultra-fast temporary block/FS device that disappears on power-off. Tape (LTO-6, multi-TB archival/backup) delivers HDD-like streaming speeds once spooled, but random seeks take minutes (~1,000× slower than HDD).',
          },
          {
            term: 'Buses & NVMe Direct PCIe',
            text: 'Host-bus adapters (HBAs) talk to device controllers over SATA, SAS, USB, or Fibre Channel (FC). Because SATA throttles fast flash, NVMe plugs NVM drives directly onto the system PCIe bus for dramatically lower latency.',
          },
          {
            term: 'CLV (CD/DVD) vs. CAV (HDD) & LBA',
            text: 'The OS views every drive as a 1D array of Logical Block Addresses (LBAs). Optical CDs/DVDs use Constant Linear Velocity (CLV)—uniform bit density with ~40% more sectors on outer tracks and variable RPM—whereas HDDs use Constant Angular Velocity (CAV) at fixed RPM.',
          },
        ],
      },
    ],
    walkthroughTitle: 'Comparing HDD vs. NVM Random Access & Wear Math',
    walkthroughSteps: [
      {
        tag: 'Random vs. Sequential',
        line: 'HDD: ~hundreds of IOPS (dominated by ms seek + rotation); SSD: ~hundreds of thousands of IOPS.',
        why: 'No arm seek or platter spin makes random small reads orders of magnitude faster on SSDs.',
      },
      {
        tag: 'SSD Endurance (DWPD)',
        line: '1 TB NAND drive rated at 5 DWPD tolerates 5 TB written per day throughout its warranty period.',
        why: 'Over-provisioning (~20%) and wear leveling keep erase cycles below the ~100,000-cycle NAND wearout threshold.',
      },
      {
        tag: 'Write Amplification',
        line: '1 logical OS write on a full SSD triggers page read(s) + valid copy write(s) + block erase + target write.',
        why: 'Informing the SSD when files delete (TRIM/discard) avoids copying dead invalid pages during garbage collection.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'storage-sched',
    number: 30,
    topic: 'ch11',
    title: 'HDD Disk Scheduling (FCFS, SCAN, C-SCAN) & NVM Scheduling',
    source: 'OSC Ch. 11 (§11.2–11.3) · Unit 5 Part C Slides',
    summary:
      'Compute total cylinder head movement for FCFS, SCAN (Elevator), and C-SCAN, compare Linux Deadline, CFQ, and NOOP I/O schedulers, and explain why NVM devices favor simple FCFS with write merging.',
    sections: [
      {
        heading: '1. HDD Scheduling Algorithms on Cylinders 0–199 (§11.2)',
        paragraphs: [
          'Although modern drives translate LBAs internally, ascending LBAs correlate closely with physical proximity, so ordering queued requests minimizes wild arm swings and boosts effective bandwidth.',
        ],
        table: {
          headers: ['Algorithm', 'Head Movement Rule', 'Strength & Weakness', 'OSC Ex. (Start 53)'],
          rows: [
            ['FCFS (FIFO)', 'Serve strictly in arrival order: 53->98->183->37->122->14->124->65->67.', 'Intrinsically fair, zero starvation, but wild swings (122->14->124) waste time.', '640 cylinders'],
            ['SCAN (Elevator)', 'Sweep end-to-end (toward 0 first: 53->37->14->0->65->67->98->122->124->183).', 'High throughput under heavy load; requests just behind head wait a full sweep.', '236 cylinders'],
            ['C-SCAN', 'Sweep one way (53->...->183->199), quick return 199->0 unserviced, then 0->14->37.', 'Treats cylinders as a circular ring for uniform wait times across all tracks.', '382 cyl (183 service-only)'],
          ],
        },
        callout: {
          kind: 'warn',
          label: 'Single-Request Edge Case',
          text: 'If the disk queue typically holds only ONE pending request at a time, FCFS, SCAN, and C-SCAN all perform identically—because there is only one cylinder choice available.',
        },
      },
      {
        heading: '2. Linux I/O Schedulers & NVM Scheduling (§11.2.4, §11.3)',
        bullets: [
          {
            term: 'Linux Deadline Scheduler',
            text: 'Maintains FOUR queues (2 Read + 2 Write: each pair has an LBA-sorted C-SCAN batch queue and an FCFS queue). Prioritizes reads (since apps block on reads), and promotes any FCFS request older than 500 ms to prevent starvation.',
          },
          {
            term: 'CFQ & NOOP Schedulers',
            text: 'CFQ (Completely Fair Queueing) uses 3 LBA-sorted priority queues (Real-Time, Best-Effort, Idle) and anticipates sequential per-process bursts. NOOP uses plain FCFS plus adjacent-request merging—ideal for CPU-bound systems on fast SSD/NVM storage.',
          },
          {
            term: 'Why NVM / SSDs Avoid SCAN',
            text: 'Without a physical arm or spinning platter, read latency is uniform across all LBAs. Many SSD schedulers serve reads strictly in FCFS order and merge only adjacent writes to reduce slow block erases.',
          },
        ],
      },
    ],
    walkthroughTitle: 'Unit 5 Practice #5: Recompute SCAN Moving Toward 199 First',
    walkthroughSteps: [
      {
        tag: 'Setup',
        line: 'Cylinders 0–199, Head starts at 53 moving toward 199. Queue: 98, 183, 37, 122, 14, 124, 65, 67.',
        why: 'Note that textbook SCAN goes all the way to the disk boundary (199) before reversing direction.',
      },
      {
        tag: 'Upward Sweep (53 -> 199)',
        line: '53 -> 65 -> 67 -> 98 -> 122 -> 124 -> 183 -> 199. Distance = 199 − 53 = 146 cylinders.',
        why: 'All requests ≥ 53 are served in ascending cylinder order before touching end 199.',
      },
      {
        tag: 'Downward Return (199 -> 14)',
        line: '199 -> 37 -> 14. Distance = 199 − 14 = 185 cylinders. Total = 146 + 185 = 331 cylinders.',
        why: 'Wait! Notice 14 < 37, so after reversing at 199 it stops at 37 then 14 (no need to go to 0 once 14 is the last request). Total = 331 cylinders.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'storage-mgmt',
    number: 31,
    topic: 'ch11',
    title: 'ECC, Formatting, Boot Blocks, Bad Blocks & Swap Space',
    source: 'OSC Ch. 11 (§11.4–11.6)',
    summary:
      'Contrast error detection (parity, CRC) vs. ECC soft/hard errors, sequence physical formatting, partitioning, volumes, and booting, repair bad blocks via sparing or slipping, and manage swap space.',
    sections: [
      {
        heading: '1. Error Detection vs. Correction & Storage Initialization (§11.4–11.5.1)',
        bullets: [
          {
            term: 'Parity / Checksums / CRC vs. ECC',
            text: 'XOR parity bits (1 extra bit per byte) catch all single-bit flips but miss double-bit flips; CRCs use hash functions for multi-bit detection. Error-Correcting Codes (per-sector HDD / per-page SSD) both detect and repair small corruptions (soft error) and flag unfixable corruption (hard error).',
          },
          {
            term: 'Low-Level (Physical) Formatting',
            text: 'Usually done at the factory: writes sector/page structures (header, data area, ECC trailer) and initializes controller LBA maps and NVM FTLs. Larger sectors (4 KB vs 512 B) cut header/trailer overhead, leaving more user space.',
          },
          {
            term: 'OS Preparation (3 Steps)',
            text: '(1) Partitioning (fdisk writes partition tables; /dev entries + /etc/fstab). (2) Volume management (implicit inside a partition, or multi-disk via Linux lvm2 / ZFS pools). (3) Logical formatting (writing empty filesystem structures and grouping blocks into sequential clusters).',
          },
          {
            term: 'Raw I/O & O_DIRECT',
            text: 'Databases use raw partitions (or Linux open(..., O_DIRECT)) to bypass OS buffer caching, file locking, and metadata overhead so they manage block placement directly.',
          },
        ],
      },
      {
        heading: '2. Boot Blocks, Bad Blocks & Swap Space (§11.5.2–11.6)',
        table: {
          headers: ['OS Storage Service', 'Mechanism', 'Key Details'],
          rows: [
            ['Bootstrap & Boot Block', 'Motherboard NVM firmware loads small bootstrap -> reads fixed disk boot blocks (Linux grub2) or Windows MBR (boot code + partition table -> active boot sector).', 'Enables full OS loading from any non-fixed filesystem path without preloaded OS drivers.'],
            ['Bad-Block Handling', 'Manual (badblocks flags clusters) vs. Controller Sector Sparing (remaps bad LBA to spare sector on SAME cylinder) vs. Sector Slipping (shifts sectors 18..202 down one slot).', 'Same-cylinder sparing prevents wild seek penalties; NVM simply marks bad pages offline or draws from over-provisioning.'],
            ['Swap-Space Location', 'File inside existing filesystem (flexible to resize) vs. Dedicated raw partition (fast, avoids FS lookup/internal frag trade-off acceptable because swap is short-lived).', 'Always safer to overestimate swap; Solaris/Linux swap only anonymous memory (stack/heap/uninitialized data).'],
            ['Linux Swap Map', 'Swap area divided into 4-KB page slots; an integer counter array tracks per-slot mappings (0 = free; >0 = active share count, e.g., 3 shared processes).', 'Solaris/Linux allocate swap slots lazily only on pageout rather than eagerly at virtual page creation.'],
          ],
        },
      },
    ],
    walkthroughTitle: 'Trace: Sector Sparing vs. Sector Slipping (OSC §11.5.3)',
    walkthroughSteps: [
      {
        tag: 'Bad Sector Detected',
        line: 'OS reads logical block 17 -> controller computes ECC mismatch -> reports soft error & triggers remap.',
        why: 'Controller copies recoverable soft-error data before retiring sector 17.',
      },
      {
        tag: 'Sector Sparing (Forwarding)',
        line: 'Controller remaps logical block 17 to a hidden spare sector on the SAME cylinder (or spare cylinder).',
        why: 'Zero shifting needed; keeping spares on the same cylinder preserves OS LBA scheduling locality.',
      },
      {
        tag: 'Sector Slipping',
        line: 'If next free spare follows 202: copy 202->spare, 201->202, ..., 18->19, freeing slot 18 for logical 17.',
        why: 'Preserves strictly monotonic physical sector ordering on sequential sweeps.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'storage-attach-raid',
    number: 32,
    topic: 'ch11',
    title: 'Storage Attachment, RAID Levels, ZFS Pools & Object Stores',
    source: 'OSC Ch. 11 (§11.7–11.8) · Unit 5 Part C Slides',
    summary:
      'Compare Host-Attached, NAS (NFS/CIFS/iSCSI), SAN, and Cloud storage, analyze RAID 0/1/4/5/6 and 0+1 vs. 1+0 reliability/MTTDL/RMW parity overhead, and explain ZFS checksum trees and object storage.',
    sections: [
      {
        heading: '1. Host-Attached, NAS, Cloud & SAN (§11.7)',
        table: {
          headers: ['Attachment Model', 'Protocols & Interconnect', 'Where It Fits Best'],
          rows: [
            ['Host-Attached', 'Local SATA, USB, Thunderbolt, or Fibre Channel (FC) directed to bus/LUN.', 'Single workstation or direct server storage.'],
            ['NAS (Network-Attached)', 'LAN/IP RPCs: NFS (UNIX), CIFS (Windows), or iSCSI (IP carrying SCSI blocks).', 'Shared file/block pool on standard LAN; shares bandwidth with client network traffic.'],
            ['Cloud Storage', 'API-based over WAN/Internet (Amazon S3, Dropbox, iCloud).', 'Applications pause rather than hang on high-latency WAN disconnects (unlike NFS/CIFS).'],
            ['SAN (Storage-Area Net)', 'Private high-speed FC, iSCSI, or InfiniBand switched fabric to storage arrays/JBOD.', 'Isolates storage traffic from LAN; dynamically allocates arrays/snapshots across server clusters.'],
          ],
        },
      },
      {
        heading: '2. RAID Reliability, Striping & Levels (§11.8.1–11.8.4)',
        paragraphs: [
          'With N disks of MTBF M, array failure occurs every M / N (100 disks at 100,000 h -> 1,000 h = 41.66 days!). Mirroring two independent disks with MTTR R pushes Mean Time to Data Loss (MTTDL) to M² / (2 × R) = 100,000² / (2 × 10) = 500×10⁶ h ≈ 57,000 years (excluding correlated power/batch failures; NVRAM write-back cache prevents torn writes).',
        ],
        table: {
          headers: ['RAID Level', 'Organization & Placement Formula', 'Fault Tolerance & Trade-Offs'],
          rows: [
            ['RAID 0', 'Block striping, no redundancy: block i -> drive (i mod n) + 1.', 'Survives 0 failures; maximizes raw speed and capacity.'],
            ['RAID 1', '100% drive mirroring (pairs).', 'Survives 1 failure per pair; 2× read rate, fastest rebuild, 50% capacity cost.'],
            ['RAID 4', 'Block striping + 1 dedicated XOR parity drive.', 'Survives 1 failure; single parity drive bottlenecks small writes (4 accesses: Read-Modify-Write).'],
            ['RAID 5', 'Distributed XOR parity: parity for nth block -> drive (n mod N) + 1.', 'Survives 1 failure; eliminates RAID 4 parity-drive hotspot (most common 1-fault RAID).'],
            ['RAID 6 / MD-RAID 6', 'P + Q dual redundancy (XOR + Galois-field math); 2D checks for huge arrays.', 'Survives ANY 2 drive failures; minimal capacity overhead at scale.'],
            ['RAID 0+1 vs. 1+0', '0+1 mirrors two stripes; 1+0 stripes mirrored pairs.', 'Both tolerate 1 failure, but 1+0 is strictly more resilient (Practice #6 below).'],
          ],
        },
      },
      {
        heading: '3. RAID Limits, ZFS Checksums & Object Storage (§11.8.6–11.8.7)',
        bullets: [
          {
            term: 'ZFS End-to-End Checksums & Pooled Storage',
            text: 'Traditional RAID cannot catch software bugs, torn writes, or wrong pointers. ZFS stores checksums inside PARENT metadata/directory pointers (Fig. 11.17), detecting bad blocks on read and auto-healing from mirrors. It also pools RAID drives via malloc()/free() semantics with live quotas/reservations instead of rigid volume boundaries.',
          },
          {
            term: 'Object Storage (HDFS / Ceph / S3)',
            text: 'Replaces hierarchical directories with a flat pool accessed by unique Object ID (content-addressable unstructured data). Stores N replicas across commodity nodes, scaling horizontally to petabytes.',
          },
        ],
      },
    ],
    walkthroughTitle: 'Unit 5 Practice #6: Why Does RAID 1+0 Tolerate a Single Failure Better Than RAID 0+1?',
    walkthroughSteps: [
      {
        tag: 'RAID 0+1 Behavior',
        line: 'Data is striped across drives (RAID 0), then that entire stripe is mirrored to an identical second stripe.',
        why: 'If ONE drive fails, every block across its entire RAID-0 stripe becomes degraded—leaving ONLY the intact mirror stripe serving I/O with zero remaining redundancy until rebuilt.',
      },
      {
        tag: 'RAID 1+0 Behavior',
        line: 'Drives are mirrored into independent pairs (RAID 1) first, and those mirrored pairs are striped (RAID 0).',
        why: 'If ONE drive fails, ONLY its mirror partner covers that pair; every other mirrored pair retains full redundancy, and losing a second drive on a different pair is still survivable!',
        isAnswer: true,
      },
    ],
  },
];
