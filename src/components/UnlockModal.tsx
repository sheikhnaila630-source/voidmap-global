import { CheckCircle2, X } from 'lucide-react';
import type { ModuleId, UnlockedModulesState } from '../types/voidmap';
import { BUNDLE_PRICE, MODULE_PRICING } from '../utils/voidmapLogic';

interface UnlockModalProps {
  targetModule: ModuleId | null;
  unlocked: UnlockedModulesState;
  onClose: () => void;
  onConfirmUnlock: (target: ModuleId | 'bundle') => void;
}

const MODULE_META: Record<
  ModuleId,
  { name: string; description: string; deliverables: string[] }
> = {
  radar: {
    name: 'Blindspot Radar Pro',
    description:
      'Unlock all global fragility dossiers across Energy, Water, Bio-Resilience, Supply Chain, and Sovereign Tech.',
    deliverables: [
      'Full access to all 140+ country blindspot matrices',
      'Structural root-cause breakdowns & leading signals',
      'Direct mitigation-to-Thought Registry export',
    ],
  },
  vault: {
    name: 'Unbuilt Vault Pro',
    description:
      'Access the complete archive of shelved high-readiness patents, capital estimates, and deployment blueprints.',
    deliverables: [
      'All shelved R&D technical specification sheets',
      'Why-shelved institutional post-mortems',
      'One-click spin-off registration in Thought Registry',
    ],
  },
  registry: {
    name: 'Thought Registry Pro',
    description:
      'Enable priority prior-art certificates, unlimited cryptographic seals, and full archival receipts.',
    deliverables: [
      'Verified SHA-256 prior-art JSON certificates',
      'Spin-off provenance linking to Vault blueprints',
      'Persistent local cryptographic ledger',
    ],
  },
};

export function UnlockModal({
  targetModule,
  unlocked,
  onClose,
  onConfirmUnlock,
}: UnlockModalProps) {
  if (!targetModule) return null;

  const meta = MODULE_META[targetModule];
  const singlePrice = MODULE_PRICING[targetModule];
  const alreadyUnlocked = unlocked[targetModule];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unlock-modal-title"
    >
      <div className="w-full max-w-lg rounded-3xl bg-obsidian-900 border border-champagne-500/35 p-7 sm:p-9 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-champagne-400 font-medium">
              Module Activation
            </p>
            <h2 id="unlock-modal-title" className="font-display text-2xl font-semibold text-white">
              {meta.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close unlock dialog"
            className="p-2 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">{meta.description}</p>

        <ul className="space-y-2.5 text-sm text-slate-200 border-y border-white/[0.06] py-5">
          {meta.deliverables.map((line) => (
            <li key={line} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-champagne-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <div className="space-y-3">
          {!alreadyUnlocked ? (
            <button
              type="button"
              onClick={() => onConfirmUnlock(targetModule)}
              className="w-full py-3.5 px-5 rounded-xl bg-champagne-500 hover:bg-champagne-400 text-obsidian-950 font-semibold text-sm transition-colors"
            >
              Activate {meta.name} · ${singlePrice}
            </button>
          ) : (
            <p className="text-sm text-emerald-400 font-medium text-center py-2">
              This module is already unlocked in your workspace.
            </p>
          )}

          {!(unlocked.radar && unlocked.vault && unlocked.registry) ? (
            <button
              type="button"
              onClick={() => onConfirmUnlock('bundle')}
              className="w-full py-3.5 px-5 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 border border-white/10 text-white text-sm font-medium transition-colors"
            >
              Activate Complete VOIDMAP Suite (All 3 Modules) · ${BUNDLE_PRICE}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
