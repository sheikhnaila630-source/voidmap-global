import { useState } from 'react';
import { Lock, Search, X } from 'lucide-react';
import type { BlindspotItem, BlindspotSector, ModuleId } from '../types/voidmap';
import { MODULE_PRICING, filterBlindspots } from '../utils/voidmapLogic';

interface BlindspotRadarProps {
  items: BlindspotItem[];
  isUnlocked: boolean;
  onRequestUnlock: (moduleId: ModuleId) => void;
  onInspectDossier: (item: BlindspotItem) => void;
  onDraftFromMitigation: (title: string, domain: string, mechanism: string) => void;
}

const SECTORS: BlindspotSector[] = [
  'All Sectors',
  'Energy & Grid',
  'Supply Chain',
  'Sovereign Tech',
  'Climate & Water',
  'Bio-Resilience',
  'Governance',
];

export function BlindspotRadar({
  items,
  isUnlocked,
  onRequestUnlock,
  onInspectDossier,
  onDraftFromMitigation,
}: BlindspotRadarProps) {
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState<BlindspotSector>('All Sectors');
  const [selectedItem, setSelectedItem] = useState<BlindspotItem | null>(null);

  const filtered = filterBlindspots(items, query, sector);

  const handleOpenDossier = (item: BlindspotItem) => {
    if (!item.isFreePreview && !isUnlocked) {
      onRequestUnlock('radar');
      return;
    }
    setSelectedItem(item);
    onInspectDossier(item);
  };

  return (
    <section id="radar-section" aria-label="Blindspot Radar" className="scroll-mt-24 space-y-10 rounded-3xl bg-obsidian-900/55 border border-white/[0.07] p-7 sm:p-10">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.06] pb-8">
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-champagne-400 uppercase tracking-[0.22em] font-medium">
            <span>01 · The Blindspot Radar</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className={isUnlocked ? 'text-emerald-400' : 'text-champagne-300'}>
              {isUnlocked ? 'Pro Access Unlocked' : `2 Free Previews · Pro Access $${MODULE_PRICING.radar}`}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            Truth Mirror for Global Leaders &amp; Founders
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Inspect systemic fragilities absent from mainstream forecasts. Filter by sector or
            region to open full root-cause dossiers and unbuilt mitigation pathways.
          </p>
        </div>

        {!isUnlocked ? (
          <button
            type="button"
            onClick={() => onRequestUnlock('radar')}
            className="px-6 py-3.5 rounded-xl bg-champagne-500 hover:bg-champagne-400 text-obsidian-950 font-semibold text-sm whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
          >
            Unlock All Radar Dossiers · ${MODULE_PRICING.radar}
          </button>
        ) : null}
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
          role="group"
          aria-label="Filter blindspots by sector"
        >
          {SECTORS.map((itemSector) => {
            const active = sector === itemSector;
            return (
              <button
                key={itemSector}
                type="button"
                onClick={() => setSector(itemSector)}
                aria-pressed={active}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-champagne-500 text-obsidian-950 font-semibold'
                    : 'bg-obsidian-900 text-slate-400 hover:text-white border border-white/[0.06]'
                }`}
              >
                {itemSector}
              </button>
            );
          })}
        </div>

        <div className="relative w-full xl:w-80 shrink-0">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="radar-search" className="sr-only">
            Search blindspot dossiers
          </label>
          <input
            id="radar-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search region, sector, or signal..."
            className="w-full rounded-xl bg-obsidian-900 border border-white/10 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-champagne-400 transition-colors"
          />
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-obsidian-900/60 border border-white/[0.07] p-12 text-center space-y-4">
          <p className="font-display text-xl text-white">No blindspot dossiers match your filter.</p>
          <p className="text-sm text-slate-400">
            Try clearing the search query or switching back to all global sectors.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSector('All Sectors');
            }}
            className="px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-sm font-medium text-white transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filtered.map((item) => {
            const locked = !item.isFreePreview && !isUnlocked;
            return (
              <article
                key={item.id}
                className="rounded-3xl bg-obsidian-900/75 border border-white/[0.07] p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-champagne-500/30 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                    <span>
                      {item.sector} <span aria-hidden="true">·</span> {item.region}
                    </span>
                    <span className="font-mono tabular-nums text-champagne-300">
                      {item.isFreePreview
                        ? 'Free Preview'
                        : isUnlocked
                          ? 'Unlocked Dossier'
                          : 'Pro Locked'}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">{item.summary}</p>

                  {/* Tabular Metrics Strip */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/[0.06] text-xs">
                    <div>
                      <span className="block text-slate-500">Blindspot Index</span>
                      <span className="font-mono tabular-nums text-base font-semibold text-champagne-300">
                        {item.blindspotScore}%
                      </span>
                    </div>
                    <div>
                      <span className="block text-slate-500">Countries</span>
                      <span className="font-mono tabular-nums text-base font-semibold text-white">
                        {item.countriesAffected}
                      </span>
                    </div>
                    <div>
                      <span className="block text-slate-500">Horizon</span>
                      <span className="font-mono tabular-nums text-sm font-medium text-slate-200">
                        {item.horizonWindow}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenDossier(item)}
                  className={`w-full py-3.5 px-5 rounded-xl text-sm font-medium flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400 ${
                    locked
                      ? 'bg-obsidian-850 hover:bg-champagne-500 hover:text-obsidian-950 text-champagne-300 border border-champagne-500/30'
                      : 'bg-white/[0.07] hover:bg-champagne-500 hover:text-obsidian-950 text-white'
                  }`}
                >
                  {locked ? (
                    <>
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      <span>Unlock Dossier · ${MODULE_PRICING.radar}</span>
                    </>
                  ) : (
                    <span>Inspect Full Dossier →</span>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* Dossier Inspection Modal */}
      {selectedItem ? (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-modal-title"
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-obsidian-900 border border-white/10 p-7 sm:p-9 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs text-champagne-400 uppercase tracking-widest font-medium">
                  {selectedItem.sector} · {selectedItem.region}
                </p>
                <h3 id="dossier-modal-title" className="font-display text-2xl font-semibold text-white">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close dossier modal"
                className="p-2 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/[0.06] text-xs">
              <div>
                <span className="text-slate-500 block">Blindspot Score</span>
                <span className="font-mono tabular-nums text-lg font-semibold text-champagne-300">
                  {selectedItem.blindspotScore}%
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Countries Exposed</span>
                <span className="font-mono tabular-nums text-lg font-semibold text-white">
                  {selectedItem.countriesAffected}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Fracture Window</span>
                <span className="font-mono tabular-nums text-sm font-medium text-slate-200">
                  {selectedItem.horizonWindow}
                </span>
              </div>
            </div>

            <div className="space-y-5 text-sm leading-relaxed">
              <div className="space-y-1.5">
                <h4 className="font-semibold text-white">Structural Root Cause</h4>
                <p className="text-slate-300">{selectedItem.structuralCause}</p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-semibold text-white">Unbuilt Mitigation Opportunity</h4>
                <p className="text-champagne-300/95">{selectedItem.unbuiltMitigation}</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-white">Leading Empirical Signals</h4>
                <ul className="space-y-1.5 text-slate-300 list-disc pl-5">
                  {selectedItem.keySignals.map((sig) => (
                    <li key={sig}>{sig}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-5 py-3 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 text-sm font-medium text-slate-300"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const item = selectedItem;
                  setSelectedItem(null);
                  onDraftFromMitigation(
                    `Mitigation Concept: ${item.title}`,
                    item.sector,
                    item.unbuiltMitigation,
                  );
                }}
                className="px-5 py-3 rounded-xl bg-champagne-500 hover:bg-champagne-400 text-obsidian-950 font-semibold text-sm whitespace-nowrap transition-colors"
              >
                Seal Mitigation in Thought Registry →
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
