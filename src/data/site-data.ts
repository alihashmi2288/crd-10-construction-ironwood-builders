export type ProjectCategory = 'All' | 'Commercial' | 'Custom Homes' | 'Adaptive Reuse';

export type DrawingVariant =
  | 'atrium'
  | 'cantilever'
  | 'foundry'
  | 'timber'
  | 'courtyard'
  | 'hall';

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  year: string;
  sqFt: string;
  timeline: string;
  structuralSystem: string;
  budgetRange: string;
  architect: string;
  deliveryMethod: string;
  summary: string;
  highlights: string[];
  variant: DrawingVariant;
}

export const HERO_STATS = [
  { value: '240+', label: 'Completed Builds' },
  { value: '98.4%', label: 'On-Schedule Delivery' },
  { value: '0.62', label: 'EMR Safety Rating' },
] as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Commercial',
  'Custom Homes',
  'Adaptive Reuse',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'larimer-timber-atrium',
    code: 'IW-2418',
    title: 'Larimer Square Mass-Timber Atrium',
    category: 'Commercial',
    location: 'LoDo, Denver, CO',
    year: '2025',
    sqFt: '68,400 sq ft',
    timeline: '19 months',
    structuralSystem: 'Cross-Laminated Timber & Wide-Flange Steel',
    budgetRange: '$24M – $27M',
    architect: 'Front Range Studio Architects',
    deliveryMethod: 'Design-Build GMP',
    summary:
      'Five-story commercial headquarters built over a tight zero-lot-line urban footprint with exposed glulam columns, triple-glazed curtain wall, and a full-height daylight atrium.',
    highlights: [
      'Zero lost-time safety incidents across 142,000 craft hours',
      'Prefabricated CLT floor decks reduced erection schedule by 6 weeks',
      'LEED Gold envelope targeting 38% lower annual cooling load',
    ],
    variant: 'atrium',
  },
  {
    id: 'chautauqua-ridge-residence',
    code: 'IW-2409',
    title: 'Chautauqua Ridge Residence',
    category: 'Custom Homes',
    location: 'Boulder, CO',
    year: '2025',
    sqFt: '7,250 sq ft',
    timeline: '16 months',
    structuralSystem: 'Board-Formed Concrete & Cantilevered Steel',
    budgetRange: '$6.8M – $7.4M',
    architect: 'Alder & North Architecture',
    deliveryMethod: 'Open-Book Cost-Plus',
    summary:
      'A high-elevation architectural home anchored into fractured sandstone with a 28-foot steel cantilever, hydronic radiant slabs, and custom cedar soffit millwork.',
    highlights: [
      'Micropile foundation pinned 32 feet into hillside bedrock',
      'Custom blackened steel fireplace wall fabricated in-house',
      'All-electric geothermal heat pump and battery storage integration',
    ],
    variant: 'cantilever',
  },
  {
    id: 'rino-iron-foundry',
    code: 'IW-2387',
    title: 'RiNo Historic Iron Foundry Conversion',
    category: 'Adaptive Reuse',
    location: 'River North Art District, Denver, CO',
    year: '2024',
    sqFt: '42,800 sq ft',
    timeline: '14 months',
    structuralSystem: 'Unreinforced Brick Seismic Retrofit & Steel Mezzanine',
    budgetRange: '$13.2M – $14.5M',
    architect: 'Blake Street Design Collective',
    deliveryMethod: 'CM/GC Pre-Construction + Build',
    summary:
      'Careful restoration and structural upgrade of a 1909 masonry foundry into creative studios, specialty roastery, and a double-height public event hall.',
    highlights: [
      'Salvaged and repointed 94% of original fired brick exterior',
      'Inserted freestanding HSS steel mezzanine preserving original trusses',
      'Full historic tax-credit documentation and landmark compliance',
    ],
    variant: 'foundry',
  },
  {
    id: 'golden-tech-campus',
    code: 'IW-2361',
    title: 'Clear Creek Engineering Pavilion',
    category: 'Commercial',
    location: 'Golden, CO',
    year: '2024',
    sqFt: '54,000 sq ft',
    timeline: '17 months',
    structuralSystem: 'Post-Tensioned Concrete Core & Steel Braced Frames',
    budgetRange: '$18.5M – $20.1M',
    architect: 'Peak Civic Partners',
    deliveryMethod: 'Design-Build GMP',
    summary:
      'Precision laboratory and office building featuring vibration-isolated concrete bays, high-bay prototype testing floor, and acoustic cedar baffles.',
    highlights: [
      'FF-50 / FL-35 superflat concrete slab across testing floor',
      'Coordinated BIM clash detection eliminated 110+ field RFIs',
      'Delivered 11 days ahead of institutional occupancy deadline',
    ],
    variant: 'timber',
  },
  {
    id: 'cherry-creek-courtyard',
    code: 'IW-2344',
    title: 'Cherry Creek Courtyard House',
    category: 'Custom Homes',
    location: 'Cherry Creek North, Denver, CO',
    year: '2024',
    sqFt: '5,900 sq ft',
    timeline: '15 months',
    structuralSystem: 'Architectural Cast Concrete & Douglas Fir Framing',
    budgetRange: '$4.9M – $5.4M',
    architect: 'Kestrel Residential Group',
    deliveryMethod: 'Fixed-Price Architectural Contract',
    summary:
      'Inward-facing urban sanctuary organized around a sunken limestone courtyard, floor-to-ceiling bronze glazing, and seamless interior-exterior concrete paving.',
    highlights: [
      'Continuous monolithic terrazzo slab with zero control-joint breaks',
      'Acoustically rated triple-pane glazing isolating urban street noise',
      'Custom rift-sawn white oak cabinetry milled to 1/16" tolerances',
    ],
    variant: 'courtyard',
  },
  {
    id: 'union-freight-depot',
    code: 'IW-2319',
    title: 'Platte Valley Freight Depot Hall',
    category: 'Adaptive Reuse',
    location: 'Lower Highland, Denver, CO',
    year: '2023',
    sqFt: '31,600 sq ft',
    timeline: '12 months',
    structuralSystem: 'Bowstring Timber Trusses & New Steel Shear Walls',
    budgetRange: '$9.8M – $10.6M',
    architect: 'Colorado Heritage Studio',
    deliveryMethod: 'CM/GC Pre-Construction + Build',
    summary:
      'Adaptive reuse of a timber rail freight warehouse transformed into a multi-tenant architectural showroom and food hall while keeping every historic truss visible.',
    highlights: [
      'Epoxy-injected and steel-splinted 14 original 65-foot timber trusses',
      'Above-deck continuous insulation upgraded roof to R-38 standard',
      'Integrated under-slab utility trenches for future tenant flexibility',
    ],
    variant: 'hall',
  },
];

export interface ServiceItem {
  code: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    code: 'S-01',
    title: 'Design-Build',
    summary:
      'One accountable contract uniting structural engineering, architectural coordination, permitting, and self-performed construction under a single schedule.',
    deliverables: ['Integrated schematic budgeting', 'Single-source GMP contract', 'Fast-track permit phasing'],
  },
  {
    code: 'S-02',
    title: 'General Contracting',
    summary:
      'Disciplined field management for ground-up commercial facilities, institutional spaces, and architect-designed custom homes across Colorado.',
    deliverables: ['Dedicated on-site superintendent', 'Weekly cost & schedule ledger', 'Self-performed concrete & carpentry'],
  },
  {
    code: 'S-03',
    title: 'Pre-Construction Estimating',
    summary:
      'Early-stage constructability reviews, subcontractor bid leveling, and value-engineering studies that lock down budget certainty before excavation.',
    deliverables: ['Line-item material takeoffs', 'Lead-time risk register', 'Structural system cost comparisons'],
  },
  {
    code: 'S-04',
    title: 'Historic Restoration',
    summary:
      'Seismic retrofitting, unreinforced masonry repair, and timber-truss preservation tailored to landmark buildings and urban adaptive-reuse projects.',
    deliverables: ['Laser-scan structural baselines', 'SHPO & landmark coordination', 'Custom steel & masonry integration'],
  },
];

export interface ProcessPhase {
  step: string;
  title: string;
  duration: string;
  description: string;
  outputs: string[];
}

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    step: '01',
    title: 'Pre-Construction',
    duration: 'Weeks 1–6',
    description:
      'Site feasibility, geotechnical review, trade-partner pricing, and an open-book baseline estimate aligned with your architectural program.',
    outputs: ['Target-value cost model', 'Master milestone schedule', 'Site logistics plan'],
  },
  {
    step: '02',
    title: 'Structural Engineering',
    duration: 'Weeks 7–14',
    description:
      'Full 3D BIM coordination across steel, concrete, timber, and MEP trades to resolve clashes digitally before a single beam reaches the site.',
    outputs: ['Stamped shop drawings', 'Submittal approval log', 'Permit-ready CD set'],
  },
  {
    step: '03',
    title: 'Field Execution',
    duration: 'Months 4–18',
    description:
      'Daily quality inspections, strict OSHA safety compliance, real-time RFI tracking, and bi-weekly owner walkthroughs from foundation through finishes.',
    outputs: ['Weekly photo & safety log', 'Third-party material tests', 'Monthly pay-app transparency'],
  },
  {
    step: '04',
    title: 'Handover & Warranty',
    duration: 'Closeout + 24 Mo',
    description:
      'Zero-punch commissioning, digital as-built drawings, facility operator training, and a dedicated 2-year structural & workmanship warranty.',
    outputs: ['Digital O&M manual', 'MEP balancing report', 'Scheduled 11-month walkthrough'],
  },
];

export const SAFETY_CREDENTIALS = [
  { label: 'EMR Safety Rating', value: '0.62', detail: '38% below national commercial average' },
  { label: 'OSHA Recordable Rate', value: '0.41', detail: 'Zero lost-time incidents since 2022' },
  { label: 'Bonding Capacity', value: '$85M', detail: 'Single-project surety backing' },
  { label: 'CO General Contractor', value: '#B-88412', detail: 'Denver, Boulder & Jefferson Counties' },
] as const;

export const CERTIFICATIONS = [
  'OSHA 30-Hour Certified Field Superintendents',
  'AGC Colorado Member Firm',
  'USGBC LEED AP Building Design + Construction',
  'AIChE & ACI Structural Concrete Certified',
] as const;

export const TESTIMONIALS = [
  {
    quote:
      'Ironwood held a tight GMP across 19 months on a zero-lot-line LoDo site. Every field issue came to us with two engineered options and exact cost impacts.',
    author: 'Martin Halvorsen',
    role: 'Principal, Front Range Studio Architects',
    project: 'Larimer Square Mass-Timber Atrium',
  },
  {
    quote:
      'Their pre-construction team caught a bedrock anomaly and redesigned the retaining wall sequence before excavation, saving over $420,000 in schedule delays.',
    author: 'Elena Morales',
    role: 'VP of Facilities, Clear Creek Systems',
    project: 'Clear Creek Engineering Pavilion',
  },
  {
    quote:
      'Respecting a 1909 brick foundry while meeting modern seismic and energy codes requires rare field craft. Ironwood delivered both on the exact handover date.',
    author: 'David Kowalski',
    role: 'Managing Partner, Blake Street Holdings',
    project: 'RiNo Historic Iron Foundry Conversion',
  },
] as const;
