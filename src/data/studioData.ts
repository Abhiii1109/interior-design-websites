import type { ProjectItem } from '../utils/studioLogic';

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_architectural_living_1798551794112.jpg',
  alt: 'Double-height minimalist living room with pale limestone hearth, fluted smoked walnut panels, and curved ivory linen sofa',
};

export const MATERIAL_FLATLAY_IMAGE = {
  src: '/src/assets/images/studio_material_flatlay_1798551797009.jpg',
  alt: 'Curated architectural material samples including travertine, verde alpi marble, smoked walnut, brushed brass, and ivory bouclé',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kyoto-penthouse',
    title: 'Higashiyama Sky Residence',
    location: 'Kyoto, Japan',
    year: 2026,
    category: 'residential',
    areaSqm: 310,
    image: '/src/assets/images/project_kyoto_penthouse_1798551795285.jpg',
    alt: 'Minimalist Japandi penthouse with slatted white oak ceiling, monolithic travertine dining table, and soft misty daylight',
    leadArchitect: 'Haruto Sato',
    summary: 'Slatted white oak planes and honed Roman travertine tuned to morning fog over Higashiyama.',
    narrative:
      'Designed as a quiet counterpoint to central Kyoto, this top-floor residence replaces conventional partitions with acoustic white oak ceiling slats and mineral lime plaster. Every joinery line aligns to a strict 900mm modular grid, allowing daylight to migrate across pale stone and dark timber from dawn until dusk.',
    materials: [
      { name: 'Roman Travertine', hex: '#DDD4C5', origin: 'Tivoli, Italy' },
      { name: 'Brushed White Oak', hex: '#C6B8A3', origin: 'Hokkaido, Japan' },
      { name: 'Ebonized Ash', hex: '#2E2B27', origin: 'Nagano, Japan' },
    ],
    durationMonths: 14,
    featuredSpan: 'wide',
  },
  {
    id: 'oslo-hotel-lobby',
    title: 'Fjordhus Sanctuary Lounge',
    location: 'Oslo, Norway',
    year: 2025,
    category: 'hospitality',
    areaSqm: 1180,
    image: '/src/assets/images/project_oslo_hotel_lobby_1798551796487.jpg',
    alt: 'Sculptural boutique hotel lobby with curved plaster arches, dark basalt floor, and deep forest green velvet banquette',
    leadArchitect: 'Freja Lind',
    summary: 'Hand-troweled vaulted plaster arches enclosing deep mineral mohair seating and basalt stone.',
    narrative:
      'Carved within a nineteenth-century maritime warehouse near Oslo harbor, Fjordhus trades conventional lobby openness for intimate acoustic vaults. Concealed linear cove illumination washes each hand-troweled plaster curve while dark Nordic basalt anchors custom emerald mohair banquettes.',
    materials: [
      { name: 'Nordic Basalt', hex: '#2A2F2F', origin: 'Telemark, Norway' },
      { name: 'Mineral Mohair', hex: '#1B3B36', origin: 'Kvadrat, Denmark' },
      { name: 'Raw Lime Plaster', hex: '#D8D3CA', origin: 'Gotland, Sweden' },
    ],
    durationMonths: 22,
    featuredSpan: 'standard',
  },
  {
    id: 'milan-gallery',
    title: 'Fondazione Brera Pavilion',
    location: 'Milan, Italy',
    year: 2025,
    category: 'cultural',
    areaSqm: 620,
    image: '/src/assets/images/project_milan_gallery_1798551796368.jpg',
    alt: 'Contemporary Milanese art gallery with mineral limewash walls, terrazzo floor, travertine plinths, and diagonal afternoon sunbeam',
    leadArchitect: 'Soren Holm',
    summary: 'Museum-grade limewash walls calibrated to frame shifting afternoon shafts across poured terrazzo.',
    narrative:
      'Commissioned for a private ceramic and sculpture collection in Brera, the gallery eliminates visual noise so material weight and shadow become primary exhibits. Split-face travertine plinths rise directly from poured Venetian terrazzo beneath a cantilevered four-meter European oak bench.',
    materials: [
      { name: 'Venetian Terrazzo', hex: '#A9A59B', origin: 'Vicenza, Italy' },
      { name: 'Mineral Limewash', hex: '#CECECB', origin: 'Lombardy, Italy' },
      { name: 'Cantilevered Oak', hex: '#BDA586', origin: 'Jutland, Denmark' },
    ],
    durationMonths: 11,
    featuredSpan: 'standard',
  },
  {
    id: 'zurich-residence',
    title: 'Seefeld Courtyard Villa',
    location: 'Zurich, Switzerland',
    year: 2026,
    category: 'residential',
    areaSqm: 445,
    image: '/src/assets/images/project_zurich_residence_1798551796671.jpg',
    alt: 'Minimalist Zurich villa kitchen with monolithic veined grey marble island, matte charcoal oak cabinetry, and garden courtyard view',
    leadArchitect: 'Freja Lind',
    summary: 'Monolithic Vals grey marble block anchored against floor-to-ceiling matte charcoal oak joinery.',
    narrative:
      'Set around a mossy inner maple courtyard, this private villa blurs the boundary between culinary workspace and contemplation room. A single book-matched stone monolith houses invisible induction and drainage, framed by slender blackened bronze hardware and a bespoke brass suspension bar.',
    materials: [
      { name: 'Alpine Grey Marble', hex: '#868A8B', origin: 'Graubünden, Switzerland' },
      { name: 'Charcoal Stained Oak', hex: '#282927', origin: 'Bavaria, Germany' },
      { name: 'Unlacquered Brass', hex: '#9A8458', origin: 'Copenhagen, Denmark' },
    ],
    durationMonths: 16,
    featuredSpan: 'wide',
  },
  {
    id: 'bredgade-house',
    title: 'Bredgade Archive Library',
    location: 'Copenhagen, Denmark',
    year: 2024,
    category: 'cultural',
    areaSqm: 390,
    alt: 'Architectural elevation blueprint of the Bredgade Archive Library reading room and courtyard gallery',
    leadArchitect: 'Soren Holm',
    summary: 'Private architectural monograph archive designed around north-facing reading bays and acoustic felt.',
    narrative:
      'Occupying two vaulted floors behind a neoclassical facade, the archive houses 14,000 architectural volumes. Integrated Douglas fir shelving doubles as structural bracing, creating rhythmic study alcoves with diffused skylight wells and zero glare across archival drawings.',
    materials: [
      { name: 'Dinesen Douglas Fir', hex: '#C2AD91', origin: 'Jutland, Denmark' },
      { name: 'Raw Wool Felt', hex: '#636560', origin: 'Kvadrat, Denmark' },
      { name: 'Smoked Bronze', hex: '#413930', origin: 'Aarhus, Denmark' },
    ],
    durationMonths: 13,
    blueprintVariant: 'courtyard',
    featuredSpan: 'standard',
  },
  {
    id: 'naoshima-retreat',
    title: 'Seto Inland Bath Pavilion',
    location: 'Naoshima, Japan',
    year: 2024,
    category: 'hospitality',
    areaSqm: 520,
    alt: 'Architectural floorplan drawing of the Seto Inland Bath Pavilion with stone soaking basins and cedar walkway',
    leadArchitect: 'Haruto Sato',
    summary: 'Coastal thermal bath pavilion carved into board-formed concrete, hinoki cypress, and granite pools.',
    narrative:
      'Oriented directly toward the Seto Inland Sea horizon, four private bath chambers progress from dark subterranean granite arrival halls into cedar-scented open-air soaking decks. Steam rises through slender ceiling apertures framed solely by raw mineral concrete and sea air.',
    materials: [
      { name: 'Hinoki Cypress', hex: '#CFB996', origin: 'Kiso Valley, Japan' },
      { name: 'Aji Granite', hex: '#6F7270', origin: 'Kagawa, Japan' },
      { name: 'Board-Formed Concrete', hex: '#94938E', origin: 'Okayama, Japan' },
    ],
    durationMonths: 19,
    blueprintVariant: 'pavilion',
    featuredSpan: 'standard',
  },
];

export interface MaterialSample {
  id: string;
  name: string;
  origin: string;
  category: string;
  finish: string;
  swatchHex: string;
  note: string;
  pairing: string;
}

export const MATERIAL_SAMPLES: MaterialSample[] = [
  {
    id: 'travertine',
    name: 'Honed Roman Travertine',
    origin: 'Tivoli, Italy',
    category: 'Natural Stone',
    finish: 'Open-pore matte',
    swatchHex: '#DDD4C5',
    note: 'Cut parallel to the sedimentary bedding plane to expose calm horizontal veining that absorbs harsh northern daylight.',
    pairing: 'Smoked walnut joinery & unlacquered brass',
  },
  {
    id: 'verde-alpi',
    name: 'Verde Alpi Marble',
    origin: 'Aosta Valley, Italy',
    category: 'Architectural Stone',
    finish: 'Soft satin honed',
    swatchHex: '#1B3B36',
    note: 'Our signature mineral accent stone. Deployed sparingly on hearth surrounds, plinths, and reception monoliths for deep chromatic weight.',
    pairing: 'Pale mineral limewash & warm white oak',
  },
  {
    id: 'smoked-walnut',
    name: 'Kiln-Smoked Walnut',
    origin: 'Central Europe',
    category: 'Solid Timber',
    finish: 'Raw linseed oil',
    swatchHex: '#4E3929',
    note: 'Treated through slow ammonia fuming rather than surface staining, allowing tonal variation to deepen gracefully over decades.',
    pairing: 'Honed travertine & ivory wool bouclé',
  },
  {
    id: 'boucle',
    name: 'Unbleached Wool Bouclé',
    origin: 'Gotland, Sweden',
    category: 'Upholstery Textile',
    finish: 'Heavy looped weave',
    swatchHex: '#EAE5DB',
    note: 'Woven from undyed fleece to lend tactile acoustic softness to monolithic stone and architectural plaster rooms.',
    pairing: 'Dark basalt floors & smoked bronze hardware',
  },
  {
    id: 'aged-brass',
    name: 'Unlacquered Brushed Brass',
    origin: 'Copenhagen, Denmark',
    category: 'Architectural Metal',
    finish: 'Hand-waxed satin',
    swatchHex: '#9A8354',
    note: 'Left living and unsealed so door pulls, faucets, and suspension fixtures record human touch with a quiet burnished patina.',
    pairing: 'Charcoal oak cabinetry & cool grey terrazzo',
  },
];

export interface ProcessStage {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  outcome: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Spatial & Light Study',
    duration: 'Weeks 1 – 4',
    summary:
      'We document existing architecture, seasonal solar angles, acoustic behavior, and how inhabitants move across the floorplan from morning through night.',
    deliverables: [
      'Laser-measured architectural baseline survey',
      'Solar daylight & shadow progression diagrams',
      'Two spatial zoning concepts with circulation paths',
    ],
    outcome: 'A clear architectural thesis grounding every structural and material decision.',
  },
  {
    number: '02',
    title: 'Material & Tactile Direction',
    duration: 'Weeks 5 – 10',
    summary:
      'Every surface is selected physically at full scale under your site’s actual natural light—never approved from glossy catalog swatches.',
    deliverables: [
      'Physical timber, stone, textile, and metal sample box',
      'Custom millwork elevations and lighting cove plans',
      'Atmosphere renders calibrated to real material reflectance',
    ],
    outcome: 'Locked interior material palette and millwork specification book.',
  },
  {
    number: '03',
    title: 'Technical Documentation & Craft',
    duration: 'Weeks 11 – 20',
    summary:
      'We translate poetic concepts into millimeter-accurate tender drawings for stone fabricators, master joiners, lighting engineers, and contractors.',
    deliverables: [
      'Full 1:5 and 1:20 bespoke joinery detail drawings',
      'Quarry slab selection and dry-lay inspection visits',
      'Integrated architectural lighting and acoustic schedules',
    ],
    outcome: 'Zero ambiguity on site and faithful execution down to every shadow gap.',
  },
  {
    number: '04',
    title: 'Furniture Curation & Handover',
    duration: 'Final 6 – 8 Weeks',
    summary:
      'From vintage Scandinavian seating to custom ceramic lighting, we oversee installation, art placement, and final lighting calibration.',
    deliverables: [
      'Bespoke furniture fabrication & antique sourcing',
      'On-site styling, textile dressing, and art hanging',
      'Care & patina maintenance monograph for owners',
    ],
    outcome: 'A serene, inhabited space delivered complete and ready for quiet living.',
  },
];

export const STUDIO_METRICS = [
  { value: '14', label: 'Years of architectural practice' },
  { value: '68', label: 'Completed residences & spaces' },
  { value: '2', label: 'Studios in Copenhagen & Kyoto' },
  { value: '11', label: 'International design awards' },
];

export interface PrincipalProfile {
  initials: string;
  name: string;
  role: string;
  city: string;
  tenure: string;
  bio: string;
  specialty: string;
}

export const PRINCIPALS: PrincipalProfile[] = [
  {
    initials: 'SH',
    name: 'Soren Holm',
    role: 'Founding Partner',
    city: 'Copenhagen',
    tenure: 'Since 2012',
    bio: 'Trained at the Royal Danish Academy, Soren leads spatial proportioning, cultural pavilion architecture, and daylight studies across Europe.',
    specialty: 'Spatial Architecture · Cultural',
  },
  {
    initials: 'FL',
    name: 'Freja Lind',
    role: 'Design Director',
    city: 'Copenhagen',
    tenure: 'Since 2015',
    bio: 'Former senior interior architect in Zurich, Freja oversees custom stone fabrication, bespoke millwork detailing, and private residential commissions.',
    specialty: 'Residential · Material Craft',
  },
  {
    initials: 'HS',
    name: 'Haruto Sato',
    role: 'Managing Partner',
    city: 'Kyoto',
    tenure: 'Since 2018',
    bio: 'Bridging Japanese joinery traditions with Nordic minimalism, Haruto directs hospitality sanctuaries and regional timber collaborations in Japan.',
    specialty: 'Hospitality · Timber Joinery',
  },
];

export interface ClientTestimonial {
  quote: string;
  author: string;
  role: string;
  project: string;
  outcome: string;
}

export const TESTIMONIALS: ClientTestimonial[] = [
  {
    quote:
      'Before working with SØLV our nineteenth-century floorplan felt fragmented and dark. They stripped away three unnecessary corridors and anchored the apartment around natural daylight—it feels twice as calm and genuinely timeless.',
    author: 'Mads Halvorsen',
    role: 'Managing Director, Fjordhus Hospitality',
    project: 'Fjordhus Sanctuary Lounge, Oslo',
    outcome: '+38% direct evening lounge bookings within 6 months of reopening',
  },
  {
    quote:
      'Every drawer reveal, travertine miter, and brass light switch feels considered. Living in our Zurich villa for a year now, the materials have grown warmer rather than dated.',
    author: 'Dr. Clara & Lukas Meyer',
    role: 'Private Residential Clients',
    project: 'Seefeld Courtyard Villa, Zurich',
    outcome: 'Delivered on schedule in 16 months with zero post-handover snags',
  },
];

export const MARQUEE_ITEMS = [
  'Spatial Architecture',
  'Private Residences',
  'Boutique Hospitality',
  'Cultural Pavilions',
  'Bespoke Millwork',
  'Copenhagen · Kyoto',
];
