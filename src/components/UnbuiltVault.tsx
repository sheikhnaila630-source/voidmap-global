import { useState } from 'react';
import { Lock, Search, X } from 'lucide-react';
import type { ModuleId, VaultBlueprint, VaultDomain } from '../types/voidmap';
import { MODULE_PRICING, filterVaultBlueprints } from '../utils/voidmapLogic';

interface UnbuiltVaultProps {
  blueprints: VaultBlueprint[];
  isUnlocked: boolean;
  onRequestUnlock: (moduleId: ModuleId) => void;
  onInspectBlueprint: (blueprint: VaultBlueprint) => void;
  onRegisterSpinoff: (blueprint: VaultBlueprint) => void;
}

const DOMAINS: VaultDomain[] = [
  'All Domains',
  'Energy Storage',
  'Materials',
  'Computing',
  'Transit',
  'Water & Climate',
  'Civic Infra',
];

export function UnbuiltVault({
  blueprints,
  isUnlocked,
  onRequestUnlock,
  onInspectBlueprint,
  onRegisterSpinoff,
}: UnbuiltVaultProps) {
  const [query, setQuery] = useState('');
  const [domain, setDomain] = useState<VaultDomain>('All Domains');
  const [selectedBlueprint, setSelectedBlueprint] = useState<VaultBlueprint | null>(null);

  const filtered = filterVaultBlueprints(blueprints, query, domain);

  const handleOpenBlueprint = (bp: VaultBlueprint) => {
    if (!bp.isFreePreview && !isUnlocked) {
      onRequestUnlock('vault');
      return;
    }
    setSelectedBlueprint(bp);
    onInspectBlueprint(bp);
  };

  return (
    <section id="vault-section" aria-label="Unbuilt Vault" className="scroll-mt-24 space-y-10 rounded-3xl bg-obsidian-900/55 border border-white/[0.07] p-7 sm:p-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.06] pb-8">
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-champagne-400 uppercase tracking-[0.22em] font-medium">
            <span>02 · Unbuilt Vault</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className={isUnlocked ? 'text-emerald-400' : 'text-champagne-300'}>
              {isUnlocked ? 'Full Blueprint Archive Active' : `2 Free Previews · Pro $${MODULE_PRICING.vault}`}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            Stranded Breakthroughs Ready to Build
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            High-readiness patents and laboratory prototypes shelved due to timing or market cycles,
            documented with technical specs and pilot execution paths.
          </p>
        </div>

        {!isUnlocked ? (
          <button
            type="button"
            onClick={() => onRequestUnlock('vault')}
            className="px-6 py-3.5 rounded-xl bg-champagne-500 hover:bg-champagne-400 text-obsidian-950 font-semibold text-sm whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
          >
            Unlock Full Vault Archive · ${MODULE_PRICING.vault}
          </button>
        ) : null}
      </div>

      {/* Filters */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
          role="group"
          aria-label="Filter blueprints by domain"
        >
          {DOMAINS.map((d) => {
            const active = domain === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => setDomain(d)}
                aria-pressed={active}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-champagne-500 text-obsidian-950 font-semibold'
                    : 'bg-obsidian-900 text-slate-400 hover:text-white border border-white/[0.06]'
                }`}
              >
                {d}
              </button>
            );
          })}
        </div>

        <div className="relative w-full xl:w-80 shrink-0">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="vault-search" className="sr-only">
            Search unbuilt vault blueprints
          </label>
          <input
            id="vault-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blueprint code or tech..."
            className="w-full rounded-xl bg-obsidian-900 border border-white/10 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-champagne-400 transition-colors"
          />
        </div>
      </div>

      {/* Blueprint Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-obsidian-900/60 border border-white/[0.07] p-12 text-center space-y-4">
          <p className="font-display text-xl text-white">No blueprints match your current filter.</p>
          <p className="text-sm text-slate-400">
            Clear your search query or view all technical domains.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setDomain('All Domains');
            }}
            className="px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-sm font-medium text-white transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((bp) => {
            const locked = !bp.isFreePreview && !isUnlocked;
            return (
              <article
                key={bp.id}
                className="rounded-3xl bg-obsidian-900/75 border border-white/[0.07] p-7 flex flex-col justify-between gap-6 hover:border-champagne-500/30 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-slate-300">
                      {bp.code} <span aria-hidden="true">·</span> {bp.domain}
                    </span>
                    <span className="font-mono tabular-nums text-champagne-300">
                      {bp.isFreePreview
                        ? 'Free Preview'
                        : isUnlocked
                          ? 'Unlocked'
                          : 'Pro Locked'}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-white leading-snug">
                    {bp.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">{bp.summary}</p>

                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.06] text-xs">
                    <div>
                      <span className="block text-slate-500">Readiness</span>
                      <span className="font-mono tabular-nums text-sm font-semibold text-champagne-300">
                        {bp.readinessPct}%
                      </span>
                    </div>
                    <div>
                      <span className="block text-slate-500">Origin</span>
                      <span className="font-mono tabular-nums text-sm font-semibold text-white">
                        {bp.originYear}
                      </span>
                    </div>
                    <div>
                      <span className="block text-slate-500">Pilot</span>
                      <span className="font-mono tabular-nums text-xs font-medium text-slate-200">
                        {bp.capitalEstimate}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenBlueprint(bp)}
                  className={`w-full py-3.5 px-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400 ${
                    locked
                      ? 'bg-obsidian-850 hover:bg-champagne-500 hover:text-obsidian-950 text-champagne-300 border border-champagne-500/30'
                      : 'bg-white/[0.07] hover:bg-champagne-500 hover:text-obsidian-950 text-white'
                  }`}
                >
                  {locked ? (
                    <>
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      <span>Unlock Blueprint · ${MODULE_PRICING.vault}</span>
                    </>
                  ) : (
                    <span>Inspect Technical Blueprint →</span>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* Blueprint Technical Modal */}
      {selectedBlueprint ? (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vault-modal-title"
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-obsidian-900 border border-white/10 p-7 sm:p-9 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-mono text-champagne-400 uppercase tracking-widest">
                  {selectedBlueprint.code} · {selectedBlueprint.domain}
                </p>
                <h3 id="vault-modal-title" className="font-display text-2xl font-semibold text-white">
                  {selectedBlueprint.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBlueprint(null)}
                aria-label="Close blueprint modal"
                className="p-2 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/[0.06] text-xs">
              <div>
                <span className="text-slate-500 block">Readiness</span>
                <span className="font-mono tabular-nums text-lg font-semibold text-champagne-300">
                  {selectedBlueprint.readinessPct}%
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Origin Year</span>
                <span className="font-mono tabular-nums text-lg font-semibold text-white">
                  {selectedBlueprint.originYear}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Pilot Capital</span>
                <span className="font-mono tabular-nums text-sm font-medium text-slate-200">
                  {selectedBlueprint.capitalEstimate}
                </span>
              </div>
            </div>

            <div className="space-y-5 text-sm leading-relaxed">
              <div className="space-y-1.5">
                <h4 className="font-semibold text-white">Why It Was Shelved</h4>
                <p className="text-slate-300">{selectedBlueprint.whyShelved}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-white">Core Technical Specifications</h4>
                <ul className="space-y-1.5 text-slate-300 list-disc pl-5">
                  {selectedBlueprint.coreSpecs.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-semibold text-white">Recommended Execution Path</h4>
                <p className="text-champagne-300/95">{selectedBlueprint.executionPath}</p>
              </div>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedBlueprint(null)}
                className="px-5 py-3 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 text-sm font-medium text-slate-300"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const bp = selectedBlueprint;
                  setSelectedBlueprint(null);
                  onRegisterSpinoff(bp);
                }}
                className="px-5 py-3 rounded-xl bg-champagne-500 hover:bg-champagne-400 text-obsidian-950 font-semibold text-sm whitespace-nowrap transition-colors"
              >
                Claim &amp; Register Spin-Off →
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
