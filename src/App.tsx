import { useCallback, useEffect, useRef, useState } from 'react';
import { BlindspotRadar } from './components/BlindspotRadar';
import { GlobalSearchBar } from './components/GlobalSearchBar';
import { Header, type SectionNavId } from './components/Header';
import { HistoryDrawer } from './components/HistoryDrawer';
import { ReviewsSection } from './components/ReviewsSection';
import { ThoughtRegistry } from './components/ThoughtRegistry';
import { UnbuiltVault } from './components/UnbuiltVault';
import { UnlockModal } from './components/UnlockModal';
import { VoiceGuideStudio } from './components/VoiceGuideStudio';
import {
  BLINDSPOT_DOSSIERS,
  INITIAL_HISTORY,
  INITIAL_REVIEWS,
  INITIAL_SEALED_THOUGHTS,
  VAULT_BLUEPRINTS,
} from './data/catalog';
import type {
  BlindspotItem,
  HistoryEntry,
  ModuleId,
  PlatformReview,
  SealedThought,
  ThoughtFormInput,
  UnlockedModulesState,
  VaultBlueprint,
  VoiceGender,
} from './types/voidmap';
import {
  appendHistoryEntry,
  deriveRegistryUserId,
  unlockModuleState,
} from './utils/voidmapLogic';

const STORAGE_KEYS = {
  lang: 'voidmap_language',
  gender: 'voidmap_voice_gender',
  unlocked: 'voidmap_unlocked_modules',
  thoughts: 'voidmap_sealed_thoughts',
  reviews: 'voidmap_platform_reviews',
  history: 'voidmap_history_entries',
} as const;

function readStoredJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function hydrateThoughts(raw: SealedThought[]): SealedThought[] {
  return raw.map((t) => ({
    ...t,
    userId: t.userId || deriveRegistryUserId(t.sealHash),
  }));
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionNavId>('voice-section');
  const [languageCode, setLanguageCode] = useState<string>(() =>
    readStoredJson(STORAGE_KEYS.lang, 'en-US'),
  );
  const [voiceGender, setVoiceGender] = useState<VoiceGender>(() =>
    readStoredJson<VoiceGender>(STORAGE_KEYS.gender, 'female'),
  );
  const [guideStepIndex, setGuideStepIndex] = useState<number>(0);

  const [unlocked, setUnlocked] = useState<UnlockedModulesState>(() =>
    readStoredJson<UnlockedModulesState>(STORAGE_KEYS.unlocked, {
      radar: false,
      vault: false,
      registry: false,
    }),
  );

  const [sealedThoughts, setSealedThoughts] = useState<SealedThought[]>(() =>
    hydrateThoughts(readStoredJson<SealedThought[]>(STORAGE_KEYS.thoughts, INITIAL_SEALED_THOUGHTS)),
  );

  const [reviews, setReviews] = useState<PlatformReview[]>(() =>
    readStoredJson<PlatformReview[]>(STORAGE_KEYS.reviews, INITIAL_REVIEWS),
  );

  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[]>(() =>
    readStoredJson<HistoryEntry[]>(STORAGE_KEYS.history, INITIAL_HISTORY),
  );

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [unlockTarget, setUnlockTarget] = useState<ModuleId | null>(null);
  const [prefillDraft, setPrefillDraft] = useState<Partial<ThoughtFormInput> | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');
  const toastTimerRef = useRef<ReturnType<typeof globalThis.setTimeout> | null>(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(languageCode));
  }, [languageCode]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.gender, JSON.stringify(voiceGender));
  }, [voiceGender]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.unlocked, JSON.stringify(unlocked));
  }, [unlocked]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.thoughts, JSON.stringify(sealedThoughts));
  }, [sealedThoughts]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(historyEntries));
  }, [historyEntries]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        globalThis.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      globalThis.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = globalThis.setTimeout(() => {
      setToastMessage('');
    }, 2800);
  }, []);

  const recordHistory = useCallback(
    (entry: Omit<HistoryEntry, 'id' | 'timestampIso'>) => {
      setHistoryEntries((prev) => appendHistoryEntry(prev, entry));
    },
    [],
  );

  const scrollToSection = useCallback((sectionId: SectionNavId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSharePlatform = async () => {
    const shareUrl = window.location.href;
    const shareTitle = 'VOIDMAP — The Global Blindspot & Unbuilt Engine';
    const shareText =
      'Explore global blindspots, stranded engineering blueprints, and SHA-256 idea sealing on VOIDMAP.';

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        showToast('Shared VOIDMAP link');
      } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        showToast('VOIDMAP link copied to clipboard');
      } else {
        showToast('Share ready: copy address bar URL');
      }
    } catch {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        try {
          await navigator.clipboard.writeText(shareUrl);
          showToast('VOIDMAP link copied to clipboard');
        } catch {
          showToast('Copy URL from your browser bar to share');
        }
      }
    }

    recordHistory({
      type: 'share',
      title: 'Shared VOIDMAP Platform Link',
      detail: shareUrl,
    });
  };

  const handleGuidePlayed = (languageName: string, stepTitle: string, gender: VoiceGender) => {
    recordHistory({
      type: 'voice',
      title: `Voice Guide Played (${languageName})`,
      detail: `${gender === 'female' ? 'Female' : 'Male'} guide: ${stepTitle}`,
    });
  };

  const handleQuestionAnswered = (question: string, answer: string) => {
    recordHistory({
      type: 'voice',
      title: `Voice Concierge Q&A: ${question.slice(0, 48)}`,
      detail: answer.slice(0, 140),
    });
  };

  const handleConfirmUnlock = (target: ModuleId | 'bundle') => {
    setUnlocked((prev) => unlockModuleState(prev, target));
    setUnlockTarget(null);
    const label =
      target === 'bundle'
        ? 'Complete VOIDMAP Suite'
        : target === 'radar'
          ? 'Blindspot Radar Pro'
          : target === 'vault'
            ? 'Unbuilt Vault Pro'
            : 'Thought Registry Pro';
    showToast(`${label} unlocked`);
    recordHistory({
      type: 'unlock',
      title: `Activated ${label}`,
      detail: 'Pro dossiers, blueprints, and prior-art certificates unlocked in this workspace.',
    });
  };

  const handleInspectDossier = (item: BlindspotItem) => {
    recordHistory({
      type: 'inspection',
      title: `Inspected Radar Dossier: ${item.title}`,
      detail: `${item.sector} · ${item.blindspotScore}% Blindspot Index across ${item.countriesAffected} countries.`,
    });
  };

  const handleInspectBlueprint = (bp: VaultBlueprint) => {
    recordHistory({
      type: 'inspection',
      title: `Inspected Blueprint ${bp.code}: ${bp.title}`,
      detail: `${bp.domain} · ${bp.readinessPct}% Readiness (${bp.capitalEstimate}).`,
    });
  };

  const handleDraftFromMitigation = (title: string, domain: string, mechanism: string) => {
    setPrefillDraft({ title, domain, mechanism });
    scrollToSection('registry-section');
  };

  const handleRegisterSpinoff = (bp: VaultBlueprint) => {
    setPrefillDraft({
      title: `${bp.title} — Commercial Spin-Off`,
      domain: bp.domain,
      mechanism: `${bp.summary} Execution strategy: ${bp.executionPath}`,
      sourceBlueprintCode: bp.code,
    });
    scrollToSection('registry-section');
  };

  const handleAddSealedThought = (record: SealedThought) => {
    setSealedThoughts((prev) => [record, ...prev]);
    showToast(`Sealed ${record.userId}`);
    recordHistory({
      type: 'seal',
      title: `Sealed Idea (${record.userId}): ${record.title}`,
      detail: `SHA-256 ${record.sealHash.slice(0, 16)}... recorded under ${record.visibility}.`,
    });
  };

  const handleAddReview = (review: PlatformReview) => {
    setReviews((prev) => [review, ...prev]);
    showToast('Review published');
    recordHistory({
      type: 'review',
      title: `Published ${review.rating}-Star Review`,
      detail: `${review.authorName} (${review.roleOrg})`,
    });
  };

  const handleClearPrefill = useCallback(() => {
    setPrefillDraft(null);
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-obsidian-950 text-slate-100 ambient-glow">
      <Header
        activeSection={activeSection}
        onNavigateSection={scrollToSection}
        onSharePlatform={handleSharePlatform}
        historyCount={historyEntries.length}
        onOpenHistory={() => setIsHistoryOpen(true)}
        unlocked={unlocked}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-14 space-y-14">
        <GlobalSearchBar
          thoughts={sealedThoughts}
          blindspots={BLINDSPOT_DOSSIERS}
          blueprints={VAULT_BLUEPRINTS}
          onNavigateSection={scrollToSection}
        />

        <VoiceGuideStudio
          languageCode={languageCode}
          voiceGender={voiceGender}
          stepIndex={guideStepIndex}
          onLanguageChange={setLanguageCode}
          onGenderChange={setVoiceGender}
          onStepChange={setGuideStepIndex}
          onGuidePlayed={handleGuidePlayed}
          onQuestionAnswered={handleQuestionAnswered}
        />

        <div className="space-y-14">
          <BlindspotRadar
            items={BLINDSPOT_DOSSIERS}
            isUnlocked={unlocked.radar}
            onRequestUnlock={(id) => setUnlockTarget(id)}
            onInspectDossier={handleInspectDossier}
            onDraftFromMitigation={handleDraftFromMitigation}
          />

          <UnbuiltVault
            blueprints={VAULT_BLUEPRINTS}
            isUnlocked={unlocked.vault}
            onRequestUnlock={(id) => setUnlockTarget(id)}
            onInspectBlueprint={handleInspectBlueprint}
            onRegisterSpinoff={handleRegisterSpinoff}
          />

          <ThoughtRegistry
            thoughts={sealedThoughts}
            isProUnlocked={unlocked.registry}
            prefillDraft={prefillDraft}
            onClearPrefill={handleClearPrefill}
            onAddSealedThought={handleAddSealedThought}
            onRequestUnlock={(id) => setUnlockTarget(id)}
          />

          <ReviewsSection reviews={reviews} onAddReview={handleAddReview} />
        </div>
      </main>

      <footer className="border-t border-white/[0.06] py-8 px-6 sm:px-10 lg:px-14">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>VOIDMAP — The Global Blindspot &amp; Unbuilt Engine</span>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => scrollToSection('voice-section')}
              className="hover:text-champagne-300 transition-colors"
            >
              Voice Guide
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('radar-section')}
              className="hover:text-champagne-300 transition-colors"
            >
              01. Radar
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('vault-section')}
              className="hover:text-champagne-300 transition-colors"
            >
              02. Vault
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('registry-section')}
              className="hover:text-champagne-300 transition-colors"
            >
              03. Registry
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('reviews-section')}
              className="hover:text-champagne-300 transition-colors"
            >
              Reviews
            </button>
          </div>
        </div>
      </footer>

      <HistoryDrawer
        isOpen={isHistoryOpen}
        entries={historyEntries}
        onClose={() => setIsHistoryOpen(false)}
        onClearHistory={() => setHistoryEntries([])}
      />

      <UnlockModal
        targetModule={unlockTarget}
        unlocked={unlocked}
        onClose={() => setUnlockTarget(null)}
        onConfirmUnlock={handleConfirmUnlock}
      />

      {toastMessage ? (
        <div
          role="status"
          aria-live="polite"
          data-testid="voidmap-toast"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-champagne-500 text-obsidian-950 font-semibold text-xs sm:text-sm shadow-2xl shadow-black/60"
        >
          {toastMessage}
        </div>
      ) : null}
    </div>
  );
}
