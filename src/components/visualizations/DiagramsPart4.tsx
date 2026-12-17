import React from 'react';
import { DiagramFrame } from './DiagramFrame';

export function getPart4Diagram(lessonId: string, sIdx: number): React.ReactNode {
  if (lessonId === 'deadlock-char' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Figures 8.5 & 8.6 — Single-Instance Deadlock vs. Multi-Instance Broken Cycle"
        caption="A cycle is both necessary and sufficient for deadlock when every resource in the cycle has 1 instance (left), whereas multiple instances can break a cycle if an external holder like T₄ releases R₂ (right)."
      >
        {(m) => (
          <svg viewBox="0 0 720 230" className="w-full h-auto" role="img">
            {/* Left panel: Figure 8.5 single-instance deadlock */}
            <rect x="16" y="12" width="332" height="206" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="182" y="34" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[12px] font-bold">
              Fig. 8.5 · Single-Instance Cycle = Deadlock
            </text>

            {/* R1, R3, R2 boxes */}
            <rect x="78" y="48" width="44" height="32" rx="4" className="fill-slate-200 stroke-slate-500 dark:fill-slate-700 dark:stroke-slate-400" />
            <text x="100" y="64" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">R₁</text>
            <circle cx="100" cy="72" r="2.8" className="fill-slate-800 dark:fill-slate-200" />

            <rect x="218" y="48" width="44" height="32" rx="4" className="fill-slate-200 stroke-slate-500 dark:fill-slate-700 dark:stroke-slate-400" />
            <text x="240" y="64" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">R₃</text>
            <circle cx="240" cy="72" r="2.8" className="fill-slate-800 dark:fill-slate-200" />

            <rect x="148" y="164" width="44" height="34" rx="4" className="fill-slate-200 stroke-slate-500 dark:fill-slate-700 dark:stroke-slate-400" />
            <text x="170" y="179" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">R₂</text>
            <circle cx="163" cy="189" r="2.6" className="fill-slate-800 dark:fill-slate-200" />
            <circle cx="177" cy="189" r="2.6" className="fill-slate-800 dark:fill-slate-200" />

            {/* T1, T2, T3 */}
            <circle cx="58" cy="122" r="18" className="fill-rose-100 stroke-rose-600 dark:fill-rose-950/60 dark:stroke-rose-400" strokeWidth="1.6" />
            <text x="58" y="126" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">T₁</text>

            <circle cx="170" cy="112" r="18" className="fill-rose-100 stroke-rose-600 dark:fill-rose-950/60 dark:stroke-rose-400" strokeWidth="1.6" />
            <text x="170" y="116" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">T₂</text>

            <circle cx="290" cy="122" r="18" className="fill-rose-100 stroke-rose-600 dark:fill-rose-950/60 dark:stroke-rose-400" strokeWidth="1.6" />
            <text x="290" y="126" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">T₃</text>

            {/* Edges */}
            <line x1="68" y1="106" x2="88" y2="82" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.6" markerEnd={m.arrowRed} />
            <line x1="114" y1="80" x2="154" y2="100" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={m.arrow} />
            <line x1="186" y1="100" x2="226" y2="82" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.6" markerEnd={m.arrowRed} />
            <line x1="252" y1="80" x2="278" y2="106" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={m.arrow} />
            <line x1="274" y1="134" x2="195" y2="176" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.6" markerEnd={m.arrowRed} />
            <line x1="170" y1="164" x2="170" y2="132" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={m.arrow} />
            <line x1="148" y1="174" x2="74" y2="134" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={m.arrow} />

            {/* Right panel: Figure 8.6 cycle without deadlock */}
            <rect x="372" y="12" width="332" height="206" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="538" y="34" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[12px] font-bold">
              Fig. 8.6 · Cycle Broken by T₄ Releasing R₂
            </text>

            <rect x="516" y="48" width="44" height="36" rx="4" className="fill-slate-200 stroke-slate-500 dark:fill-slate-700 dark:stroke-slate-400" />
            <text x="538" y="63" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">R₁</text>
            <circle cx="531" cy="74" r="2.6" className="fill-slate-800 dark:fill-slate-200" />
            <circle cx="545" cy="74" r="2.6" className="fill-slate-800 dark:fill-slate-200" />

            <rect x="516" y="156" width="44" height="36" rx="4" className="fill-slate-200 stroke-slate-500 dark:fill-slate-700 dark:stroke-slate-400" />
            <text x="538" y="171" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">R₂</text>
            <circle cx="531" cy="182" r="2.6" className="fill-slate-800 dark:fill-slate-200" />
            <circle cx="545" cy="182" r="2.6" className="fill-slate-800 dark:fill-slate-200" />

            <circle cx="426" cy="120" r="18" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.6" />
            <text x="426" y="124" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">T₁</text>

            <circle cx="648" cy="66" r="17" className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="1.6" />
            <text x="648" y="70" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">T₂</text>

            <circle cx="648" cy="120" r="18" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.6" />
            <text x="648" y="124" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">T₃</text>

            <circle cx="648" cy="176" r="17" className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="1.6" />
            <text x="648" y="180" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">T₄</text>

            <line x1="442" y1="108" x2="513" y2="70" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.6" markerEnd={m.arrowAmber} />
            <line x1="560" y1="64" x2="629" y2="66" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={m.arrow} />
            <line x1="560" y1="74" x2="629" y2="114" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={m.arrow} />
            <line x1="632" y1="130" x2="562" y2="168" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.6" markerEnd={m.arrowAmber} />
            <line x1="516" y1="170" x2="444" y2="128" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={m.arrow} />
            <line x1="560" y1="180" x2="629" y2="176" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" markerEnd={m.arrowEmerald} />
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'deadlock-detect' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Figure 8.11 — Collapsing Resource Nodes into a Wait-For Graph"
        caption="When each resource type has 1 instance, collapsing Tᵢ → Rq → Tⱼ yields a direct wait-for edge Tᵢ → Tⱼ. Deadlock holds iff the wait-for graph contains a cycle (O(n²))."
      >
        {(m) => (
          <svg viewBox="0 0 720 190" className="w-full h-auto" role="img">
            <rect x="20" y="14" width="320" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="180" y="34" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[12px] font-bold">
              Resource-Allocation Graph
            </text>
            <text x="180" y="64" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-mono">
              T₁ → R₁ → T₂ → R₃ → T₅
            </text>
            <text x="180" y="92" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-mono">
              T₂ → R₄ → T₃ → R₅ → T₄ → R₂ → T₁
            </text>
            <text x="180" y="120" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-mono">
              T₂ → R₅ → T₄ → R₂ → T₁
            </text>
            <text x="180" y="154" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px]">
              Remove R₁..R₅ nodes &amp; merge 2-hop chains
            </text>

            <line x1="346" y1="95" x2="384" y2="95" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" markerEnd={m.arrowSky} />

            <rect x="392" y="14" width="308" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="546" y="34" textAnchor="middle" className="fill-crimson-700 dark:fill-crimson-300 text-[12px] font-bold">
              Collapsed Wait-For Graph (Cycles Exist)
            </text>

            {[
              { id: 'T₅', x: 546, y: 58, dead: false },
              { id: 'T₁', x: 452, y: 102, dead: true },
              { id: 'T₂', x: 546, y: 102, dead: true },
              { id: 'T₃', x: 640, y: 102, dead: true },
              { id: 'T₄', x: 546, y: 150, dead: true },
            ].map((node) => (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="15"
                  className={
                    node.dead
                      ? 'fill-rose-100 stroke-rose-600 dark:fill-rose-950/60 dark:stroke-rose-400'
                      : 'fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400'
                  }
                  strokeWidth="1.6"
                />
                <text x={node.x} y={node.y + 4} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">
                  {node.id}
                </text>
              </g>
            ))}

            <line x1="546" y1="87" x2="546" y2="75" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={m.arrow} />
            <line x1="467" y1="102" x2="529" y2="102" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.7" markerEnd={m.arrowRed} />
            <line x1="561" y1="102" x2="623" y2="102" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.7" markerEnd={m.arrowRed} />
            <line x1="546" y1="117" x2="546" y2="133" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.7" markerEnd={m.arrowRed} />
            <line x1="627" y1="110" x2="561" y2="144" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.7" markerEnd={m.arrowRed} />
            <line x1="531" y1="144" x2="465" y2="110" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.7" markerEnd={m.arrowRed} />
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'mem-binding-contig' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Figures 9.2 & 9.5 — Base/Limit Hardware Protection & Dynamic Relocation MMU"
        caption="At execution time, the MMU verifies offset < limit (or base ≤ physical < base + limit) and adds the kernel-loaded relocation register (14000 + 346 → 14346)."
      >
        {(m) => (
          <svg viewBox="0 0 720 185" className="w-full h-auto" role="img">
            <rect x="20" y="64" width="90" height="50" rx="8" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.6" />
            <text x="65" y="93" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">CPU</text>

            <line x1="110" y1="89" x2="188" y2="89" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.8" markerEnd={m.arrow} />
            <text x="149" y="80" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-mono">addr = 346</text>

            <rect x="192" y="20" width="92" height="32" rx="6" className="fill-amber-100 stroke-amber-600 dark:fill-amber-950/60 dark:stroke-amber-400" />
            <text x="238" y="40" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Limit Reg</text>
            <line x1="238" y1="52" x2="238" y2="68" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="1.5" markerEnd={m.arrow} />

            <polygon points="238,70 282,89 238,108 194,89" className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="1.6" />
            <text x="238" y="93" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">&lt; limit?</text>

            <line x1="238" y1="108" x2="238" y2="144" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.6" markerEnd={m.arrowRed} />
            <text x="238" y="164" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11px] font-semibold">No → OS Trap: Addressing Error</text>

            <line x1="282" y1="89" x2="362" y2="89" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" markerEnd={m.arrowEmerald} />
            <text x="322" y="80" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-semibold">Yes</text>

            <rect x="366" y="20" width="112" height="32" rx="6" className="fill-crimson-100 stroke-crimson-600 dark:fill-crimson-950/60 dark:stroke-crimson-400" />
            <text x="422" y="40" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-mono font-bold">Reloc = 14000</text>
            <line x1="422" y1="52" x2="422" y2="68" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="1.5" markerEnd={m.arrow} />

            <circle cx="422" cy="89" r="20" className="fill-slate-100 stroke-slate-600 dark:fill-slate-800 dark:stroke-slate-300" strokeWidth="1.6" />
            <text x="422" y="94" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[16px] font-bold">+</text>

            <line x1="442" y1="89" x2="554" y2="89" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.8" markerEnd={m.arrowSky} />
            <text x="498" y="80" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-mono font-bold">14346</text>

            <rect x="558" y="46" width="136" height="86" rx="8" className="fill-slate-100 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-400" strokeWidth="1.6" />
            <text x="626" y="84" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">Physical RAM</text>
            <text x="626" y="104" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-mono">[base, base+limit)</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'mem-paging-tlb' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Figure 9.12 — Paging Hardware with Associative TLB"
        caption="Logical address splits into (p, d). A parallel associative TLB hit delivers frame f directly without touching the page table in main memory; a TLB miss incurs a second memory access to resolve f."
      >
        {(m) => (
          <svg viewBox="0 0 720 220" className="w-full h-auto" role="img">
            <rect x="20" y="34" width="70" height="44" rx="7" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400" />
            <text x="55" y="60" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">CPU</text>

            {/* Logical (p | d) */}
            <rect x="122" y="38" width="44" height="34" className="fill-crimson-100 stroke-crimson-600 dark:fill-crimson-950/60 dark:stroke-crimson-400" />
            <text x="144" y="59" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-mono font-bold">p</text>
            <rect x="166" y="38" width="44" height="34" className="fill-slate-100 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-400" />
            <text x="188" y="59" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-mono font-bold">d</text>
            <line x1="90" y1="55" x2="120" y2="55" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={m.arrow} />

            {/* TLB box */}
            <rect x="258" y="36" width="144" height="84" rx="7" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/40 dark:stroke-emerald-400" strokeWidth="1.6" />
            <text x="330" y="56" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 text-[12px] font-bold">TLB (32–1,024)</text>
            <text x="330" y="76" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">p₁ → f₁</text>
            <text x="330" y="94" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">p₂ → f₂</text>
            <line x1="144" y1="72" x2="144" y2="156" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" />
            <line x1="144" y1="88" x2="256" y2="88" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.7" markerEnd={m.arrowEmerald} />

            {/* TLB Hit to physical address */}
            <line x1="402" y1="72" x2="486" y2="72" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" markerEnd={m.arrowEmerald} />
            <text x="444" y="64" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-semibold">TLB Hit</text>

            {/* Page table on Miss */}
            <rect x="258" y="138" width="144" height="62" rx="7" className="fill-amber-50 stroke-amber-600 dark:fill-amber-950/40 dark:stroke-amber-400" strokeWidth="1.6" />
            <text x="330" y="160" textAnchor="middle" className="fill-amber-800 dark:fill-amber-200 text-[12px] font-bold">Page Table (RAM)</text>
            <text x="330" y="180" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono">entry[p] = frame f</text>

            <line x1="144" y1="156" x2="256" y2="156" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.6" markerEnd={m.arrowAmber} />
            <text x="200" y="148" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-semibold">TLB Miss</text>
            <line x1="402" y1="168" x2="508" y2="168" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.6" />
            <line x1="508" y1="168" x2="508" y2="92" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.6" markerEnd={m.arrowAmber} />

            {/* Physical address (f | d) */}
            <rect x="488" y="56" width="44" height="34" className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400" />
            <text x="510" y="77" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-mono font-bold">f</text>
            <rect x="532" y="56" width="44" height="34" className="fill-slate-100 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-400" />
            <text x="554" y="77" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-mono font-bold">d</text>

            {/* d line */}
            <line x1="188" y1="38" x2="188" y2="20" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.4" />
            <line x1="188" y1="20" x2="554" y2="20" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.4" />
            <line x1="554" y1="20" x2="554" y2="54" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.4" markerEnd={m.arrow} />

            {/* Physical RAM */}
            <rect x="606" y="42" width="94" height="148" rx="8" className="fill-sky-50 stroke-sky-600 dark:fill-sky-950/40 dark:stroke-sky-400" strokeWidth="1.6" />
            <text x="653" y="110" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">Physical</text>
            <text x="653" y="128" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">Memory</text>
            <line x1="576" y1="73" x2="604" y2="73" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.8" markerEnd={m.arrowSky} />
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'vm-demand-cow' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Figure 10.5 — Six Steps in Handling a Page Fault"
        caption="Touching a valid-invalid bit == i triggers a hardware trap, locates the missing page on backing store, loads it into a free frame, updates the table to v, and restarts the exact trapped instruction."
      >
        {(m) => (
          <svg viewBox="0 0 720 180" className="w-full h-auto" role="img">
            {[
              { n: '1. Reference', sub: 'Page bit = i', x: 18, cls: 'fill-sky-50 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400' },
              { n: '2. OS Trap', sub: 'Legal? Abort/Continue', x: 134, cls: 'fill-rose-50 stroke-rose-600 dark:fill-rose-950/50 dark:stroke-rose-400' },
              { n: '3. Locate', sub: 'Find on Swap', x: 250, cls: 'fill-amber-50 stroke-amber-600 dark:fill-amber-950/50 dark:stroke-amber-400' },
              { n: '4. Bring In', sub: 'Read → Free Frame', x: 366, cls: 'fill-amber-50 stroke-amber-600 dark:fill-amber-950/50 dark:stroke-amber-400' },
              { n: '5. Reset PTE', sub: 'Set frame, bit = v', x: 482, cls: 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400' },
              { n: '6. Restart', sub: 'Re-run instruction', x: 598, cls: 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400' },
            ].map((step, i) => (
              <g key={step.n}>
                <rect x={step.x} y="48" width="104" height="72" rx="8" className={step.cls} strokeWidth="1.6" />
                <text x={step.x + 52} y="78" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">
                  {step.n}
                </text>
                <text x={step.x + 52} y="98" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
                  {step.sub}
                </text>
                {i < 5 && (
                  <line x1={step.x + 104} y1="84" x2={step.x + 115} y2="84" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={m.arrow} />
                )}
              </g>
            ))}
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'vm-alloc-thrash' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Figures 10.20 & 10.23 — Thrashing Cliff & Page-Fault Frequency (PFF) Bounds"
        caption="Overcommitting frames past ∑ WSSᵢ > m crashes CPU utilization as processes queue for paging I/O (left). PFF adds frames above the upper bound and reclaims frames below the lower bound (right)."
      >
        {(m) => (
          <svg viewBox="0 0 720 190" className="w-full h-auto" role="img">
            {/* Left chart: Thrashing curve */}
            <rect x="18" y="14" width="330" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="183" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
              Fig. 10.20 · CPU Utilization vs. Multiprogramming
            </text>
            <line x1="56" y1="146" x2="320" y2="146" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" markerEnd={m.arrow} />
            <line x1="56" y1="146" x2="56" y2="48" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" markerEnd={m.arrow} />
            <path d="M 56 146 Q 170 46 238 66 Q 260 72 280 144" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" />
            <line x1="242" y1="48" x2="242" y2="146" strokeDasharray="4 4" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.5" />
            <text x="285" y="76" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11px] font-bold">Thrashing</text>
            <text x="188" y="164" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">Degree of Multiprogramming →</text>

            {/* Right chart: PFF */}
            <rect x="372" y="14" width="330" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="537" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
              Fig. 10.23 · Page-Fault Frequency Hysteresis
            </text>
            <line x1="412" y1="146" x2="676" y2="146" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" markerEnd={m.arrow} />
            <line x1="412" y1="146" x2="412" y2="48" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" markerEnd={m.arrow} />
            <rect x="413" y="48" width="260" height="28" className="fill-rose-100/70 dark:fill-rose-950/30" />
            <rect x="413" y="120" width="260" height="25" className="fill-amber-100/70 dark:fill-amber-950/30" />
            <line x1="412" y1="76" x2="672" y2="76" strokeDasharray="4 4" className="stroke-rose-600 dark:stroke-rose-400" />
            <line x1="412" y1="120" x2="672" y2="120" strokeDasharray="4 4" className="stroke-amber-600 dark:stroke-amber-400" />
            <path d="M 430 52 Q 475 110 640 138" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
            <text x="612" y="66" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10px] font-semibold">Upper: Give frame</text>
            <text x="612" y="137" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-semibold">Lower: Take frame</text>
            <text x="542" y="164" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">Number of Frames Allocated →</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'storage-hw-geom' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Figures 11.1 & 11.4 — HDD Cylinder Geometry vs. NAND Flash Block Layout"
        caption="HDD positioning = arm seek (to cylinder) + rotational latency (sector under head), whereas NAND flash has zero moving parts but requires FTL remapping & slow whole-block erasures."
      >
        {() => (
          <svg viewBox="0 0 720 190" className="w-full h-auto" role="img">
            <rect x="18" y="14" width="330" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="183" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
              Fig. 11.1 · HDD Platter / Track / Cylinder
            </text>
            <ellipse cx="148" cy="74" rx="76" ry="20" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <ellipse cx="148" cy="110" rx="76" ry="20" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <ellipse cx="148" cy="146" rx="76" ry="20" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <line x1="148" y1="46" x2="148" y2="168" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="4" />
            <rect x="262" y="54" width="20" height="106" rx="3" className="fill-slate-300 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-400" />
            <line x1="202" y1="74" x2="262" y2="74" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
            <line x1="202" y1="110" x2="262" y2="110" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
            <line x1="202" y1="146" x2="262" y2="146" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.5" />
            <text x="312" y="108" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-semibold">Shared Arm</text>

            <rect x="372" y="14" width="330" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="537" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
              Fig. 11.4 · NAND Flash Block (Pages &amp; GC)
            </text>
            {[
              { valid: true, x: 404, y: 50 },
              { valid: true, x: 472, y: 50 },
              { valid: false, x: 540, y: 50 },
              { valid: false, x: 608, y: 50 },
              { valid: false, x: 404, y: 98 },
              { valid: true, x: 472, y: 98 },
              { valid: false, x: 540, y: 98 },
              { valid: true, x: 608, y: 98 },
            ].map((p, idx) => (
              <g key={idx}>
                <rect
                  x={p.x}
                  y={p.y}
                  width="60"
                  height="38"
                  rx="5"
                  className={
                    p.valid
                      ? 'fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400'
                      : 'fill-rose-100 stroke-rose-600 dark:fill-rose-950/60 dark:stroke-rose-400'
                  }
                  strokeWidth="1.5"
                />
                <text x={p.x + 30} y={p.y + 23} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">
                  {p.valid ? 'Valid' : 'Invalid'}
                </text>
              </g>
            ))}
            <text x="537" y="160" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
              FTL routes writes to clean pages; GC + 20% Over-Provisioning erase stale blocks
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'storage-attach-raid' && sIdx === 3) {
    return (
      <DiagramFrame
        title="Figure 11.17 — ZFS Checksum Tree & Self-Healing"
        caption="Unlike RAID (which trusts whatever corrupt block or torn write a disk returns), ZFS stores each child block's checksum inside its parent pointer block, catching silent data corruption and repairing mirrors."
      >
        {(m) => (
          <svg viewBox="0 0 720 185" className="w-full h-auto" role="img">
            <rect x="240" y="14" width="240" height="44" rx="8" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.6" />
            <text x="360" y="32" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">Directory / Uberblock Pointer</text>
            <text x="360" y="48" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-mono">[addr MB2 | checksum(MB2)]</text>

            <line x1="360" y1="58" x2="360" y2="78" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.7" markerEnd={m.arrowEmerald} />

            <rect x="220" y="80" width="280" height="44" rx="8" className="fill-sky-50 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.6" />
            <text x="360" y="98" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">Inode / Metadata Block 2</text>
            <text x="360" y="114" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">[addr D1 | cksum D1]   [addr D2 | cksum D2]</text>

            <line x1="290" y1="124" x2="230" y2="144" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.6" markerEnd={m.arrowSky} />
            <line x1="430" y1="124" x2="490" y2="144" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.6" markerEnd={m.arrowSky} />

            <rect x="130" y="146" width="160" height="30" rx="6" className="fill-slate-100 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-400" />
            <text x="210" y="165" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Data Block D1 (Verified)</text>

            <rect x="430" y="146" width="180" height="30" rx="6" className="fill-amber-50 stroke-amber-600 dark:fill-amber-950/50 dark:stroke-amber-400" />
            <text x="520" y="165" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Data Block D2 (Auto-healed)</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'io-kernel-perf' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Figures 12.15 & 12.17 — Full-Duplex STREAMS Pipeline & Implementation Progression"
        caption="STREAMS composes dynamic full-duplex read/write queues between stream head, ioctl()-pushed modules, and interrupt-driven driver end (left). New I/O features progress from flexible user space to fast hardware (right)."
      >
        {(m) => (
          <svg viewBox="0 0 720 190" className="w-full h-auto" role="img">
            <rect x="18" y="14" width="330" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="183" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
              Fig. 12.15 · STREAMS Message Queues
            </text>
            <rect x="92" y="46" width="182" height="26" rx="5" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400" />
            <text x="183" y="63" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Stream Head (read / write / getmsg)</text>
            <rect x="92" y="84" width="182" height="26" rx="5" className="fill-amber-100 stroke-amber-600 dark:fill-amber-950/60 dark:stroke-amber-400" />
            <text x="183" y="101" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Stream Module (ioctl push; flow ctrl)</text>
            <rect x="92" y="122" width="182" height="26" rx="5" className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400" />
            <text x="183" y="139" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Driver End (non-blocking IRQ drop)</text>
            <line x1="132" y1="122" x2="132" y2="74" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.6" markerEnd={m.arrowEmerald} />
            <line x1="234" y1="72" x2="234" y2="120" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.6" markerEnd={m.arrowSky} />
            <text x="183" y="166" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">↑ Read Queue      Write Queue ↓</text>

            <rect x="372" y="14" width="330" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="537" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
              Fig. 12.17 · Flexibility ↔ Efficiency Ladder
            </text>
            {[
              { label: 'Application (e.g. FUSE) — Most Flexible', y: 48, cls: 'fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400' },
              { label: 'Kernel / Device Driver Code', y: 80, cls: 'fill-amber-100 stroke-amber-600 dark:fill-amber-950/60 dark:stroke-amber-400' },
              { label: 'Controller / Device Hardware — Fastest', y: 112, cls: 'fill-crimson-100 stroke-crimson-600 dark:fill-crimson-950/60 dark:stroke-crimson-400' },
            ].map((row) => (
              <g key={row.label}>
                <rect x="400" y={row.y} width="274" height="24" rx="5" className={row.cls} />
                <text x="537" y={row.y + 16} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
                  {row.label}
                </text>
              </g>
            ))}
            <text x="537" y="160" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
              ↓ Efficiency &amp; Dev Cost Increase · Flexibility &amp; Abstraction Decrease ↑
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  return null;
}
