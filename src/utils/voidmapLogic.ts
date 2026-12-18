import type {
  BlindspotItem,
  BlindspotSector,
  GlobalSearchResult,
  HistoryEntry,
  ModuleId,
  PlatformReview,
  ReviewFormInput,
  ReviewValidationErrors,
  SealedThought,
  ThoughtFormInput,
  ThoughtValidationErrors,
  UnlockedModulesState,
  VaultBlueprint,
  VaultDomain,
  VoiceGender,
} from '../types/voidmap';

export const MODULE_PRICING: Record<ModuleId, number> = {
  radar: 49,
  vault: 79,
  registry: 29,
};

export const BUNDLE_PRICE = 129;

export function filterBlindspots(
  items: BlindspotItem[],
  query: string,
  sector: BlindspotSector,
): BlindspotItem[] {
  const trimmed = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesSector = sector === 'All Sectors' || item.sector === sector;
    if (!matchesSector) return false;
    if (!trimmed) return true;
    return (
      item.title.toLowerCase().includes(trimmed) ||
      item.region.toLowerCase().includes(trimmed) ||
      item.sector.toLowerCase().includes(trimmed) ||
      item.summary.toLowerCase().includes(trimmed)
    );
  });
}

export function filterVaultBlueprints(
  items: VaultBlueprint[],
  query: string,
  domain: VaultDomain,
): VaultBlueprint[] {
  const trimmed = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesDomain = domain === 'All Domains' || item.domain === domain;
    if (!matchesDomain) return false;
    if (!trimmed) return true;
    return (
      item.title.toLowerCase().includes(trimmed) ||
      item.code.toLowerCase().includes(trimmed) ||
      item.domain.toLowerCase().includes(trimmed) ||
      item.summary.toLowerCase().includes(trimmed)
    );
  });
}

export function validateThoughtInput(input: ThoughtFormInput): {
  isValid: boolean;
  errors: ThoughtValidationErrors;
} {
  const errors: ThoughtValidationErrors = {};
  if (input.title.trim().length < 4) {
    errors.title = 'Enter an idea title of at least 4 characters.';
  }
  if (!input.domain.trim()) {
    errors.domain = 'Select a technical or civic domain.';
  }
  if (input.mechanism.trim().length < 16) {
    errors.mechanism = 'Describe the core mechanism in at least 16 characters.';
  }
  if (input.author.trim().length < 2) {
    errors.author = 'Provide an author name or verifiable alias.';
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Deterministic 64-char hexadecimal digest for client-side verification and unit tests
 * when Web Crypto subtle is unavailable or synchronous hashing is required.
 */
export function computeDeterministicHexDigest(payload: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  let h3 = 0x85ebca6b;
  let h4 = 0xc2b2ae35;
  let h5 = 0x27d4eb2f;
  let h6 = 0x165667b1;
  let h7 = 0xd6e8feb8;
  let h8 = 0xa0761d64;

  for (let i = 0; i < payload.length; i += 1) {
    const ch = payload.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (ch + i), 0x85ebca6b) >>> 0;
    h3 = Math.imul(h3 ^ (ch * 31), 0xc2b2ae35) >>> 0;
    h4 = Math.imul(h4 ^ (ch + (i << 2)), 0x27d4eb2f) >>> 0;
    h5 = Math.imul(h5 ^ (ch ^ 0xa5), 0x165667b1) >>> 0;
    h6 = Math.imul(h6 ^ (ch + 17), 0x9e3779b9) >>> 0;
    h7 = Math.imul(h7 ^ (ch * 13), 0x01000193) >>> 0;
    h8 = Math.imul(h8 ^ (ch + 97), 0x85ebca6b) >>> 0;
  }

  return [h1, h2, h3, h4, h5, h6, h7, h8]
    .map((n) => n.toString(16).padStart(8, '0'))
    .join('');
}

export async function generateThoughtSealHash(
  input: ThoughtFormInput,
  timestampIso: string,
): Promise<string> {
  const canonical = `${input.title.trim()}|${input.domain.trim()}|${input.mechanism.trim()}|${input.author.trim()}|${input.visibility}|${timestampIso}`;
  if (typeof globalThis.crypto !== 'undefined' && globalThis.crypto.subtle) {
    try {
      const encoded = new TextEncoder().encode(canonical);
      const digestBuffer = await globalThis.crypto.subtle.digest('SHA-256', encoded);
      const bytes = Array.from(new Uint8Array(digestBuffer));
      return bytes.map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch {
      return computeDeterministicHexDigest(canonical);
    }
  }
  return computeDeterministicHexDigest(canonical);
}

export function deriveRegistryUserId(sealHash: string): string {
  const numeric = parseInt(sealHash.slice(0, 6), 16) % 900 + 100;
  return `VM-ID-${numeric}`;
}

export function createSealedThoughtRecord(
  input: ThoughtFormInput,
  sealHash: string,
  timestampIso: string,
): SealedThought {
  return {
    id: `seal-${sealHash.slice(0, 10)}`,
    userId: deriveRegistryUserId(sealHash),
    title: input.title.trim(),
    domain: input.domain.trim(),
    mechanism: input.mechanism.trim(),
    author: input.author.trim(),
    visibility: input.visibility,
    sealHash,
    sealedAtIso: timestampIso,
    sourceBlueprintCode: input.sourceBlueprintCode,
  };
}

export function unlockModuleState(
  current: UnlockedModulesState,
  target: ModuleId | 'bundle',
): UnlockedModulesState {
  if (target === 'bundle') {
    return { radar: true, vault: true, registry: true };
  }
  return {
    ...current,
    [target]: true,
  };
}

export function appendHistoryEntry(
  history: HistoryEntry[],
  next: Omit<HistoryEntry, 'id' | 'timestampIso'> & { timestampIso?: string },
  maxItems = 50,
): HistoryEntry[] {
  const timestampIso = next.timestampIso ?? new Date().toISOString();
  const entry: HistoryEntry = {
    id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type: next.type,
    title: next.title,
    detail: next.detail,
    timestampIso,
  };
  return [entry, ...history].slice(0, maxItems);
}

export interface VoiceDescriptor {
  name: string;
  lang: string;
}

const FEMALE_HINTS = [
  'female',
  'woman',
  'samantha',
  'victoria',
  'karen',
  'moira',
  'tessa',
  'fiona',
  'amelie',
  'anna',
  'helena',
  'kyoko',
  'haruka',
  'yuna',
  'mei',
  'ting',
  'xiaoxiao',
  'aria',
  'jenny',
  'sonia',
  'zira',
  'natural',
  'google us english',
  'google uk english female',
];

const MALE_HINTS = [
  'male',
  'man',
  'daniel',
  'alex',
  'fred',
  'oliver',
  'thomas',
  'jorge',
  'diego',
  'luca',
  'otoya',
  'ichiro',
  'yunxi',
  'guy',
  'ryan',
  'david',
  'mark',
  'google uk english male',
];

export function selectPreferredVoice<T extends VoiceDescriptor>(
  voices: T[],
  langCode: string,
  gender: VoiceGender,
): T | null {
  if (voices.length === 0) return null;

  const baseLang = langCode.split('-')[0].toLowerCase();
  const exactMatches = voices.filter(
    (v) => v.lang.toLowerCase() === langCode.toLowerCase(),
  );
  const langMatches =
    exactMatches.length > 0
      ? exactMatches
      : voices.filter((v) => v.lang.toLowerCase().startsWith(baseLang));

  const pool = langMatches.length > 0 ? langMatches : voices;
  const hints = gender === 'female' ? FEMALE_HINTS : MALE_HINTS;

  const genderMatch = pool.find((v) => {
    const lower = v.name.toLowerCase();
    return hints.some((hint) => lower.includes(hint));
  });

  if (genderMatch) return genderMatch;
  if (gender === 'male' && pool.length > 1) return pool[1];
  return pool[0];
}

export function formatUtcTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
}

export function searchVoidmapGlobal(
  query: string,
  sources: {
    thoughts: SealedThought[];
    blindspots: BlindspotItem[];
    blueprints: VaultBlueprint[];
  },
): GlobalSearchResult[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];

  const results: GlobalSearchResult[] = [];

  for (const t of sources.thoughts) {
    if (
      t.userId.toLowerCase().includes(trimmed) ||
      t.author.toLowerCase().includes(trimmed) ||
      t.sealHash.toLowerCase().includes(trimmed) ||
      t.title.toLowerCase().includes(trimmed) ||
      t.domain.toLowerCase().includes(trimmed) ||
      t.id.toLowerCase().includes(trimmed)
    ) {
      results.push({
        id: t.id,
        kind: 'registry',
        targetSectionId: 'registry-section',
        codeOrId: t.userId,
        title: t.title,
        subtitle: `${t.author} · ${t.domain} · SHA-256 ${t.sealHash.slice(0, 12)}...`,
        meta: 'Thought Registry',
      });
    }
  }

  for (const bp of sources.blueprints) {
    if (
      bp.code.toLowerCase().includes(trimmed) ||
      bp.title.toLowerCase().includes(trimmed) ||
      bp.domain.toLowerCase().includes(trimmed)
    ) {
      results.push({
        id: bp.id,
        kind: 'vault',
        targetSectionId: 'vault-section',
        codeOrId: bp.code,
        title: bp.title,
        subtitle: `${bp.domain} · ${bp.readinessPct}% Readiness · ${bp.capitalEstimate}`,
        meta: 'Unbuilt Vault',
      });
    }
  }

  for (const r of sources.blindspots) {
    if (
      r.title.toLowerCase().includes(trimmed) ||
      r.sector.toLowerCase().includes(trimmed) ||
      r.region.toLowerCase().includes(trimmed)
    ) {
      results.push({
        id: r.id,
        kind: 'radar',
        targetSectionId: 'radar-section',
        codeOrId: `${r.blindspotScore}% Index`,
        title: r.title,
        subtitle: `${r.sector} · ${r.region}`,
        meta: 'Blindspot Radar',
      });
    }
  }

  return results;
}

export function answerVoidmapQuestion(question: string, langCode: string): {
  answer: string;
  detectedLangCode: string;
} {
  const q = question.trim();
  const lower = q.toLowerCase();

  // Detect Urdu/Arabic script in query
  const hasArabicScript = /[\u0600-\u06FF]/.test(q);
  const isUrdu =
    hasArabicScript && (/کیسے|کام|کیا|ویب|سائٹ|مدد|مہر|خیال/.test(q) || langCode === 'ur-PK');
  const isArabic = hasArabicScript && !isUrdu;
  const isHindi = /[\u0900-\u097F]/.test(q) || langCode === 'hi-IN';
  const isSpanish =
    langCode.startsWith('es') || /\b(cómo|como|funciona|qué|que|radar|bóveda)\b/i.test(q);
  const isFrench =
    langCode.startsWith('fr') || /\b(comment|fonctionne|pourquoi|registre)\b/i.test(q);
  const isGerman =
    langCode.startsWith('de') || /\b(wie|funktioniert|was|tresor|register)\b/i.test(q);

  if (isUrdu) {
    return {
      detectedLangCode: 'ur-PK',
      answer:
        'VOIDMAP تین بنیادی حصوں پر مشتمل ہے: 1) بلائنڈ اسپاٹ ریڈار عالمی خطرات دکھاتا ہے، 2) ان بلٹ والٹ ادھوری سائنسی ایجادات سامنے لاتا ہے، اور 3) تھاٹ رجسٹری آپ کے خیالات کو SHA-256 مہر اور صارف آئی ڈی کے ساتھ محفوظ کرتی ہے۔',
    };
  }
  if (isArabic) {
    return {
      detectedLangCode: 'ar-SA',
      answer:
        'يعمل محرك VOIDMAP عبر ثلاث وحدات: رادار نقاط العمى لكشف المخاطر الخفية، وخزينة المشاريع غير المبنية لإحياء التصاميم العلمية المؤجلة، وسجل الأفكار لتوثيق ابتكاراتك ببصمة SHA-256 ومعرف خاص.',
    };
  }
  if (isHindi) {
    return {
      detectedLangCode: 'hi-IN',
      answer:
        'VOIDMAP तीन स्तरों पर काम करता है: ब्लाइंडस्पॉट रडार छिपे हुए वैश्विक जोखिम दिखाता है, अनबिल्ट वॉल्ट रुके हुए वैज्ञानिक ब्लूप्रिंट खोलता है, और थॉट रजिस्ट्री आपके विचारों को SHA-256 प्रमाण के साथ सील करती है।',
    };
  }
  if (isSpanish) {
    return {
      detectedLangCode: 'es-ES',
      answer:
        'VOIDMAP combina tres motores: el Radar de Puntos Ciegos detecta fragilidades ocultas, la Bóveda No Construida rescata patentes archivadas listas para ejecutarse, y el Registro de Pensamiento sella tus ideas originales con un código VM-ID y firma SHA-256.',
    };
  }
  if (isFrench) {
    return {
      detectedLangCode: 'fr-FR',
      answer:
        'VOIDMAP réunit trois modules : le Radar des Angles Morts révèle les risques structurels, le Coffre Non Construit réactive des plans techniques abandonnés, et le Registre des Idées horodate vos inventions avec une empreinte SHA-256.',
    };
  }
  if (isGerman) {
    return {
      detectedLangCode: 'de-DE',
      answer:
        'VOIDMAP verbindet drei Module: Das Blindspot Radar deckt verborgene globale Risiken auf, der Unbuilt Vault erschließt zurückgestellte Forschungspläne, und die Thought Registry versiegelt Ihre eigenen Ideen per SHA-256 und VM-ID.',
    };
  }

  if (lower.includes('radar') || lower.includes('blindspot') || lower.includes('risk')) {
    return {
      detectedLangCode: langCode,
      answer:
        'Module 01 (Blindspot Radar) scores systemic fragilities across energy grids, subsea fiber, water aquifers, and supply chains. Two preview dossiers open free immediately, and Radar Pro ($49) unlocks all deep country matrices.',
    };
  }
  if (lower.includes('vault') || lower.includes('blueprint') || lower.includes('patent')) {
    return {
      detectedLangCode: langCode,
      answer:
        'Module 02 (Unbuilt Vault) surfaces shelved engineering breakthroughs with readiness scores, shelving post-mortems, and pilot budgets. You can convert any blueprint directly into a spin-off entry in the Thought Registry.',
    };
  }
  if (
    lower.includes('registry') ||
    lower.includes('seal') ||
    lower.includes('hash') ||
    /\bsha(?:-?256)?\b/i.test(q) ||
    /\b(?:user\s*)?id\b/i.test(q)
  ) {
    return {
      detectedLangCode: langCode,
      answer:
        'Module 03 (Thought Registry) assigns a unique VM-ID and SHA-256 cryptographic digest to your invention, records the UTC timestamp, and lets you export a verifiable JSON receipt or locate it anytime via Instant Global Search.',
    };
  }
  if (lower.includes('price') || lower.includes('cost') || lower.includes('unlock') || lower.includes('pro')) {
    return {
      detectedLangCode: langCode,
      answer:
        'Free previews and SHA-256 idea sealing work right away. You can activate Blindspot Radar Pro ($49), Unbuilt Vault Pro ($79), Registry Pro ($29), or the complete VOIDMAP Suite ($129).',
    };
  }

  return {
    detectedLangCode: langCode,
    answer:
      'VOIDMAP works in three steps: use Instant Search at the top to look up any VM-ID, author, or blueprint; inspect Blindspot Radar and Unbuilt Vault modules for hidden opportunities; and seal your own inventions with SHA-256 proof in the Thought Registry.',
  };
}

export function validateReviewInput(input: ReviewFormInput): {
  isValid: boolean;
  errors: ReviewValidationErrors;
} {
  const errors: ReviewValidationErrors = {};
  if (input.authorName.trim().length < 2) {
    errors.authorName = 'Enter your name (at least 2 characters).';
  }
  if (input.roleOrg.trim().length < 2) {
    errors.roleOrg = 'Enter your role or organization.';
  }
  if (!Number.isFinite(input.rating) || input.rating < 1 || input.rating > 5) {
    errors.rating = 'Select a rating between 1 and 5 stars.';
  }
  if (input.comment.trim().length < 10) {
    errors.comment = 'Write a review of at least 10 characters.';
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createReviewRecord(
  input: ReviewFormInput,
  timestampIso: string,
): PlatformReview {
  return {
    id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    authorName: input.authorName.trim(),
    roleOrg: input.roleOrg.trim(),
    rating: Math.round(input.rating),
    comment: input.comment.trim(),
    createdAtIso: timestampIso,
  };
}

export function computeAverageRating(reviews: PlatformReview[]): number {
  if (reviews.length === 0) return 0;
  const total = reviews.reduce((sum, r) => sum + r.rating, 0);
  return Math.round((total / reviews.length) * 10) / 10;
}


