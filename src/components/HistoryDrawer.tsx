import { Trash2, X } from 'lucide-react';
import type { HistoryEntry } from '../types/voidmap';
import { formatUtcTimestamp } from '../utils/voidmapLogic';

interface HistoryDrawerProps {
  isOpen: boolean;
  entries: HistoryEntry[];
  onClose: () => void;
  onClearHistory: () => void;
}

const TYPE_LABELS: Record<HistoryEntry['type'], string> = {
  session: 'Session',
  navigation: 'Navigation',
  voice: 'Voice Guide',
  inspection: 'Inspection',
  unlock: 'Pro Unlock',
  seal: 'Thought Seal',
  review: 'Field Review',
  share: 'Share',
};

export function HistoryDrawer({
  isOpen,
  entries,
  onClose,
  onClearHistory,
}: HistoryDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="history-drawer-title"
    >
      <div className="w-full max-w-md h-full bg-obsidian-900 border-l border-white/[0.08] flex flex-col">
        <div className="p-6 sm:p-7 border-b border-white/[0.06] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-champagne-400 font-medium">
              Activity Audit Trail
            </p>
            <h2 id="history-drawer-title" className="font-display text-xl font-semibold text-white">
              Session History ({entries.length})
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close history panel"
            className="p-2.5 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4" data-testid="history-entries-list">
          {entries.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm font-medium text-white">No recorded history yet.</p>
              <p className="text-xs text-slate-400">
                Explore dossiers, play the voice guide, or seal an idea to record activity here.
              </p>
            </div>
          ) : (
            entries.map((entry) => (
              <article
                key={entry.id}
                className="rounded-2xl bg-obsidian-950/85 border border-white/[0.06] p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-medium text-champagne-300 uppercase tracking-wider">
                    {TYPE_LABELS[entry.type]}
                  </span>
                  <time
                    dateTime={entry.timestampIso}
                    className="font-mono tabular-nums text-slate-500"
                  >
                    {formatUtcTimestamp(entry.timestampIso)}
                  </time>
                </div>
                <h3 className="text-sm font-semibold text-white">{entry.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{entry.detail}</p>
              </article>
            ))
          )}
        </div>

        <div className="p-6 border-t border-white/[0.06] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClearHistory}
            disabled={entries.length === 0}
            className="px-4 py-2.5 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 disabled:opacity-40 text-xs font-medium text-slate-300 flex items-center gap-2 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear History</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-champagne-500 hover:bg-champagne-400 text-obsidian-950 text-xs font-semibold transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
