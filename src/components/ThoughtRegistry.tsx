import { useEffect, useState } from 'react';
import { Check, Copy, Download, ShieldCheck, X } from 'lucide-react';
import type {
  ModuleId,
  SealedThought,
  ThoughtFormInput,
  ThoughtValidationErrors,
  ThoughtVisibility,
} from '../types/voidmap';
import {
  MODULE_PRICING,
  createSealedThoughtRecord,
  formatUtcTimestamp,
  generateThoughtSealHash,
  validateThoughtInput,
} from '../utils/voidmapLogic';

interface ThoughtRegistryProps {
  thoughts: SealedThought[];
  isProUnlocked: boolean;
  prefillDraft: Partial<ThoughtFormInput> | null;
  onClearPrefill: () => void;
  onAddSealedThought: (thought: SealedThought) => void;
  onRequestUnlock: (moduleId: ModuleId) => void;
}

const DOMAIN_OPTIONS = [
  'Energy Storage',
  'Materials',
  'Computing',
  'Transit',
  'Water & Climate',
  'Bio-Resilience',
  'Civic Infra',
  'Governance',
];

export function ThoughtRegistry({
  thoughts,
  isProUnlocked,
  prefillDraft,
  onClearPrefill,
  onAddSealedThought,
  onRequestUnlock,
}: ThoughtRegistryProps) {
  const [title, setTitle] = useState('');
  const [domain, setDomain] = useState('Energy Storage');
  const [mechanism, setMechanism] = useState('');
  const [author, setAuthor] = useState('');
  const [visibility, setVisibility] = useState<ThoughtVisibility>('Public Timestamped Proof');
  const [sourceBlueprintCode, setSourceBlueprintCode] = useState<string | undefined>(undefined);
  const [errors, setErrors] = useState<ThoughtValidationErrors>({});
  const [isSealing, setIsSealing] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [certificateThought, setCertificateThought] = useState<SealedThought | null>(null);

  useEffect(() => {
    if (!prefillDraft) return;
    if (prefillDraft.title) setTitle(prefillDraft.title);
    if (prefillDraft.domain && DOMAIN_OPTIONS.includes(prefillDraft.domain)) {
      setDomain(prefillDraft.domain);
    }
    if (prefillDraft.mechanism) setMechanism(prefillDraft.mechanism);
    if (prefillDraft.sourceBlueprintCode) {
      setSourceBlueprintCode(prefillDraft.sourceBlueprintCode);
    }
    onClearPrefill();
  }, [prefillDraft, onClearPrefill]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const input: ThoughtFormInput = {
      title,
      domain,
      mechanism,
      author,
      visibility,
      sourceBlueprintCode,
    };

    const validation = validateThoughtInput(input);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSealing(true);
    try {
      const nowIso = new Date().toISOString();
      const hash = await generateThoughtSealHash(input, nowIso);
      const record = createSealedThoughtRecord(input, hash, nowIso);
      onAddSealedThought(record);
      setTitle('');
      setMechanism('');
      setSourceBlueprintCode(undefined);
      setCertificateThought(record);
    } finally {
      setIsSealing(false);
    }
  };

  const handleCopyHash = async (thought: SealedThought) => {
    try {
      await navigator.clipboard.writeText(thought.sealHash);
      setCopiedId(thought.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked in restricted context; ignore silently
    }
  };

  const handleDownloadCertificate = (thought: SealedThought) => {
    const certificate = {
      engine: 'VOIDMAP Thought Registry',
      userId: thought.userId,
      sealId: thought.id,
      title: thought.title,
      domain: thought.domain,
      author: thought.author,
      visibility: thought.visibility,
      sealedAtUtc: thought.sealedAtIso,
      sha256SealHash: thought.sealHash,
      sourceBlueprintCode: thought.sourceBlueprintCode ?? null,
    };
    const blob = new Blob([JSON.stringify(certificate, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${thought.userId}-${thought.id}-certificate.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="registry-section" aria-label="Thought Registry" className="scroll-mt-24 space-y-12 rounded-3xl bg-obsidian-900/55 border border-white/[0.07] p-7 sm:p-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.06] pb-8">
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-champagne-400 uppercase tracking-[0.22em] font-medium">
            <span>03 · Thought Registry</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className={isProUnlocked ? 'text-emerald-400' : 'text-champagne-300'}>
              {isProUnlocked
                ? 'Pro Prior-Art Certificates Active'
                : `Free Cryptographic Seal · Pro $${MODULE_PRICING.registry}`}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            Seal Original Human Ideas Before Claim
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Generate a deterministic SHA-256 timestamp receipt for an invention, architecture, or
            mitigation mechanism and export verifiable proof.
          </p>
        </div>

        {!isProUnlocked ? (
          <button
            type="button"
            onClick={() => onRequestUnlock('registry')}
            className="px-6 py-3.5 rounded-xl border border-champagne-500/40 hover:bg-champagne-500 hover:text-obsidian-950 text-champagne-300 font-semibold text-sm whitespace-nowrap shrink-0 transition-colors"
          >
            Upgrade Registry Pro · ${MODULE_PRICING.registry}
          </button>
        ) : null}
      </div>

      {/* 2-Column Workspace: Seal Form + Sealed Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Seal Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-5 rounded-3xl bg-obsidian-900/80 border border-white/[0.07] p-7 sm:p-8 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-semibold text-white">Create New Seal</h3>
            {sourceBlueprintCode ? (
              <span className="text-xs font-mono text-champagne-300">
                Spin-off · {sourceBlueprintCode}
              </span>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="thought-title" className="block text-xs font-medium text-slate-300">
              Invention or Idea Title
            </label>
            <input
              id="thought-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Cryogenic Acoustic Nitrogen Condenser"
              className="w-full rounded-xl bg-obsidian-950 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-champagne-400"
            />
            {errors.title ? (
              <p role="alert" className="text-xs text-rose-400">
                {errors.title}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="thought-domain" className="block text-xs font-medium text-slate-300">
                Technical Domain
              </label>
              <select
                id="thought-domain"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full rounded-xl bg-obsidian-950 border border-white/10 px-3.5 py-3 text-sm text-white focus:outline-none focus:border-champagne-400"
              >
                {DOMAIN_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-obsidian-900">
                    {opt}
                  </option>
                ))}
              </select>
              {errors.domain ? (
                <p role="alert" className="text-xs text-rose-400">
                  {errors.domain}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="thought-author" className="block text-xs font-medium text-slate-300">
                Author or Alias
              </label>
              <input
                id="thought-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. N. Sheikh"
                className="w-full rounded-xl bg-obsidian-950 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-champagne-400"
              />
              {errors.author ? (
                <p role="alert" className="text-xs text-rose-400">
                  {errors.author}
                </p>
              ) : null}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="thought-mechanism" className="block text-xs font-medium text-slate-300">
              Core Mechanism &amp; Novelty
            </label>
            <textarea
              id="thought-mechanism"
              rows={4}
              value={mechanism}
              onChange={(e) => setMechanism(e.target.value)}
              placeholder="Explain how the system operates and what existing constraint it resolves..."
              className="w-full rounded-xl bg-obsidian-950 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-champagne-400 resize-y"
            />
            {errors.mechanism ? (
              <p role="alert" className="text-xs text-rose-400">
                {errors.mechanism}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-300">Visibility Mode</span>
            <div className="grid grid-cols-2 gap-3" role="group" aria-label="Seal visibility">
              {(['Public Timestamped Proof', 'Private Sealed Hash'] as ThoughtVisibility[]).map(
                (mode) => {
                  const active = visibility === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setVisibility(mode)}
                      aria-pressed={active}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition-colors ${
                        active
                          ? 'border-champagne-400 bg-champagne-500/15 text-champagne-300'
                          : 'border-white/10 bg-obsidian-950 text-slate-400 hover:text-white'
                      }`}
                    >
                      {mode}
                    </button>
                  );
                },
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSealing}
            className="w-full py-3.5 px-5 rounded-xl bg-champagne-500 hover:bg-champagne-400 disabled:opacity-60 text-obsidian-950 font-semibold text-sm flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>{isSealing ? 'Generating SHA-256 Seal...' : 'Seal Thought with SHA-256'}</span>
          </button>
        </form>

        {/* Right: Sealed Ledger */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-semibold text-white">
              Verified Seal Ledger
            </h3>
            <span className="font-mono tabular-nums text-xs text-slate-400">
              {thoughts.length} {thoughts.length === 1 ? 'record' : 'records'}
            </span>
          </div>

          <div className="space-y-4" data-testid="sealed-thoughts-list">
            {thoughts.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-obsidian-900/70 border border-white/[0.07] p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span>
                    <span className="font-mono font-semibold text-champagne-300">{item.userId}</span>{' '}
                    <span aria-hidden="true">·</span> {item.domain}{' '}
                    <span aria-hidden="true">·</span> {item.author}{' '}
                    <span aria-hidden="true">·</span> {item.visibility}
                  </span>
                  <time
                    dateTime={item.sealedAtIso}
                    className="font-mono tabular-nums text-slate-400"
                  >
                    {formatUtcTimestamp(item.sealedAtIso)}
                  </time>
                </div>

                <h4 className="font-display text-lg font-semibold text-white">{item.title}</h4>
                <p className="text-sm text-slate-300 leading-relaxed">{item.mechanism}</p>

                <div className="pt-3 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs text-slate-500 shrink-0">SHA-256</span>
                    <code className="font-mono text-xs text-champagne-300 truncate">
                      {item.sealHash}
                    </code>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyHash(item)}
                      aria-label={`Copy seal hash for ${item.title}`}
                      className="px-3 py-1.5 rounded-lg bg-obsidian-850 hover:bg-obsidian-800 border border-white/10 text-xs text-slate-300 flex items-center gap-1.5 transition-colors"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Hash</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCertificateThought(item)}
                      aria-label={`View seal certificate for ${item.title}`}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.07] hover:bg-champagne-500 hover:text-obsidian-950 text-xs font-medium text-white transition-colors"
                    >
                      Certificate
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Seal Certificate Modal */}
      {certificateThought ? (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <div className="w-full max-w-xl rounded-3xl bg-obsidian-900 border border-champagne-500/35 p-7 sm:p-9 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono uppercase tracking-widest text-champagne-400">
                  Cryptographic Prior-Art Receipt
                </p>
                <h3 id="cert-modal-title" className="font-display text-2xl font-semibold text-white">
                  {certificateThought.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCertificateThought(null)}
                aria-label="Close certificate modal"
                className="p-2 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-2xl bg-obsidian-950 border border-white/[0.07] p-5 space-y-3 text-xs">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Registry User ID</span>
                <span className="font-mono text-champagne-300">{certificateThought.userId}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Seal ID</span>
                <span className="font-mono text-white">{certificateThought.id}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Author</span>
                <span className="text-white">{certificateThought.author}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Timestamp</span>
                <span className="font-mono tabular-nums text-white">
                  {formatUtcTimestamp(certificateThought.sealedAtIso)}
                </span>
              </div>
              <div className="pt-2 border-t border-white/[0.06] space-y-1">
                <span className="text-slate-500 block">SHA-256 Digest</span>
                <code className="font-mono text-[11px] text-champagne-300 break-all block">
                  {certificateThought.sealHash}
                </code>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={() => setCertificateThought(null)}
                className="px-5 py-3 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 text-sm font-medium text-slate-300"
              >
                Done
              </button>
              <button
                type="button"
                onClick={() => handleDownloadCertificate(certificateThought)}
                className="px-5 py-3 rounded-xl bg-champagne-500 hover:bg-champagne-400 text-obsidian-950 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download JSON Receipt</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
