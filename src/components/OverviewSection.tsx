import type { ModuleId, TabId, UnlockedModulesState } from '../types/voidmap';
import { MODULE_PRICING } from '../utils/voidmapLogic';

interface OverviewSectionProps {
  unlocked: UnlockedModulesState;
  sealedCount: number;
  radarCount: number;
  vaultCount: number;
  onSelectTab: (tab: TabId) => void;
  onRequestUnlock: (moduleId: ModuleId) => void;
}

export function OverviewSection({
  unlocked,
  sealedCount,
  radarCount,
  vaultCount,
  onSelectTab,
  onRequestUnlock,
}: OverviewSectionProps) {
  return (
    <section aria-label="VOIDMAP Overview" className="space-y-14">
      {/* Hero Thesis */}
      <div className="max-w-3xl space-y-5">
        <p className="text-xs uppercase tracking-[0.28em] text-champagne-400 font-medium">
          Unbuilt Intelligence · Category-Creating Platform
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
          Discover what the world has <span className="text-champagne-300">not built yet.</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-light max-w-[65ch]">
          Every platform on the internet indexes the past. VOIDMAP maps global blindspots,
          rescues abandoned breakthroughs, and cryptographically seals original human ideas
          before corporations claim them.
        </p>
      </div>

      {/* Three Spacious Pillar Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Card 1: Blindspot Radar */}
        <article className="rounded-3xl bg-obsidian-900/75 border border-white/[0.07] p-8 sm:p-9 flex flex-col justify-between gap-8 hover:border-champagne-500/35 transition-colors duration-200">
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">01 · Intelligence</span>
              <span
                className={`font-mono tabular-nums font-medium ${
                  unlocked.radar ? 'text-emerald-400' : 'text-champagne-300'
                }`}
              >
                {unlocked.radar ? 'Unlocked · Full Access' : `Locked · $${MODULE_PRICING.radar}`}
              </span>
            </div>

            <h3 className="font-display text-2xl font-semibold text-white">Blindspot Radar</h3>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Reveals hidden economic, political, and infrastructure risks across{' '}
              <span className="font-mono tabular-nums text-slate-200">{radarCount}</span> deep
              global dossiers before critical systems fracture.
            </p>

            <div className="pt-3 border-t border-white/[0.06] space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Free Preview · Global Energy Grid</span>
                <span className="font-mono tabular-nums text-champagne-400">68% Blindspot</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-obsidian-800 overflow-hidden">
                <div className="w-[68%] h-full bg-champagne-400 rounded-full" />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => onSelectTab('radar')}
              className="flex-1 py-3.5 px-5 rounded-xl bg-white/[0.07] hover:bg-champagne-500 hover:text-obsidian-950 text-white font-medium text-sm whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
            >
              Open Blindspot Radar →
            </button>
            {!unlocked.radar ? (
              <button
                type="button"
                onClick={() => onRequestUnlock('radar')}
                className="py-3.5 px-4 rounded-xl border border-champagne-500/35 text-champagne-300 hover:bg-champagne-500/10 text-sm font-medium whitespace-nowrap transition-colors"
              >
                Unlock
              </button>
            ) : null}
          </div>
        </article>

        {/* Card 2: Unbuilt Vault */}
        <article className="rounded-3xl bg-obsidian-900/75 border border-white/[0.07] p-8 sm:p-9 flex flex-col justify-between gap-8 hover:border-champagne-500/35 transition-colors duration-200">
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">02 · Blueprints</span>
              <span
                className={`font-mono tabular-nums font-medium ${
                  unlocked.vault ? 'text-emerald-400' : 'text-champagne-300'
                }`}
              >
                {unlocked.vault ? 'Unlocked · Full Access' : `Locked · $${MODULE_PRICING.vault}`}
              </span>
            </div>

            <h3 className="font-display text-2xl font-semibold text-white">Unbuilt Vault</h3>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Rescues{' '}
              <span className="font-mono tabular-nums text-slate-200">{vaultCount}</span> shelved
              scientific patents and stranded hardware blueprints ready for modern capital
              execution.
            </p>

            <div className="pt-3 border-t border-white/[0.06] space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Free Preview · Basalt Thermal Buffer</span>
                <span className="font-mono tabular-nums text-champagne-400">84% Readiness</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-obsidian-800 overflow-hidden">
                <div className="w-[84%] h-full bg-champagne-400 rounded-full" />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => onSelectTab('vault')}
              className="flex-1 py-3.5 px-5 rounded-xl bg-white/[0.07] hover:bg-champagne-500 hover:text-obsidian-950 text-white font-medium text-sm whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
            >
              Open Unbuilt Vault →
            </button>
            {!unlocked.vault ? (
              <button
                type="button"
                onClick={() => onRequestUnlock('vault')}
                className="py-3.5 px-4 rounded-xl border border-champagne-500/35 text-champagne-300 hover:bg-champagne-500/10 text-sm font-medium whitespace-nowrap transition-colors"
              >
                Unlock
              </button>
            ) : null}
          </div>
        </article>

        {/* Card 3: Thought Registry */}
        <article className="rounded-3xl bg-obsidian-900/75 border border-white/[0.07] p-8 sm:p-9 flex flex-col justify-between gap-8 hover:border-champagne-500/35 transition-colors duration-200">
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">03 · Prior Art</span>
              <span
                className={`font-mono tabular-nums font-medium ${
                  unlocked.registry ? 'text-emerald-400' : 'text-champagne-300'
                }`}
              >
                {unlocked.registry
                  ? 'Pro Certificate Active'
                  : `Free Seal · Pro $${MODULE_PRICING.registry}`}
              </span>
            </div>

            <h3 className="font-display text-2xl font-semibold text-white">Thought Registry</h3>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Cryptographically timestamps, SHA-256 hashes, and anchors your original human
              inventions with verifiable prior-art receipts.
            </p>

            <div className="pt-3 border-t border-white/[0.06] space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Active Sealed Records</span>
                <span className="font-mono tabular-nums text-champagne-400">
                  {sealedCount} Sealed
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-obsidian-800 overflow-hidden">
                <div
                  className="h-full bg-champagne-400 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.max(20, sealedCount * 22))}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => onSelectTab('registry')}
              className="flex-1 py-3.5 px-5 rounded-xl bg-champagne-500 hover:bg-champagne-400 text-obsidian-950 font-semibold text-sm whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
            >
              Seal an Idea →
            </button>
            {!unlocked.registry ? (
              <button
                type="button"
                onClick={() => onRequestUnlock('registry')}
                className="py-3.5 px-4 rounded-xl border border-champagne-500/35 text-champagne-300 hover:bg-champagne-500/10 text-sm font-medium whitespace-nowrap transition-colors"
              >
                Pro
              </button>
            ) : null}
          </div>
        </article>
      </div>
    </section>
  );
}
