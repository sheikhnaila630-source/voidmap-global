import { useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import type { BlindspotItem, SealedThought, VaultBlueprint } from '../types/voidmap';
import { searchVoidmapGlobal } from '../utils/voidmapLogic';

interface GlobalSearchBarProps {
  thoughts: SealedThought[];
  blindspots: BlindspotItem[];
  blueprints: VaultBlueprint[];
  onNavigateSection: (sectionId: 'radar-section' | 'vault-section' | 'registry-section') => void;
}

export function GlobalSearchBar({
  thoughts,
  blindspots,
  blueprints,
  onNavigateSection,
}: GlobalSearchBarProps) {
  const [query, setQuery] = useState('');

  const trimmed = query.trim();
  const results = searchVoidmapGlobal(query, { thoughts, blindspots, blueprints });

  return (
    <section
      aria-label="Instant Global Registry & ID Search"
      className="rounded-3xl bg-obsidian-900/80 border border-white/[0.08] p-6 sm:p-8 space-y-4"
    >
      <label
        htmlFor="global-search"
        className="block text-xs uppercase tracking-[0.22em] text-champagne-400 font-medium"
      >
        Instant Global Registry &amp; ID Search
      </label>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="global-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search User ID (e.g. VM-ID-804), Author (Dr. A. Mensah, N. Sheikh), or SHA-256 Hash..."
            className="w-full rounded-xl bg-obsidian-950 border border-champagne-500/35 pl-11 pr-4 py-3.5 text-sm sm:text-base text-white placeholder:text-slate-500 focus:outline-none focus:border-champagne-400 transition-colors"
          />
        </div>

        <button
          type="button"
          onClick={() => setQuery('')}
          disabled={!query}
          className="px-5 py-3.5 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 disabled:opacity-45 border border-white/10 text-sm font-medium text-slate-200 flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
          <span>Clear</span>
        </button>
      </div>

      {trimmed ? (
        <div
          className="pt-2 space-y-2.5"
          data-testid="global-search-results"
          aria-live="polite"
        >
          {results.length === 0 ? (
            <p className="rounded-xl bg-obsidian-950/90 border border-white/[0.06] px-5 py-4 text-sm text-slate-400">
              No VOIDMAP records matched &ldquo;{trimmed}&rdquo;. Try an ID like VM-ID-804, blueprint code VM-014, or an author name.
            </p>
          ) : (
            results.map((item) => (
              <div
                key={`${item.kind}-${item.id}`}
                className="rounded-xl bg-obsidian-850/90 border border-white/[0.08] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-champagne-300">
                      {item.codeOrId}
                    </span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="text-slate-400">{item.meta}</span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-white truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-400 truncate">{item.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateSection(item.targetSectionId)}
                  className="px-4 py-2.5 rounded-xl bg-champagne-500 hover:bg-champagne-400 text-obsidian-950 text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Jump to Section</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>
      ) : null}
    </section>
  );
}
