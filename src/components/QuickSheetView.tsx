import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  List,
  Printer,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { GLOSSARY_BANK } from '../data/glossaryBank';
import { CHAPTER_META } from '../data/mcqBank';
import { GlossaryTerm, TopicId } from '../types/exam';

interface QuickSheetViewProps {
  onOpenLesson: (lessonId: string) => void;
}

type UnitFilter = 'u45' | 'all' | 'u1' | 'u2' | 'u3' | 'u4' | 'u5';
type DensityMode = 'short' | 'detailed';

const UNIT_FILTERS: { id: UnitFilter; label: string; topics: TopicId[] }[] = [
  {
    id: 'u45',
    label: 'Units 4–5 (Ch. 8–12)',
    topics: ['ch8', 'ch9', 'ch10', 'ch11', 'ch12'],
  },
  {
    id: 'all',
    label: 'All (Ch. 1–12)',
    topics: ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10', 'ch11', 'ch12'],
  },
  { id: 'u1', label: 'Unit 1 (Ch. 1–2)', topics: ['ch1', 'ch2'] },
  { id: 'u2', label: 'Unit 2 (Ch. 3–4, 6–7)', topics: ['ch3', 'ch4', 'ch6', 'ch7'] },
  { id: 'u3', label: 'Unit 3 (Ch. 5)', topics: ['ch5'] },
  { id: 'u4', label: 'Unit 4 (Ch. 8)', topics: ['ch8'] },
  { id: 'u5', label: 'Unit 5 (Ch. 9–12)', topics: ['ch9', 'ch10', 'ch11', 'ch12'] },
];

function highlightText(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark
        key={idx}
        className="rounded-xs bg-amber-200/80 px-0.5 text-slate-950 dark:bg-amber-400/35 dark:text-amber-100"
      >
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export const QuickSheetView: React.FC<QuickSheetViewProps> = ({ onOpenLesson }) => {
  const [unitFilter, setUnitFilter] = useState<UnitFilter>('u45');
  const [density, setDensity] = useState<DensityMode>('short');
  const [hideMeanings, setHideMeanings] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const [query, setQuery] = useState('');
  const [matchCursor, setMatchCursor] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeJumpId, setActiveJumpId] = useState<string | null>(null);

  const searchContainerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const jumpTimerRef = useRef<number | null>(null);

  const activeTopics = useMemo(() => {
    return UNIT_FILTERS.find((u) => u.id === unitFilter)?.topics ?? UNIT_FILTERS[0].topics;
  }, [unitFilter]);

  const groupedChapters = useMemo(() => {
    return activeTopics.map((topicId) => {
      const items = GLOSSARY_BANK.filter((item) => item.topic === topicId);
      return {
        topicId,
        meta: CHAPTER_META[topicId],
        items,
      };
    });
  }, [activeTopics]);

  const visibleTerms = useMemo(
    () => groupedChapters.flatMap((g) => g.items),
    [groupedChapters]
  );

  const searchMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [] as GlossaryTerm[];
    return visibleTerms.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.shortMeaning.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query, visibleTerms]);

  useEffect(() => {
    setMatchCursor(0);
  }, [query, unitFilter]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    return () => {
      if (jumpTimerRef.current !== null) {
        window.clearTimeout(jumpTimerRef.current);
      }
    };
  }, []);

  const jumpToTerm = (termId: string) => {
    const el = rowRefs.current[termId];
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setActiveJumpId(termId);
    if (jumpTimerRef.current !== null) {
      window.clearTimeout(jumpTimerRef.current);
    }
    jumpTimerRef.current = window.setTimeout(() => {
      setActiveJumpId((prev) => (prev === termId ? null : prev));
    }, 1800);
  };

  const stepMatch = (delta: number) => {
    if (!searchMatches.length) return;
    const nextIdx =
      (matchCursor + delta + searchMatches.length) % searchMatches.length;
    setMatchCursor(nextIdx);
    jumpToTerm(searchMatches[nextIdx].id);
  };

  const handleJumpChapter = (topicId: TopicId) => {
    const target = document.getElementById(`qs-${topicId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleRowReveal = (id: string) => {
    if (!hideMeanings) return;
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAllVisible = () => {
    const next: Record<string, boolean> = {};
    visibleTerms.forEach((t) => {
      next[t.id] = true;
    });
    setRevealedIds(next);
  };

  const trimmedQuery = query.trim();

  return (
    <div className="min-w-0 space-y-5">
      {/* Page Header & Top Controls */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Rapid Exam Reference · Units 1–5 · Chapters 1–12
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
              Operating Systems Quick Sheet
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              All {GLOSSARY_BANK.length} core textbook and lecture terms condensed into direct
              one-line meanings by chapter. Switch to Detailed for full notes, or hide meanings to
              self-test line by line.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            {/* Short Summary vs Detailed Toggle */}
            <div className="grid grid-cols-2 rounded-md border border-slate-300 bg-slate-100 p-0.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setDensity('short')}
                className={`inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded px-2.5 py-1.5 transition-colors ${
                  density === 'short'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>Short Summary</span>
              </button>
              <button
                type="button"
                onClick={() => setDensity('detailed')}
                className={`inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded px-2.5 py-1.5 transition-colors ${
                  density === 'detailed'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Detailed</span>
              </button>
            </div>

            {/* Self-test Toggle */}
            <button
              type="button"
              onClick={() => {
                setHideMeanings((prev) => !prev);
                setRevealedIds({});
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                hideMeanings
                  ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {hideMeanings ? (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>Show Meanings</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>Hide Meanings</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Unit Filter Row + Search Jump Box */}
        <div className="no-print mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {UNIT_FILTERS.map((u) => {
              const cnt = GLOSSARY_BANK.filter((item) => u.topics.includes(item.topic)).length;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setUnitFilter(u.id)}
                  className={`shrink-0 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors tabular-nums ${
                    unitFilter === u.id
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500'
                  }`}
                >
                  {u.label} ({cnt})
                </button>
              );
            })}
          </div>

          {/* Jump-to Search Bar */}
          <div ref={searchContainerRef} className="relative w-full lg:w-96">
            <div className="flex items-center rounded-md border border-slate-300 bg-white focus-within:border-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:focus-within:border-sky-400">
              <Search className="ml-3 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onFocus={() => {
                  if (trimmedQuery) setDropdownOpen(true);
                }}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(Boolean(e.target.value.trim()));
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (searchMatches.length) {
                      stepMatch(e.shiftKey ? -1 : 1);
                      setDropdownOpen(false);
                    }
                  } else if (e.key === 'Escape') {
                    setDropdownOpen(false);
                    if (trimmedQuery) {
                      setQuery('');
                    } else {
                      searchInputRef.current?.blur();
                    }
                  }
                }}
                placeholder="Jump to term or keyword..."
                className="min-w-0 flex-1 bg-transparent px-2.5 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
              />
              {trimmedQuery && (
                <div className="flex shrink-0 items-center gap-0.5 pr-1.5">
                  <span className="px-1.5 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    {searchMatches.length > 0
                      ? `${matchCursor + 1}/${searchMatches.length}`
                      : '0/0'}
                  </span>
                  <button
                    type="button"
                    aria-label="Previous match"
                    disabled={searchMatches.length === 0}
                    onClick={() => stepMatch(-1)}
                    className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-35 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                  >
                    <ChevronUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next match"
                    disabled={searchMatches.length === 0}
                    onClick={() => stepMatch(1)}
                    className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-35 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setQuery('');
                      setDropdownOpen(false);
                      searchInputRef.current?.focus();
                    }}
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Search Jump Dropdown */}
            {dropdownOpen && trimmedQuery && (
              <div className="absolute right-0 z-30 mt-1.5 max-h-72 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
                {searchMatches.length === 0 ? (
                  <div className="px-3 py-3 text-xs text-slate-500 dark:text-slate-400">
                    No matching terms in the selected unit scope.
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                    {searchMatches.map((m, idx) => (
                      <li key={m.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setMatchCursor(idx);
                            setDropdownOpen(false);
                            jumpToTerm(m.id);
                          }}
                          className={`flex w-full items-start justify-between gap-3 px-3 py-2 text-left text-xs transition-colors ${
                            idx === matchCursor
                              ? 'bg-sky-50 text-sky-950 dark:bg-sky-950/60 dark:text-sky-100'
                              : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/70'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-slate-900 dark:text-slate-100">
                              {highlightText(m.term, trimmedQuery)}
                            </div>
                            <div className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                              {m.shortMeaning}
                            </div>
                          </div>
                          <span className="shrink-0 font-mono text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                            {CHAPTER_META[m.topic].chapterShort}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Chapter Quick-Jump Strip & Self-Test Helpers */}
        <div className="no-print mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Jump:
            </span>
            {groupedChapters.map(({ topicId, meta }) => (
              <button
                key={topicId}
                type="button"
                onClick={() => handleJumpChapter(topicId)}
                className="shrink-0 whitespace-nowrap rounded px-2 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                {meta.chapterShort}
              </button>
            ))}
          </div>

          {hideMeanings && (
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={revealAllVisible}
                className="shrink-0 whitespace-nowrap font-semibold text-sky-700 hover:underline dark:text-sky-400"
              >
                Reveal All
              </button>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <button
                type="button"
                onClick={() => setRevealedIds({})}
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Chapter Quick-Sheet Tables */}
      <div className="space-y-5">
        {groupedChapters.map(({ topicId, meta, items }) => (
          <section
            key={topicId}
            id={`qs-${topicId}`}
            className="scroll-mt-20 overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          >
            <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 bg-slate-50/90 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <h2 className="font-display text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100">
                  {meta.chapterTitle}
                </h2>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {meta.unitShort} · {meta.unitTitle}
                </span>
              </div>
              <span className="text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                {items.length} terms
              </span>
            </header>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {items.map((item) => {
                const isConcealed = hideMeanings && !revealedIds[item.id];
                const isJumped = activeJumpId === item.id;

                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      rowRefs.current[item.id] = el;
                    }}
                    onClick={hideMeanings ? () => toggleRowReveal(item.id) : undefined}
                    className={`px-4 transition-colors ${
                      density === 'short' ? 'py-2.5' : 'py-3.5'
                    } ${hideMeanings ? 'cursor-pointer select-none hover:bg-slate-50 dark:hover:bg-slate-800/40' : ''} ${
                      isJumped
                        ? 'bg-amber-50/90 ring-2 ring-inset ring-amber-400 dark:bg-amber-950/30 dark:ring-amber-500/70'
                        : ''
                    }`}
                  >
                    {density === 'short' ? (
                      <div className="grid gap-1 sm:grid-cols-[minmax(14rem,34%)_1fr] sm:items-baseline sm:gap-4">
                        <div className="min-w-0 font-semibold text-slate-900 text-sm leading-snug dark:text-slate-100">
                          {highlightText(item.term, trimmedQuery)}
                        </div>
                        <div className="min-w-0 text-sm leading-snug text-slate-700 dark:text-slate-300">
                          {isConcealed ? (
                            <span className="text-xs font-medium italic text-slate-400 dark:text-slate-500">
                              Hidden — click row to reveal
                            </span>
                          ) : (
                            highlightText(item.shortMeaning, trimmedQuery)
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="min-w-0">
                            <span className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                              {highlightText(item.term, trimmedQuery)}
                            </span>
                            <span className="ml-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                              · {item.category}
                            </span>
                          </div>
                          {item.lessonId && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenLesson(item.lessonId!);
                              }}
                              className="no-print inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-sky-700 hover:underline dark:text-sky-400"
                            >
                              <span>Lesson</span>
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          )}
                        </div>

                        {isConcealed ? (
                          <div className="text-xs font-medium italic text-slate-400 dark:text-slate-500">
                            Hidden — click row to reveal short meaning and full note
                          </div>
                        ) : (
                          <>
                            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                              {highlightText(item.shortMeaning, trimmedQuery)}
                            </p>
                            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                              {highlightText(item.definition, trimmedQuery)}
                            </p>
                            {item.examTip && (
                              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                <strong className="font-semibold text-slate-800 dark:text-slate-200">
                                  Exam Note:{' '}
                                </strong>
                                {item.examTip}
                              </p>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
