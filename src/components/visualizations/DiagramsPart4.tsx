import React from 'react';
import { DiagramFrame, SvgMarkerDefs } from './DiagramFrame';

export function getPart4Diagram(lessonId: string, sIdx: number): React.ReactNode {
  /* ---------------- Ch 8: deadlock-char (sIdx === 2: RAGs) ---------------- */
  if (lessonId === 'deadlock-char' && sIdx === 2) {
    return (
      <DiagramFrame
        title="Figures 8.5 & 8.6 — Single-Instance Deadlock vs. Multi-Instance Broken Cycle"
        caption="A cycle guarantees deadlock only when every resource in the cycle has 1 instance (left). When R₁ and R₂ have 2 instances (right), T₄ holds no outgoing request, finishes, and releases an R₂ instance to unblock T₃ and break the cycle."
      >
        {(m) => (
          <svg viewBox="0 0 720 236" className="w-full h-auto" role="img" aria-label="RAG deadlock vs broken cycle">
            <SvgMarkerDefs markerIds={m} />
            {/* Left panel: Figure 8.5 single-instance deadlock */}
            <rect x="16" y="12" width="332" height="212" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="182" y="34" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[12px] font-bold">
              Fig. 8.5 · Cycle Locked (Deadlock)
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

            {/* Request edges (dashed red) & Assignment edges (solid slate) */}
            <line x1="68" y1="106" x2="86" y2="83" className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowRed})`} />
            <line x1="114" y1="80" x2="152" y2="99" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7" markerEnd={`url(#${m.arrow})`} />
            <line x1="186" y1="100" x2="220" y2="82" className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowRed})`} />
            <line x1="252" y1="80" x2="275" y2="104" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7" markerEnd={`url(#${m.arrow})`} />
            <line x1="274" y1="134" x2="195" y2="176" className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowRed})`} />
            <line x1="170" y1="164" x2="170" y2="133" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7" markerEnd={`url(#${m.arrow})`} />
            <line x1="148" y1="174" x2="76" y2="134" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.7" markerEnd={`url(#${m.arrow})`} />

            <text x="182" y="214" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
              Dashed red = Request (T → R) · Solid = Assigned (R → T)
            </text>

            {/* Right panel: Figure 8.6 cycle without deadlock */}
            <rect x="372" y="12" width="332" height="212" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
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

            <circle cx="648" cy="176" r="17" className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="1.8" />
            <text x="648" y="180" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">T₄</text>

            <line x1="442" y1="108" x2="513" y2="70" className="stroke-amber-600 dark:stroke-amber-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowAmber})`} />
            <line x1="560" y1="64" x2="628" y2="66" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={`url(#${m.arrow})`} />
            <line x1="560" y1="74" x2="628" y2="114" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={`url(#${m.arrow})`} />
            <line x1="632" y1="130" x2="562" y2="168" className="stroke-amber-600 dark:stroke-amber-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowAmber})`} />
            <line x1="516" y1="170" x2="446" y2="128" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={`url(#${m.arrow})`} />
            <line x1="560" y1="178" x2="628" y2="176" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.9" markerEnd={`url(#${m.arrowEmerald})`} />

            <text x="538" y="214" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-semibold">
              T₂ &amp; T₄ have no request edges → finish &amp; free dots!
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 8: deadlock-detect (sIdx === 0: Wait-For Graph) ---------------- */
  if (lessonId === 'deadlock-detect' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Figure 8.11 — Collapsing Resource Nodes into a Wait-For Graph"
        caption="When each resource type has 1 instance, collapsing Tᵢ → Rq → Tⱼ yields a direct wait-for edge Tᵢ → Tⱼ. Deadlock holds iff the wait-for graph contains a cycle (O(n²))."
      >
        {(m) => (
          <svg viewBox="0 0 720 194" className="w-full h-auto" role="img" aria-label="RAG collapsed to wait-for graph">
            <SvgMarkerDefs markerIds={m} />
            <rect x="20" y="14" width="320" height="166" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="180" y="34" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[12px] font-bold">
              Single-Instance RAG Chains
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
            <text x="180" y="154" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-semibold">
              Collapse R₁..R₅ nodes → merge Tᵢ → Tⱼ edges
            </text>

            <line x1="346" y1="95" x2="384" y2="95" className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line" strokeWidth="2.5" markerEnd={`url(#${m.arrowSky})`} />

            <rect x="392" y="14" width="308" height="166" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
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

            <line x1="546" y1="87" x2="546" y2="76" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="1.6" markerEnd={`url(#${m.arrow})`} />
            <line x1="467" y1="102" x2="528" y2="102" className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowRed})`} />
            <line x1="561" y1="102" x2="622" y2="102" className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowRed})`} />
            <line x1="546" y1="117" x2="546" y2="132" className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowRed})`} />
            <line x1="627" y1="110" x2="562" y2="144" className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowRed})`} />
            <line x1="531" y1="144" x2="466" y2="110" className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowRed})`} />
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 9: mem-binding-contig (sIdx === 1: First / Best / Worst Fit) ---------------- */
  if (lessonId === 'mem-binding-contig' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Contiguous Placement Flow — Requesting 212 KB Across Holes [100, 500, 200, 300, 600]"
        caption="First Fit grabs the first sufficient hole (500 KB), Best Fit scans the full list for the tightest fit (300 KB), and Worst Fit picks the largest hole (600 KB) to keep leftovers usable."
      >
        {(m) => (
          <svg viewBox="0 0 720 185" className="w-full h-auto" role="img" aria-label="First, Best, and Worst Fit allocation paths">
            <SvgMarkerDefs markerIds={m} />
            <rect x="20" y="54" width="110" height="54" rx="7" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.6" />
            <text x="75" y="77" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">Incoming Req</text>
            <text x="75" y="96" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 font-mono text-[12px] font-bold">212 KB</text>

            {/* Holes row */}
            {[
              { x: 185, kb: 100, w: 68, tag: 'Too Small' },
              { x: 263, kb: 500, w: 104, tag: 'First Fit', col: 'sky' },
              { x: 377, kb: 200, w: 72, tag: 'Too Small' },
              { x: 459, kb: 300, w: 88, tag: 'Best Fit', col: 'emerald' },
              { x: 557, kb: 600, w: 136, tag: 'Worst Fit', col: 'amber' },
            ].map((h) => (
              <g key={h.kb}>
                <rect
                  x={h.x}
                  y="62"
                  width={h.w}
                  height="42"
                  rx="5"
                  className={
                    h.col === 'sky'
                      ? 'fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400'
                      : h.col === 'emerald'
                        ? 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400'
                        : h.col === 'amber'
                          ? 'fill-amber-100 stroke-amber-600 dark:fill-amber-950/55 dark:stroke-amber-400'
                          : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'
                  }
                  strokeWidth="1.6"
                />
                <text x={h.x + h.w / 2} y="82" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-mono text-[11px] font-bold">
                  {h.kb} KB
                </text>
                <text x={h.x + h.w / 2} y="96" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px] font-semibold">
                  {h.tag}
                </text>
              </g>
            ))}

            {/* Scan / choice paths */}
            <path d="M 130 68 Q 215 16 310 59" fill="none" className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line" strokeWidth="1.9" markerEnd={`url(#${m.arrowSky})`} />
            <text x="220" y="25" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10.5px] font-bold">First Fit (Fastest stop)</text>

            <path d="M 130 84 C 240 144, 410 144, 503 107" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line" strokeWidth="1.9" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="340" y="138" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10.5px] font-bold">Best Fit (Leaves 88 KB — tightest)</text>

            <path d="M 130 96 C 260 170, 500 170, 625 107" fill="none" className="stroke-amber-600 dark:stroke-amber-400 svg-flow-line-slow" strokeWidth="1.9" markerEnd={`url(#${m.arrowAmber})`} />
            <text x="450" y="168" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10.5px] font-bold">Worst Fit (Leaves 388 KB largest remainder)</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 9: mem-tables-swap (sIdx === 0: Two-Level Paging) ---------------- */
  if (lessonId === 'mem-tables-swap' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Figure 9.15 — Two-Level Hierarchical Paging Lookup Flow (p₁ | p₂ | d)"
        caption="The outer page table indexes only the chunks of inner page tables actually needed by sparse process memory, saving megabytes of contiguous page-table RAM."
      >
        {(m) => (
          <svg viewBox="0 0 720 180" className="w-full h-auto" role="img" aria-label="Two-level hierarchical paging flow">
            <SvgMarkerDefs markerIds={m} />
            {/* Virtual Address */}
            <rect x="20" y="34" width="54" height="34" className="fill-crimson-100 stroke-crimson-600 dark:fill-crimson-950/60 dark:stroke-crimson-400" strokeWidth="1.5" />
            <text x="47" y="55" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-mono text-[11.5px] font-bold">p₁</text>
            <rect x="74" y="34" width="54" height="34" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="101" y="55" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-mono text-[11.5px] font-bold">p₂</text>
            <rect x="128" y="34" width="54" height="34" className="fill-slate-100 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-400" strokeWidth="1.5" />
            <text x="155" y="55" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-mono text-[11.5px] font-bold">d</text>
            <text x="101" y="23" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10.5px] font-bold">32-bit Logical Address</text>

            {/* Outer page table */}
            <rect x="236" y="42" width="128" height="106" rx="6" className="fill-crimson-50 stroke-crimson-500 dark:fill-crimson-950/40 dark:stroke-crimson-400" strokeWidth="1.6" />
            <text x="300" y="62" textAnchor="middle" className="fill-crimson-800 dark:fill-crimson-200 text-[11px] font-bold">Outer Page Table</text>
            <rect x="248" y="84" width="104" height="24" rx="4" className="fill-white stroke-crimson-400 dark:fill-slate-900 dark:stroke-crimson-500" />
            <text x="300" y="100" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-mono text-[10.5px] font-semibold">entry[p₁] → PT₂</text>

            {/* Inner page table */}
            <rect x="414" y="42" width="132" height="106" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/40 dark:stroke-sky-400" strokeWidth="1.6" />
            <text x="480" y="62" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 text-[11px] font-bold">Inner Page Table</text>
            <rect x="426" y="96" width="108" height="24" rx="4" className="fill-white stroke-sky-500 dark:fill-slate-900 dark:stroke-sky-400" />
            <text x="480" y="112" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-mono text-[10.5px] font-semibold">entry[p₂] = f</text>

            {/* Final Physical RAM */}
            <rect x="594" y="42" width="106" height="106" rx="6" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/45 dark:stroke-emerald-400" strokeWidth="1.6" />
            <text x="647" y="86" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11.5px] font-bold">Physical RAM</text>
            <text x="647" y="106" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 font-mono text-[11px] font-bold">(f | d)</text>

            {/* Flow Arrows */}
            <path d="M 47 68 L 47 96 L 245 96" fill="none" className="stroke-crimson-600 dark:stroke-crimson-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowRed})`} />
            <path d="M 352 96 L 390 96 L 390 108 L 423 108" fill="none" className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowSky})`} />
            <path d="M 101 68 L 101 162 L 480 162 L 480 123" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.5" strokeDasharray="4 3" markerEnd={`url(#${m.arrowSky})`} />
            <line x1="534" y1="108" x2="591" y2="108" className="stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line" strokeWidth="1.9" markerEnd={`url(#${m.arrowEmerald})`} />
            <path d="M 155 34 L 155 18 L 647 18 L 647 39" fill="none" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 10: vm-alloc-thrash (sIdx === 1: Thrashing & PFF) ---------------- */
  if (lessonId === 'vm-alloc-thrash' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Figures 10.20 & 10.23 — Thrashing Cliff & Page-Fault Frequency (PFF) Bounds"
        caption="Overcommitting frames past ∑ WSSᵢ > m crashes CPU utilization as processes queue for paging I/O (left). PFF adds frames above the upper bound and reclaims frames below the lower bound (right)."
      >
        {(m) => (
          <svg viewBox="0 0 720 190" className="w-full h-auto" role="img" aria-label="Thrashing cliff and PFF hysteresis">
            <SvgMarkerDefs markerIds={m} />
            {/* Left chart: Thrashing curve */}
            <rect x="18" y="14" width="330" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="183" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
              Fig. 10.20 · CPU Utilization vs. Multiprogramming
            </text>
            <line x1="56" y1="146" x2="320" y2="146" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />
            <line x1="56" y1="146" x2="56" y2="48" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />
            <path d="M 56 146 Q 170 46 238 66 Q 260 72 280 144" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" />
            <line x1="242" y1="48" x2="242" y2="146" strokeDasharray="4 4" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.5" />
            <line x1="252" y1="74" x2="274" y2="124" className="stroke-rose-600 dark:stroke-rose-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowRed})`} />
            <text x="290" y="76" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[11px] font-bold">Thrashing</text>
            <text x="188" y="164" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">Degree of Multiprogramming →</text>

            {/* Right chart: PFF */}
            <rect x="372" y="14" width="330" height="162" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="537" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
              Fig. 10.23 · Page-Fault Frequency Hysteresis
            </text>
            <line x1="412" y1="146" x2="676" y2="146" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />
            <line x1="412" y1="146" x2="412" y2="48" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />
            <rect x="413" y="48" width="260" height="28" className="fill-rose-100/70 dark:fill-rose-950/30" />
            <rect x="413" y="120" width="260" height="25" className="fill-amber-100/70 dark:fill-amber-950/30" />
            <line x1="412" y1="76" x2="672" y2="76" strokeDasharray="4 4" className="stroke-rose-600 dark:stroke-rose-400" />
            <line x1="412" y1="120" x2="672" y2="120" strokeDasharray="4 4" className="stroke-amber-600 dark:stroke-amber-400" />
            <path d="M 430 52 Q 475 110 640 138" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
            <line x1="448" y1="62" x2="492" y2="62" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.8" markerEnd={`url(#${m.arrowRed})`} />
            <line x1="636" y1="134" x2="594" y2="134" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.8" markerEnd={`url(#${m.arrowAmber})`} />
            <text x="612" y="66" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10px] font-semibold">Upper: Give frame →</text>
            <text x="530" y="137" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-semibold">← Lower: Take frame</text>
            <text x="542" y="164" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">Number of Frames Allocated →</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 11: storage-hw-geom (sIdx === 0: HDD Geometry vs SSD FTL) ---------------- */
  if (lessonId === 'storage-hw-geom' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Figures 11.1 & 11.4 — HDD Cylinder Seek Flow vs. NAND Flash FTL Remapping"
        caption="HDD positioning moves the shared arm radially (Seek) while platters spin (Rotation). NAND flash cannot overwrite in place—FTL writes redirect updates to fresh clean pages while GC erases stale blocks."
      >
        {(m) => (
          <svg viewBox="0 0 720 198" className="w-full h-auto" role="img" aria-label="HDD geometry and NAND FTL write path">
            <SvgMarkerDefs markerIds={m} />
            {/* Left: HDD */}
            <rect x="18" y="14" width="330" height="170" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="183" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
              Fig. 11.1 · HDD Platter Spin &amp; Arm Seek
            </text>
            <ellipse cx="138" cy="74" rx="76" ry="18" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <ellipse cx="138" cy="110" rx="76" ry="18" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <ellipse cx="138" cy="146" rx="76" ry="18" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <line x1="138" y1="48" x2="138" y2="168" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="4" />
            {/* Spin arrow */}
            <path d="M 88 54 Q 138 40 186 54" fill="none" className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line" strokeWidth="1.7" markerEnd={`url(#${m.arrowSky})`} />
            <text x="64" y="54" textAnchor="end" className="fill-sky-700 dark:fill-sky-300 text-[9.5px] font-bold">RPM Spin</text>

            {/* Shared Arm & Seek arrows */}
            <rect x="256" y="54" width="20" height="106" rx="3" className="fill-slate-300 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-400" />
            <line x1="194" y1="74" x2="256" y2="74" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.4" />
            <line x1="194" y1="110" x2="256" y2="110" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.4" />
            <line x1="194" y1="146" x2="256" y2="146" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2.4" />
            <line x1="230" y1="166" x2="296" y2="166" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.8" markerStart={`url(#${m.arrowAmber})`} markerEnd={`url(#${m.arrowAmber})`} />
            <text x="312" y="108" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-semibold">Seek Arm</text>
            <text x="263" y="179" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9.5px] font-bold">Radial Seek</text>

            {/* Right: NAND Flash FTL + GC */}
            <rect x="372" y="14" width="330" height="170" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="537" y="34" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
              Fig. 11.4 · NAND FTL Remap &amp; GC Flow
            </text>
            {[
              { lbl: 'Valid', cls: 'fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400', x: 396, y: 50 },
              { lbl: 'Stale', cls: 'fill-rose-100 stroke-rose-600 dark:fill-rose-950/60 dark:stroke-rose-400', x: 462, y: 50 },
              { lbl: 'Stale', cls: 'fill-rose-100 stroke-rose-600 dark:fill-rose-950/60 dark:stroke-rose-400', x: 528, y: 50 },
              { lbl: 'Valid', cls: 'fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400', x: 396, y: 102 },
              { lbl: 'Clean', cls: 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400', x: 616, y: 50 },
              { lbl: 'Clean', cls: 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400', x: 616, y: 102 },
            ].map((p, idx) => (
              <g key={idx}>
                <rect x={p.x} y={p.y} width="58" height="36" rx="5" className={p.cls} strokeWidth="1.5" />
                <text x={p.x + 29} y={p.y + 22} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">
                  {p.lbl}
                </text>
              </g>
            ))}

            {/* Flow arrows: Valid copy + New write -> Clean Block */}
            <path d="M 454 120 L 612 120" fill="none" className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowSky})`} />
            <text x="534" y="114" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9.5px] font-bold">1. Copy Valid Pages →</text>

            <path d="M 586 68 L 612 68" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="537" y="162" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
              2. Whole-Block Erase old block · FTL updates logical→physical map
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 11: storage-sched (sIdx === 0: Disk Head Sweep) ---------------- */
  if (lessonId === 'storage-sched' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Figure 11.7 & 11.8 — SCAN (Elevator Back & Forth) vs. C-SCAN (Circular Jump)"
        caption="Starting at cylinder 53 moving toward 199: SCAN reverses direction at 199 to serve inner cylinders on the way back, whereas C-SCAN sweeps 199 → 0 without servicing so outer cylinders wait uniformly."
      >
        {(m) => (
          <svg viewBox="0 0 720 185" className="w-full h-auto" role="img" aria-label="SCAN vs C-SCAN head sweep comparison">
            <SvgMarkerDefs markerIds={m} />
            {/* Left: SCAN */}
            <rect x="18" y="14" width="330" height="156" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="183" y="34" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[12px] font-bold">
              SCAN (Elevator 53 → 199 → 14)
            </text>
            <line x1="40" y1="54" x2="326" y2="54" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="40" y="48" className="fill-slate-500 font-mono text-[9.5px]">0</text>
            <text x="115" y="48" className="fill-slate-500 font-mono text-[9.5px]">53</text>
            <text x="320" y="48" textAnchor="end" className="fill-slate-500 font-mono text-[9.5px]">199</text>

            <polyline
              points="116,66 156,78 214,90 322,108 164,128 62,148"
              fill="none"
              className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line"
              strokeWidth="2.1"
              markerEnd={`url(#${m.arrowSky})`}
            />
            {[
              [116, 66],
              [156, 78],
              [214, 90],
              [322, 108],
              [164, 128],
              [62, 148],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="3.5" className="fill-sky-600 dark:fill-sky-400" />
            ))}
            <text x="183" y="162" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">
              Services on both upward &amp; return sweep
            </text>

            {/* Right: C-SCAN */}
            <rect x="372" y="14" width="330" height="156" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-slate-700" />
            <text x="537" y="34" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[12px] font-bold">
              C-SCAN (53 → 199, Reset 0 → 37)
            </text>
            <line x1="394" y1="54" x2="680" y2="54" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="394" y="48" className="fill-slate-500 font-mono text-[9.5px]">0</text>
            <text x="470" y="48" className="fill-slate-500 font-mono text-[9.5px]">53</text>
            <text x="676" y="48" textAnchor="end" className="fill-slate-500 font-mono text-[9.5px]">199</text>

            <polyline
              points="470,66 510,78 568,90 676,106"
              fill="none"
              className="stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line"
              strokeWidth="2.1"
              markerEnd={`url(#${m.arrowEmerald})`}
            />
            <line x1="676" y1="106" x2="398" y2="128" strokeDasharray="4 3" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.8" markerEnd={`url(#${m.arrowAmber})`} />
            <line x1="398" y1="128" x2="452" y2="146" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.1" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="537" y="162" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px]">
              Dashed amber jump = 199 → 0 fast return (no I/O)
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 11: storage-attach-raid (sIdx === 2: ZFS Checksum Tree) ---------------- */
  if (lessonId === 'storage-attach-raid' && sIdx === 2) {
    return (
      <DiagramFrame
        title="Figure 11.17 — ZFS Checksum Tree & Self-Healing Verification Path"
        caption="Unlike RAID (which trusts whatever corrupt block or torn write a disk returns), ZFS verifies every child block's checksum against its parent pointer block and repairs corrupted copies from mirrors."
      >
        {(m) => (
          <svg viewBox="0 0 720 190" className="w-full h-auto" role="img" aria-label="ZFS checksum tree verification flow">
            <SvgMarkerDefs markerIds={m} />
            <rect x="240" y="14" width="240" height="44" rx="8" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.6" />
            <text x="360" y="32" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">Directory / Uberblock Pointer</text>
            <text x="360" y="48" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-mono">[addr MB2 | checksum(MB2)]</text>

            <line x1="360" y1="58" x2="360" y2="77" className="stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line" strokeWidth="1.9" markerEnd={`url(#${m.arrowEmerald})`} />

            <rect x="220" y="80" width="280" height="44" rx="8" className="fill-sky-50 stroke-sky-600 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.6" />
            <text x="360" y="98" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">Inode / Metadata Block 2</text>
            <text x="360" y="114" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">[addr D1 | cksum D1]   [addr D2 | cksum D2]</text>

            <line x1="290" y1="124" x2="232" y2="144" className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowSky})`} />
            <line x1="430" y1="124" x2="488" y2="144" className="stroke-amber-600 dark:stroke-amber-400 svg-flow-line" strokeWidth="1.8" markerEnd={`url(#${m.arrowAmber})`} />

            <rect x="130" y="146" width="160" height="30" rx="6" className="fill-slate-100 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-400" />
            <text x="210" y="165" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Data Block D1 (Verified ✓)</text>

            <rect x="430" y="146" width="186" height="30" rx="6" className="fill-amber-50 stroke-amber-600 dark:fill-amber-950/50 dark:stroke-amber-400" />
            <text x="523" y="165" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Data Block D2 (Mismatch → Healed)</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 12: io-kernel-perf (sIdx === 1: STREAMS & Implementation Ladder) ---------------- */
  if (lessonId === 'io-kernel-perf' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Figures 12.15 & 12.17 — Full-Duplex STREAMS Pipeline & Implementation Progression"
        caption="STREAMS composes dynamic full-duplex read/write queues between stream head, ioctl()-pushed modules, and interrupt-driven driver end (left). New I/O features progress from flexible user space to fast hardware (right)."
      >
        {(m) => (
          <svg viewBox="0 0 720 190" className="w-full h-auto" role="img" aria-label="STREAMS queues and implementation ladder">
            <SvgMarkerDefs markerIds={m} />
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
            <line x1="74" y1="135" x2="74" y2="59" className="stroke-emerald-600 dark:stroke-emerald-400 svg-flow-line" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />
            <line x1="292" y1="59" x2="292" y2="135" className="stroke-sky-600 dark:stroke-sky-400 svg-flow-line" strokeWidth="2" markerEnd={`url(#${m.arrowSky})`} />
            <text x="58" y="98" textAnchor="middle" transform="rotate(-90 58 98)" className="fill-emerald-700 dark:fill-emerald-300 text-[9.5px] font-bold">Read Queue ↑</text>
            <text x="309" y="98" textAnchor="middle" transform="rotate(90 309 98)" className="fill-sky-700 dark:fill-sky-300 text-[9.5px] font-bold">Write Queue ↑</text>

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
                <rect x="400" y={row.y} width="260" height="24" rx="5" className={row.cls} />
                <text x="530" y={row.y + 16} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-semibold">
                  {row.label}
                </text>
              </g>
            ))}
            <line x1="676" y1="50" x2="676" y2="132" className="stroke-crimson-600 dark:stroke-crimson-400" strokeWidth="1.9" markerEnd={`url(#${m.arrowRed})`} />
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
