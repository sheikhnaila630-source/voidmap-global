import test from 'node:test';
import assert from 'node:assert/strict';
import {
  appendHistoryEntry,
  computeDeterministicHexDigest,
  createSealedThoughtRecord,
  filterBlindspots,
  filterVaultBlueprints,
  selectPreferredVoice,
  searchVoidmapGlobal,
  answerVoidmapQuestion,
  validateReviewInput,
  createReviewRecord,
  computeAverageRating,
  unlockModuleState,
  validateThoughtInput,
} from './voidmapLogic';
import type { BlindspotItem, SealedThought, VaultBlueprint } from '../types/voidmap';

const SAMPLE_THOUGHTS: SealedThought[] = [
  {
    id: 'seal-8f3c91a4b2',
    userId: 'VM-ID-804',
    title: 'Passive Phase-Change Cooling Sleeve',
    domain: 'Bio-Resilience',
    mechanism: 'Stabilizes cargo at 2C-8C without power.',
    author: 'Dr. A. Mensah',
    visibility: 'Public Timestamped Proof',
    sealHash: '8f3c91a4b2e7d09c41f2857a6b3e190d4c8a21f7b5e63d9081a4c2f7e8d9103b',
    sealedAtIso: '2026-12-16T14:22:00.000Z',
  },
];

const SAMPLE_RADAR: BlindspotItem[] = [
  {
    id: 'r1',
    title: 'Subsea Cable Chokepoint Fragility',
    sector: 'Sovereign Tech',
    region: 'Red Sea & Indo-Pacific',
    countriesAffected: 42,
    blindspotScore: 81,
    horizonWindow: '12–24 Months',
    isFreePreview: true,
    summary: 'Single-corridor fiber congestion exposes cloud settlement.',
    structuralCause: 'Insufficient terrestrial bypass routing.',
    unbuiltMitigation: 'Autonomous optical mesh buoys.',
    keySignals: ['98% traffic concentration'],
  },
  {
    id: 'r2',
    title: 'Transformer Core Steel Deficit',
    sector: 'Energy & Grid',
    region: 'North America & EU',
    countriesAffected: 31,
    blindspotScore: 68,
    horizonWindow: '18–36 Months',
    isFreePreview: false,
    summary: 'Grain-oriented electrical steel bottlenecks delay grid interconnects.',
    structuralCause: 'Foundry consolidation.',
    unbuiltMitigation: 'Amorphous ribbon automated winding.',
    keySignals: ['130-week lead times'],
  },
];

const SAMPLE_VAULT: VaultBlueprint[] = [
  {
    id: 'v1',
    code: 'VM-014',
    title: 'Solid-State Thermal Grid Buffer',
    domain: 'Energy Storage',
    readinessPct: 84,
    originYear: 2019,
    capitalEstimate: '$4.2M Pilot',
    isFreePreview: true,
    summary: 'Phase-change basalt blocks storing excess solar heat.',
    whyShelved: 'Lithium subsidies crowded out stationary thermal R&D.',
    coreSpecs: ['620C operating core'],
    executionPath: 'Deploy beside industrial steam plants.',
  },
  {
    id: 'v2',
    code: 'VM-027',
    title: 'Rare-Earth-Free Switched Traction Motor',
    domain: 'Transit',
    readinessPct: 76,
    originYear: 2021,
    capitalEstimate: '$6.8M Pilot',
    isFreePreview: false,
    summary: 'High-torque ferrite rotor geometry matching NdFeB density.',
    whyShelved: 'Acoustic ripple required closed-loop field shaping.',
    coreSpecs: ['Zero dysprosium'],
    executionPath: 'Integrate GaN inverter controller.',
  },
];

test('filterBlindspots filters by sector and search query', () => {
  assert.equal(filterBlindspots(SAMPLE_RADAR, '', 'All Sectors').length, 2);
  assert.equal(filterBlindspots(SAMPLE_RADAR, '', 'Energy & Grid').length, 1);
  assert.equal(filterBlindspots(SAMPLE_RADAR, 'chokepoint', 'All Sectors').length, 1);
  assert.equal(filterBlindspots(SAMPLE_RADAR, 'nonexistent', 'All Sectors').length, 0);
});

test('filterVaultBlueprints filters by domain and code/title', () => {
  assert.equal(filterVaultBlueprints(SAMPLE_VAULT, '', 'All Domains').length, 2);
  assert.equal(filterVaultBlueprints(SAMPLE_VAULT, 'VM-027', 'All Domains').length, 1);
  assert.equal(filterVaultBlueprints(SAMPLE_VAULT, '', 'Energy Storage').length, 1);
});

test('validateThoughtInput rejects incomplete submissions without silent fallbacks', () => {
  const emptyResult = validateThoughtInput({
    title: 'Hi',
    domain: '',
    mechanism: 'Too short',
    author: 'A',
    visibility: 'Private Sealed Hash',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.title);
  assert.ok(emptyResult.errors.domain);
  assert.ok(emptyResult.errors.mechanism);
  assert.ok(emptyResult.errors.author);

  const validResult = validateThoughtInput({
    title: 'Cryogenic Acoustic Heat Pump',
    domain: 'Energy Storage',
    mechanism: 'Uses standing-wave thermoacoustic compression to liquefy nitrogen without moving pistons.',
    author: 'N. Sheikh',
    visibility: 'Public Timestamped Proof',
  });
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});

test('computeDeterministicHexDigest produces stable 64-char hex hashes and sealed records', () => {
  const hashA = computeDeterministicHexDigest('voidmap-test-payload');
  const hashB = computeDeterministicHexDigest('voidmap-test-payload');
  const hashC = computeDeterministicHexDigest('voidmap-other-payload');

  assert.equal(hashA.length, 64);
  assert.equal(hashA, hashB);
  assert.notEqual(hashA, hashC);

  const record = createSealedThoughtRecord(
    {
      title: '  Oceanic Mineral Harvester ',
      domain: 'Water & Climate',
      mechanism: 'Electro-membrane ion sieve capturing lithium during desalination brine discharge.',
      author: 'Dr. Vance',
      visibility: 'Private Sealed Hash',
    },
    hashA,
    '2026-12-17T20:15:00.000Z',
  );
  assert.equal(record.title, 'Oceanic Mineral Harvester');
  assert.equal(record.sealHash, hashA);
  assert.ok(record.id.startsWith('seal-'));
});

test('unlockModuleState unlocks individual modules and full bundle', () => {
  const initial = { radar: false, vault: false, registry: false };
  const afterRadar = unlockModuleState(initial, 'radar');
  assert.deepEqual(afterRadar, { radar: true, vault: false, registry: false });

  const afterBundle = unlockModuleState(afterRadar, 'bundle');
  assert.deepEqual(afterBundle, { radar: true, vault: true, registry: true });
});

test('appendHistoryEntry prepends chronologically and caps length', () => {
  const h1 = appendHistoryEntry([], {
    type: 'session',
    title: 'Session Started',
    detail: 'Initialized engine.',
    timestampIso: '2026-12-17T20:00:00.000Z',
  });
  const h2 = appendHistoryEntry(
    h1,
    {
      type: 'unlock',
      title: 'Unlocked Radar',
      detail: 'Activated Blindspot Radar Pro.',
      timestampIso: '2026-12-17T20:05:00.000Z',
    },
    2,
  );
  const h3 = appendHistoryEntry(
    h2,
    {
      type: 'seal',
      title: 'Sealed Idea',
      detail: 'Recorded cryptographic seal.',
      timestampIso: '2026-12-17T20:10:00.000Z',
    },
    2,
  );
  assert.equal(h3.length, 2);
  assert.equal(h3[0].title, 'Sealed Idea');
  assert.equal(h3[1].title, 'Unlocked Radar');
});

test('selectPreferredVoice matches language and gender preference', () => {
  const voices = [
    { name: 'Google US English', lang: 'en-US' },
    { name: 'Daniel', lang: 'en-GB' },
    { name: 'Google UK English Female', lang: 'en-GB' },
    { name: 'Jorge', lang: 'es-ES' },
    { name: 'Helena', lang: 'es-ES' },
  ];

  assert.equal(selectPreferredVoice(voices, 'es-ES', 'male')?.name, 'Jorge');
  assert.equal(selectPreferredVoice(voices, 'es-ES', 'female')?.name, 'Helena');
  assert.equal(selectPreferredVoice(voices, 'en-GB', 'male')?.name, 'Daniel');
  assert.equal(selectPreferredVoice(voices, 'en-GB', 'female')?.name, 'Google UK English Female');
});

test('createSealedThoughtRecord derives deterministic VM-ID and searchVoidmapGlobal finds IDs, authors, and codes', () => {
  const hash = computeDeterministicHexDigest('test-vm-id');
  const record = createSealedThoughtRecord(
    {
      title: 'Solar Thermal Brick',
      domain: 'Energy Storage',
      mechanism: 'Stores high-grade solar heat inside refractory ceramic blocks.',
      author: 'N. Sheikh',
      visibility: 'Public Timestamped Proof',
    },
    hash,
    '2026-12-17T22:00:00.000Z',
  );
  assert.match(record.userId, /^VM-ID-\d{3}$/);

  const sources = {
    thoughts: [...SAMPLE_THOUGHTS, record],
    blindspots: SAMPLE_RADAR,
    blueprints: SAMPLE_VAULT,
  };

  const byId = searchVoidmapGlobal('VM-ID-804', sources);
  assert.equal(byId.length, 1);
  assert.equal(byId[0].kind, 'registry');

  const byAuthor = searchVoidmapGlobal('N. Sheikh', sources);
  assert.equal(byAuthor.length, 1);
  assert.equal(byAuthor[0].title, 'Solar Thermal Brick');

  const byBlueprintCode = searchVoidmapGlobal('VM-014', sources);
  assert.equal(byBlueprintCode.length, 1);
  assert.equal(byBlueprintCode[0].kind, 'vault');

  assert.equal(searchVoidmapGlobal('   ', sources).length, 0);
});

test('answerVoidmapQuestion responds in English and Urdu/Spanish', () => {
  const en = answerVoidmapQuestion('How does VOIDMAP work?', 'en-US');
  assert.ok(en.answer.includes('VOIDMAP'));

  const ur = answerVoidmapQuestion('یہ ویب سائٹ کیسے کام کرتی ہے؟', 'en-US');
  assert.equal(ur.detectedLangCode, 'ur-PK');
  assert.ok(ur.answer.includes('SHA-256'));

  const es = answerVoidmapQuestion('¿Cómo funciona el radar?', 'es-ES');
  assert.equal(es.detectedLangCode, 'es-ES');
  assert.ok(es.answer.includes('Radar'));
});

test('validateReviewInput, createReviewRecord, and computeAverageRating work accurately', () => {
  const invalid = validateReviewInput({
    authorName: 'A',
    roleOrg: '',
    rating: 0,
    comment: 'Too short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.authorName);
  assert.ok(invalid.errors.roleOrg);
  assert.ok(invalid.errors.rating);
  assert.ok(invalid.errors.comment);

  const valid = validateReviewInput({
    authorName: 'Tariq Mahmood',
    roleOrg: 'Systems Architect, GridLab',
    rating: 5,
    comment: 'The transformer bottleneck dossier saved months of procurement delay.',
  });
  assert.equal(valid.isValid, true);

  const r1 = createReviewRecord(
    {
      authorName: 'Tariq Mahmood',
      roleOrg: 'Systems Architect, GridLab',
      rating: 5,
      comment: 'The transformer bottleneck dossier saved months of procurement delay.',
    },
    '2026-12-17T23:00:00.000Z',
  );
  const r2 = createReviewRecord(
    {
      authorName: 'Elena Rostova',
      roleOrg: 'Cryogenics Researcher',
      rating: 4,
      comment: 'Clear SHA-256 prior-art receipts for research teams.',
    },
    '2026-12-17T23:05:00.000Z',
  );

  assert.equal(computeAverageRating([r1, r2]), 4.5);
  assert.equal(computeAverageRating([]), 0);
});


