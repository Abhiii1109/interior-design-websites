import { HERO_IMAGE, MATERIAL_FLATLAY_IMAGE, PROJECTS } from './studioData';

export interface JournalEssay {
  id: string;
  number: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  alt: string;
  paragraphs: string[];
  pullQuote: string;
}

export const JOURNAL_ESSAYS: JournalEssay[] = [
  {
    id: 'northern-daylight',
    number: '01',
    title: 'On Northern Daylight',
    category: 'Light & Space',
    date: 'Spring 2026',
    readTime: '6 min read',
    author: 'Soren Holm',
    excerpt:
      'Why low Scandinavian sun angles demand matte open-pore stone, recessed ceiling coves, and far fewer walls than conventional floorplans assume.',
    image: PROJECTS[2].image ?? HERO_IMAGE.src,
    alt: 'Diagonal afternoon light beam cutting across mineral limewash gallery wall',
    pullQuote: 'A wall should never merely enclose a room; it should measure the passing afternoon.',
    paragraphs: [
      'In Copenhagen during November, direct sunlight barely climbs twelve degrees above the slate roofs. Rather than flooding rooms with harsh ceiling downlights, we tune vertical planes to catch soft grazing bounce—allowing mineral limewash to shift gently from slate blue at noon to pale chalk at dusk.',
      'Before specifying a single piece of millwork, our studio maps seasonal sun arcs onto physical plaster study models. Every doorway reveal, ceiling slat interval, and bench cantilever responds directly to where shadows rest at breakfast, midday, and winter twilight.',
      'When daylight behaves as the primary structural material, ornament becomes unnecessary. The room rearranges itself every hour without moving a single chair.',
    ],
  },
  {
    id: 'unsealed-brass',
    number: '02',
    title: 'The Patina of Unsealed Brass',
    category: 'Materiality',
    date: 'Winter 2025',
    readTime: '4 min read',
    author: 'Freja Lind',
    excerpt:
      'Against perfection and factory lacquer: how living metals, oiled walnut, and raw stone deepen gracefully across decades of human touch.',
    image: MATERIAL_FLATLAY_IMAGE.src,
    alt: 'Architectural material specimens showing travertine, smoked walnut, brass bar, and verde alpi marble',
    pullQuote: 'True luxury improves with contact; sterile finishes only begin to fail the day they are installed.',
    paragraphs: [
      'Most contemporary interiors are designed to look best for exactly twenty minutes—the morning a photographer packs away a tripod. Lacquered metals, synthetic stone resins, and matte plastic coatings fight age rather than partnering with it.',
      'Across our commissions in Zurich and Oslo, we leave brass unlacquered, walnut hand-rubbed with cold-pressed linseed oil, and Roman travertine unfilled. Over the first twelve months, door pulls warm where hands settle naturally and hearth ledges acquire a quiet satin sheen.',
      'These subtle traces transform architecture from a display object into an autobiography of the people who inhabit it.',
    ],
  },
  {
    id: 'stone-acoustics',
    number: '03',
    title: 'Quiet Acoustics in Stone',
    category: 'Craft & Sound',
    date: 'Autumn 2025',
    readTime: '5 min read',
    author: 'Haruto Sato',
    excerpt:
      'Balancing the visual permanence of basalt and monolithic marble with hidden timber slat absorption and heavy Gotland wool textiles.',
    image: PROJECTS[1].image ?? HERO_IMAGE.src,
    alt: 'Vaulted hand-troweled plaster lounge arches enclosing dark velvet banquettes',
    pullQuote: 'Silence is not the absence of sound, but the absence of echo.',
    paragraphs: [
      'A room can photograph serene yet feel exhausting the moment two people speak inside it. Hard plaster vaults, poured terrazzo, and broad glass walls reflect high-frequency clatter unless tuned deliberately behind the surface.',
      'At Fjordhus Sanctuary Lounge in Oslo, micro-perforated acoustic fleece sits invisibly beneath the hand-troweled lime vaults, paired with deep mohair banquettes and thick woven wool runners. Conversations drop instinctively to a softer register the second guests step through the basalt entry.',
      'Acoustic calm is the unseen dimension clients notice longest after leaving a space—and remember most vividly when returning.',
    ],
  },
  {
    id: 'copenhagen-kyoto',
    number: '04',
    title: 'Copenhagen Meets Higashiyama',
    category: 'Practice',
    date: 'Summer 2025',
    readTime: '7 min read',
    author: 'Soren Holm & Haruto Sato',
    excerpt:
      'Reflections on ten years of shared joinery vocabulary between Danish cabinetmaking traditions and Kyoto cedar architecture.',
    image: PROJECTS[0].image ?? HERO_IMAGE.src,
    alt: 'Minimalist penthouse bridging slatted white oak ceiling and travertine monolith',
    pullQuote: 'Two climates half a world apart arrived at the same conclusion: subtract until only calm remains.',
    paragraphs: [
      'When we opened our second studio in Higashiyama-ku, we expected stark contrast between Nordic craft and Japanese joinery. Instead we discovered remarkable kinship: reverence for seasonal light, visible structural honesty, and deep respect for the patience of cabinetmakers.',
      'Today our Copenhagen and Kyoto teams share drawings overnight across a single modular grid. A mortised white oak transom sketched near Bredgade may be prototyped days later by a third-generation joiner outside Kyoto.',
      'That quiet cross-pollination gives SØLV its unmistakable voice—warm yet disciplined, rooted in place yet free of nostalgia.',
    ],
  },
];
