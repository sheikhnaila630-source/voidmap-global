import { History, Share2 } from 'lucide-react';
import type { UnlockedModulesState } from '../types/voidmap';
import { LogoMark } from './LogoMark';

export type SectionNavId =
  | 'voice-section'
  | 'radar-section'
  | 'vault-section'
  | 'registry-section'
  | 'reviews-section';

interface HeaderProps {
  activeSection: SectionNavId;
  onNavigateSection: (sectionId: SectionNavId) => void;
  onSharePlatform: () => void;
  historyCount: number;
  onOpenHistory: () => void;
  unlocked: UnlockedModulesState;
}

const NAV_ITEMS: { id: SectionNavId; label: string }[] = [
  { id: 'voice-section', label: 'Voice Guide' },
  { id: 'radar-section', label: '01. Radar' },
  { id: 'vault-section', label: '02. Vault' },
  { id: 'registry-section', label: '03. Registry' },
  { id: 'reviews-section', label: 'Reviews' },
];

export function Header({
  activeSection,
  onNavigateSection,
  onSharePlatform,
  historyCount,
  onOpenHistory,
  unlocked,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-obsidian-950/90 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-14 h-16 sm:h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('voice-section');
          }}
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400 rounded-xl shrink-0"
        >
          <LogoMark className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-500 group-hover:rotate-12" />
          <span className="font-display text-lg sm:text-xl font-bold tracking-[0.22em] text-white whitespace-nowrap shrink-0">
            VOIDMAP
          </span>
        </a>

        {/* Zone 2: Primary Section Navigation (5 concise links) */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const isUnlocked =
              (item.id === 'radar-section' && unlocked.radar) ||
              (item.id === 'vault-section' && unlocked.vault) ||
              (item.id === 'registry-section' && unlocked.registry);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateSection(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400 ${
                  isActive
                    ? 'bg-white/[0.08] text-champagne-300'
                    : isUnlocked
                      ? 'text-slate-200 hover:text-white'
                      : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Share & History Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onSharePlatform}
            aria-label="Share VOIDMAP"
            className="flex items-center gap-2 px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-obsidian-900 hover:bg-obsidian-800 border border-white/[0.08] hover:border-champagne-500/40 text-xs sm:text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
          >
            <Share2 className="w-4 h-4 text-champagne-400" aria-hidden="true" />
            <span className="hidden sm:inline">Share</span>
          </button>

          <button
            type="button"
            onClick={onOpenHistory}
            aria-label={`Open History (${historyCount} events)`}
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-obsidian-900 hover:bg-obsidian-800 border border-white/[0.08] hover:border-champagne-500/40 text-xs sm:text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
          >
            <History className="w-4 h-4 text-champagne-400" aria-hidden="true" />
            <span>History</span>
            <span
              data-testid="history-count-badge"
              className="font-mono tabular-nums text-xs font-semibold text-champagne-300"
            >
              {historyCount}
            </span>
          </button>
        </div>
      </div>

      {/* Compact Mobile Navigation Strip */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden border-t border-white/[0.05] px-4 py-1.5 flex items-center gap-2 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateSection(item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                isActive ? 'bg-white/[0.09] text-champagne-300' : 'text-slate-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
