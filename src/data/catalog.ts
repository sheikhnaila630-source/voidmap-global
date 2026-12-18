import type {
  BlindspotItem,
  HistoryEntry,
  PlatformReview,
  SealedThought,
  VaultBlueprint,
} from '../types/voidmap';

export const BLINDSPOT_DOSSIERS: BlindspotItem[] = [
  {
    id: 'radar-energy-grid',
    title: 'Global High-Voltage Transformer Steel Bottleneck',
    sector: 'Energy & Grid',
    region: 'North America, Europe & East Asia',
    countriesAffected: 47,
    blindspotScore: 68,
    horizonWindow: '18–36 Months',
    isFreePreview: true,
    summary:
      'Substation expansion forecasts assume transformer hardware scales linearly with solar and AI data-center demand, overlooking severe grain-oriented electrical steel (GOES) foundry bottlenecks.',
    structuralCause:
      'Only seven specialized steel mills worldwide produce ultra-low-loss transformer laminations, with 130-week delivery backlogs largely absent from national grid timelines.',
    unbuiltMitigation:
      'Regional amorphous-metal ribbon winding cells coupled with modular solid-state substation tap-changers.',
    keySignals: [
      '130-week average large power transformer lead time',
      '68% mismatch between interconnect queues and core steel capacity',
      'Zero redundant domestic lamination lines in 38 OECD grids',
    ],
  },
  {
    id: 'radar-subsea-chokepoint',
    title: 'Single-Corridor Subsea Optical Chokepoints',
    sector: 'Sovereign Tech',
    region: 'Red Sea, Luzon Strait & Malacca',
    countriesAffected: 64,
    blindspotScore: 81,
    horizonWindow: '6–18 Months',
    isFreePreview: true,
    summary:
      'Over 90% of intercontinental cloud settlement and financial clearing traverses three narrow maritime trenches where repair vessel availability is critically constrained.',
    structuralCause:
      'Cable consortia optimize for shortest bathymetric route rather than geopolitical dispersion, while specialized cable-repair fleets average 29 years in hull age.',
    unbuiltMitigation:
      'Autonomous deep-trench splice buoys and high-capacity terrestrial optical bypass rings across non-coastal corridors.',
    keySignals: [
      '3 maritime corridors carry >90% Euro-Asian fiber traffic',
      'Only 22 active deep-sea optical repair ships globally',
      '42-day median repair window under contested maritime insurance',
    ],
  },
  {
    id: 'radar-aquifer-subsidence',
    title: 'Industrial Aquifer Compaction Under Semiconductor Hubs',
    sector: 'Climate & Water',
    region: 'East Asia & Southwest US',
    countriesAffected: 19,
    blindspotScore: 77,
    horizonWindow: '24–48 Months',
    isFreePreview: false,
    summary:
      'Ultra-pure water fabrication parks are expanding directly atop clay-rich aquifers experiencing irreversible pore-space collapse, threatening sub-nanometer lithography stability.',
    structuralCause:
      'Water rights accounting measures annual surface rainfall rather than permanent elastic-to-inelastic clay compaction thresholds.',
    unbuiltMitigation:
      'Closed-loop vapor-recompression fab water plants with zero-brine mineral recovery.',
    keySignals: [
      '14–22 mm/year differential ground subsidence near Tier-1 fabs',
      '11M liters/day ultrapure draw per advanced wafer line',
    ],
  },
  {
    id: 'radar-cold-chain-helium',
    title: 'Cryogenic Helium-3 & Magnet Cooling Supply Exposure',
    sector: 'Supply Chain',
    region: 'Global Medical & Quantum',
    countriesAffected: 53,
    blindspotScore: 74,
    horizonWindow: '12–30 Months',
    isFreePreview: false,
    summary:
      'Hospital MRI fleets and emerging quantum processors rely on a fragile tri-hub helium liquefaction chain with under 30 days of distributed buffer storage.',
    structuralCause:
      'Helium is treated as a natural gas byproduct rather than a strategic closed-cycle element, leading to uncaptured venting at older LNG terminals.',
    unbuiltMitigation:
      'Dry conduction-cooled superconducting magnets and localized atmospheric membrane recovery skids.',
    keySignals: [
      '78% of global supply concentrated in 3 extraction basins',
      '19% annualized volatility in medical cryo-contract pricing',
    ],
  },
  {
    id: 'radar-antibiotic-precursor',
    title: 'Fermentation Precursor Single-Point Dependency',
    sector: 'Bio-Resilience',
    region: 'South Asia, Europe & Americas',
    countriesAffected: 88,
    blindspotScore: 86,
    horizonWindow: 'Immediate–24 Months',
    isFreePreview: false,
    summary:
      'While generic pill packaging is regionally diversified, 84% of sterile beta-lactam fermentation intermediates originate from fewer than five industrial parks.',
    structuralCause:
      'Environmental compliance costs pushed active pharmaceutical intermediate (API) fermentation upstream into hyper-consolidated chemical zones.',
    unbuiltMitigation:
      'Continuous-flow enzymatic micro-reactors capable of on-demand municipal hospital batch synthesis.',
    keySignals: [
      '84% upstream concentration for essential hospital antibiotics',
      '110-day reserve depletion window during freight halts',
    ],
  },
  {
    id: 'radar-municipal-ai-audit',
    title: 'Uninsured Algorithmic Liability in Municipal Procurement',
    sector: 'Governance',
    region: 'OECD Municipalities',
    countriesAffected: 34,
    blindspotScore: 63,
    horizonWindow: '12–24 Months',
    isFreePreview: false,
    summary:
      'City housing, transit, and utility agencies are adopting black-box scoring vendors whose contracts shift 100% of civil due-process liability onto public treasuries.',
    structuralCause:
      'Procurement templates predate autonomous decision systems and lack deterministic audit-trail escrow requirements.',
    unbuiltMitigation:
      'Cryptographic decision-receipt ledgers paired with sovereign parametric liability pools.',
    keySignals: [
      '71% of surveyed municipal AI contracts lack model-drift indemnity',
      'Rising appellate injunctions against automated benefit scoring',
    ],
  },
];

export const VAULT_BLUEPRINTS: VaultBlueprint[] = [
  {
    id: 'vault-thermal-basalt',
    code: 'VM-014',
    title: 'Solid-State Basalt Thermal Grid Buffer',
    domain: 'Energy Storage',
    readinessPct: 84,
    originYear: 2019,
    capitalEstimate: '$4.2M Pilot',
    isFreePreview: true,
    summary:
      'Modular crushed-basalt thermal bricks heated to 750°C during surplus renewable hours, discharging continuous industrial process steam or turbine power for 18+ hours.',
    whyShelved:
      'Venture capital prioritized electrochemical lithium packs during 2019–2022, leaving multi-day industrial heat batteries stranded between utility and manufacturing budgets.',
    coreSpecs: [
      'Round-trip thermal efficiency: 91% for direct steam, 44% electric',
      'Zero rare-earth minerals; locally quarried volcanic aggregate',
      '30-year structural cycle life without capacity fade',
    ],
    executionPath:
      'Co-locate 20 MWh containerized blocks alongside paper, food, or chemical steam boilers to displace natural gas peaking tariffs.',
  },
  {
    id: 'vault-passive-desal',
    code: 'VM-021',
    title: 'Solar-Driven Capillary Brine Crystallizer',
    domain: 'Water & Climate',
    readinessPct: 79,
    originYear: 2020,
    capitalEstimate: '$2.8M Pilot',
    isFreePreview: true,
    summary:
      'Hierarchical carbon-cellulose evaporator cones that separate salt crystals along edge rims without membrane fouling, turning toxic desalination brine into dry industrial salts and potable condensate.',
    whyShelved:
      'High-pressure reverse osmosis incumbents lacked economic incentives to remediate coastal brine plumes until zero-liquid-discharge mandates emerged.',
    coreSpecs: [
      '96% water recovery rate from hypersaline reject brine',
      'Gravity-fed self-cleaning rim crystal shedding',
      'Modular 500 m² floating or rooftop tray array',
    ],
    executionPath:
      'Deploy downstream of municipal RO coastal plants to harvest magnesium and lithium salts while eliminating marine brine discharge.',
  },
  {
    id: 'vault-ferrite-motor',
    code: 'VM-027',
    title: 'Rare-Earth-Free Switched Reluctance Traction Motor',
    domain: 'Transit',
    readinessPct: 76,
    originYear: 2021,
    capitalEstimate: '$6.5M Pilot',
    isFreePreview: false,
    summary:
      'High-pole-count segmented stator paired with closed-loop acoustic harmonic cancellation, matching neodymium EV motor torque density using abundant iron-silicon and ferrite.',
    whyShelved:
      'Early prototypes exhibited audible torque ripple before wide-bandgap GaN inverter switching speeds reached sub-microsecond current shaping.',
    coreSpecs: [
      '0 g dysprosium or neodymium per drivetrain',
      '95.4% peak drive-cycle efficiency at 800V bus',
      'Rotor withstands 220°C continuous thermal soak',
    ],
    executionPath:
      'Pair updated GaN current-shaping firmware with commercial delivery van and industrial pump OEMs.',
  },
  {
    id: 'vault-cryo-busbar',
    code: 'VM-033',
    title: 'Liquid-Nitrogen Superconducting Data-Hall Busbar',
    domain: 'Computing',
    readinessPct: 71,
    originYear: 2022,
    capitalEstimate: '$9.1M Pilot',
    isFreePreview: false,
    summary:
      'Replaces multi-ton copper busways inside hyperscale AI clusters with compact YBCO tape conduits cooled by closed-loop liquid nitrogen, cutting transmission losses by 82%.',
    whyShelved:
      'Designed originally for urban utility tunnels where permitting stalled; never adapted to private 100 MW+ campus power corridors.',
    coreSpecs: [
      '10x current density vs solid copper busbars',
      '77K closed-cycle Stirling cryo-cooler loop',
      '40% reduction in copper structural vault footprint',
    ],
    executionPath:
      'Integrate directly between substation step-down transformers and liquid-cooled GPU pod rows.',
  },
  {
    id: 'vault-mycelium-acoustic',
    code: 'VM-042',
    title: 'Bio-Mineralized Structural Acoustic Timber Composite',
    domain: 'Materials',
    readinessPct: 82,
    originYear: 2018,
    capitalEstimate: '$1.9M Pilot',
    isFreePreview: false,
    summary:
      'Agricultural husk fibers bound with calcifying mycelium and silicate glass, curing into Class-A fire-rated modular wall cassettes with superior low-frequency sound attenuation.',
    whyShelved:
      'Lacked ASTM multi-story fire-code certification funding despite passing initial university burn-chamber tests.',
    coreSpecs: [
      '120-minute fire barrier rating without halogenated retardants',
      'Carbon-negative cure cycle at ambient 24°C',
      'STC-58 acoustic attenuation in 95 mm panel depth',
    ],
    executionPath:
      'License standardized cassette tooling to prefabricated modular housing factories.',
  },
  {
    id: 'vault-civic-microgrid',
    code: 'VM-058',
    title: 'Peer-Isolated DC Microgrid Flood Resilient Hub',
    domain: 'Civic Infra',
    readinessPct: 88,
    originYear: 2020,
    capitalEstimate: '$3.4M Pilot',
    isFreePreview: false,
    summary:
      'Submersible solid-state DC power routers allowing clinics, water pumps, and telecom towers to island automatically within 4 milliseconds of grid collapse.',
    whyShelved:
      'Regulatory grid tariffs prohibited cross-parcel DC power sharing across public streets.',
    coreSpecs: [
      '4 ms autonomous fault isolation and islanding',
      'IP68 flood-submersible solid-state breaker enclosure',
      'Direct solar-to-DC load coupling without inverter loss',
    ],
    executionPath:
      'Target coastal hospital campuses and island municipalities under disaster-resilience procurement waivers.',
  },
];

export const INITIAL_SEALED_THOUGHTS: SealedThought[] = [
  {
    id: 'seal-8f3c91a4b2',
    userId: 'VM-ID-804',
    title: 'Passive Phase-Change Cooling Sleeve for Rural Vaccine Drones',
    domain: 'Bio-Resilience',
    mechanism:
      'Encapsulates bio-based paraffin eutectic gels inside an aerogel honeycomb liner that stabilizes cargo at 2°C–8°C for 14 hours without battery draw.',
    author: 'Dr. A. Mensah',
    visibility: 'Public Timestamped Proof',
    sealHash: '8f3c91a4b2e7d09c41f2857a6b3e190d4c8a21f7b5e63d9081a4c2f7e8d9103b',
    sealedAtIso: '2026-12-16T14:22:00.000Z',
  },
  {
    id: 'seal-4a91d2e7c5',
    userId: 'VM-ID-912',
    title: 'Acoustic Resonance Descaling for Geothermal Heat Exchangers',
    domain: 'Energy Storage',
    mechanism:
      'Applies swept ultrasonic transducer pulses directly to titanium brine plates every 6 hours to prevent silica scale nucleation without acid flushing.',
    author: 'H. Lindqvist',
    visibility: 'Private Sealed Hash',
    sealHash: '4a91d2e7c580b3f912e6a4c7d8f0219e5b3a7c8d1f4e6092a3b5c7d9e1f2046a',
    sealedAtIso: '2026-12-17T09:10:00.000Z',
  },
];

export const INITIAL_HISTORY: HistoryEntry[] = [
  {
    id: 'hist-init-session',
    type: 'session',
    title: 'VOIDMAP Intelligence Session Initialized',
    detail: 'Loaded Global Blindspot Radar, Unbuilt Vault, and Thought Registry.',
    timestampIso: '2026-12-17T20:00:00.000Z',
  },
];

export const INITIAL_REVIEWS: PlatformReview[] = [
  {
    id: 'rev-1',
    authorName: 'Dr. Nadia Mansour',
    roleOrg: 'Director of Grid Resilience, Mediterranean Energy Forum',
    rating: 5,
    comment:
      'Before VOIDMAP, our regional interconnect team modeled substation builds assuming linear transformer supply. Surfacing the 130-week GOES lamination bottleneck saved us 14 months of procurement redesign.',
    createdAtIso: '2026-12-14T11:30:00.000Z',
  },
  {
    id: 'rev-2',
    authorName: 'Kenji Takahashi',
    roleOrg: 'Principal Hardware Partner, Kyoto DeepTech Foundry',
    rating: 5,
    comment:
      'We used Unbuilt Vault blueprint VM-014 to validate a basalt thermal storage pilot for two paper mills. Having the shelving post-mortem alongside capital estimates cut diligence time in half.',
    createdAtIso: '2026-12-15T16:45:00.000Z',
  },
  {
    id: 'rev-3',
    authorName: 'Elena Rostova',
    roleOrg: 'Independent Cryogenics Researcher',
    rating: 4,
    comment:
      'Thought Registry gave my lab a clean SHA-256 timestamp receipt and VM-ID record before entering vendor NDA discussions, and the multilingual voice walkthrough helped our non-English co-founders onboard immediately.',
    createdAtIso: '2026-12-16T08:15:00.000Z',
  },
];

