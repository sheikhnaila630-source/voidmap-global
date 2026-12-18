export type TabId = 'overview' | 'radar' | 'vault' | 'registry';

export type ModuleId = 'radar' | 'vault' | 'registry';

export type VoiceGender = 'female' | 'male';

export interface GuideStepContent {
  stepNumber: number;
  pillLabel: string;
  title: string;
  script: string;
}

export interface LanguageOption {
  code: string;
  country: string;
  nativeName: string;
  displayLabel: string;
  steps: [GuideStepContent, GuideStepContent, GuideStepContent, GuideStepContent];
}

export type BlindspotSector =
  | 'All Sectors'
  | 'Energy & Grid'
  | 'Supply Chain'
  | 'Sovereign Tech'
  | 'Climate & Water'
  | 'Bio-Resilience'
  | 'Governance';

export interface BlindspotItem {
  id: string;
  title: string;
  sector: Exclude<BlindspotSector, 'All Sectors'>;
  region: string;
  countriesAffected: number;
  blindspotScore: number;
  horizonWindow: string;
  isFreePreview: boolean;
  summary: string;
  structuralCause: string;
  unbuiltMitigation: string;
  keySignals: string[];
}

export type VaultDomain =
  | 'All Domains'
  | 'Energy Storage'
  | 'Materials'
  | 'Computing'
  | 'Transit'
  | 'Water & Climate'
  | 'Civic Infra';

export interface VaultBlueprint {
  id: string;
  code: string;
  title: string;
  domain: Exclude<VaultDomain, 'All Domains'>;
  readinessPct: number;
  originYear: number;
  capitalEstimate: string;
  isFreePreview: boolean;
  summary: string;
  whyShelved: string;
  coreSpecs: string[];
  executionPath: string;
}

export type ThoughtVisibility = 'Private Sealed Hash' | 'Public Timestamped Proof';

export interface SealedThought {
  id: string;
  userId: string;
  title: string;
  domain: string;
  mechanism: string;
  author: string;
  visibility: ThoughtVisibility;
  sealHash: string;
  sealedAtIso: string;
  sourceBlueprintCode?: string;
}

export interface GlobalSearchResult {
  id: string;
  kind: 'registry' | 'radar' | 'vault';
  targetSectionId: 'radar-section' | 'vault-section' | 'registry-section';
  codeOrId: string;
  title: string;
  subtitle: string;
  meta: string;
}

export interface ThoughtFormInput {
  title: string;
  domain: string;
  mechanism: string;
  author: string;
  visibility: ThoughtVisibility;
  sourceBlueprintCode?: string;
}

export interface ThoughtValidationErrors {
  title?: string;
  domain?: string;
  mechanism?: string;
  author?: string;
}

export type HistoryActionType =
  | 'session'
  | 'navigation'
  | 'voice'
  | 'inspection'
  | 'unlock'
  | 'seal'
  | 'review'
  | 'share';

export interface HistoryEntry {
  id: string;
  type: HistoryActionType;
  title: string;
  detail: string;
  timestampIso: string;
}

export interface UnlockedModulesState {
  radar: boolean;
  vault: boolean;
  registry: boolean;
}

export interface PlatformReview {
  id: string;
  authorName: string;
  roleOrg: string;
  rating: number;
  comment: string;
  createdAtIso: string;
}

export interface ReviewFormInput {
  authorName: string;
  roleOrg: string;
  rating: number;
  comment: string;
}

export interface ReviewValidationErrors {
  authorName?: string;
  roleOrg?: string;
  rating?: string;
  comment?: string;
}

