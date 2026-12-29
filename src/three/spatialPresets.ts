export type LightingMood = 'dawn' | 'daylight' | 'nocturne';
export type SpatialViewMode = 'inside' | 'dollhouse';
export type RoomArchetype =
  | 'kyoto-penthouse'
  | 'oslo-hotel-lobby'
  | 'milan-gallery'
  | 'zurich-residence'
  | 'bredgade-house'
  | 'naoshima-retreat';

export interface SpatialHotspot {
  id: string;
  label: string;
  material: string;
  note: string;
  position: [number, number, number];
  lookTarget: [number, number, number];
}

export interface CameraBookmark {
  id: string;
  label: string;
  yawDeg: number;
  pitchDeg: number;
  fov: number;
}

export interface RoomSpatialPreset {
  id: RoomArchetype;
  title: string;
  dimensions: { width: number; height: number; depth: number };
  palette: {
    wall: string;
    ceiling: string;
    floor: string;
    primary: string;
    secondary: string;
    accent: string;
    metal: string;
  };
  floorStyle: 'travertine' | 'basalt' | 'terrazzo' | 'oak' | 'concrete';
  ceilingStyle: 'slatted' | 'vaulted' | 'gallery' | 'coffered' | 'concrete';
  initialCamera: {
    position: [number, number, number];
    yawDeg: number;
    pitchDeg: number;
    fov: number;
  };
  dollhouseCamera: {
    position: [number, number, number];
    target: [number, number, number];
    fov: number;
  };
  bookmarks: CameraBookmark[];
  hotspots: SpatialHotspot[];
}

export const SPATIAL_PRESETS: Record<RoomArchetype, RoomSpatialPreset> = {
  'kyoto-penthouse': {
    id: 'kyoto-penthouse',
    title: 'Higashiyama Sky Residence',
    dimensions: { width: 9.6, height: 3.4, depth: 7.4 },
    palette: {
      wall: '#B8B1A6',
      ceiling: '#A99983',
      floor: '#B9AE9D',
      primary: '#CFC7B9',
      secondary: '#3A2E24',
      accent: '#23201C',
      metal: '#2F2A24',
    },
    floorStyle: 'travertine',
    ceilingStyle: 'slatted',
    initialCamera: { position: [-2.6, 1.62, 2.3], yawDeg: 40, pitchDeg: -4, fov: 62 },
    dollhouseCamera: { position: [9.8, 7.6, 9.6], target: [0, 1.1, 0], fov: 40 },
    bookmarks: [
      { id: 'entry', label: 'Arrival', yawDeg: 40, pitchDeg: -4, fov: 62 },
      { id: 'dining', label: 'Travertine Table', yawDeg: 58, pitchDeg: -10, fov: 50 },
      { id: 'horizon', label: 'Higashiyama View', yawDeg: 14, pitchDeg: 3, fov: 66 },
    ],
    hotspots: [
      {
        id: 'slat-ceiling',
        label: 'Slatted White Oak',
        material: 'Brushed Hokkaido Oak',
        note: 'Acoustic timber fins aligned to a 900mm modular ceiling rhythm.',
        position: [0.4, 3.18, -0.6],
        lookTarget: [0.4, 3.18, -0.6],
      },
      {
        id: 'dining-monolith',
        label: 'Travertine Table',
        material: 'Honed Roman Travertine',
        note: 'Book-matched Tivoli stone slab resting on sculptural twin plinths.',
        position: [1.5, 0.92, -0.2],
        lookTarget: [1.5, 0.72, -0.2],
      },
      {
        id: 'boucle-lounge',
        label: 'Curved Sofa',
        material: 'Unbleached Gotland Bouclé',
        note: 'Low-slung wool upholstery dampening stone and glass reverberation.',
        position: [-1.1, 0.85, -1.3],
        lookTarget: [-1.1, 0.55, -1.3],
      },
    ],
  },
  'oslo-hotel-lobby': {
    id: 'oslo-hotel-lobby',
    title: 'Fjordhus Sanctuary Lounge',
    dimensions: { width: 10.8, height: 4.4, depth: 8.6 },
    palette: {
      wall: '#ACA59B',
      ceiling: '#9F988E',
      floor: '#242728',
      primary: '#163530',
      secondary: '#342F29',
      accent: '#9A8354',
      metal: '#A68A54',
    },
    floorStyle: 'basalt',
    ceilingStyle: 'vaulted',
    initialCamera: { position: [0, 1.68, 3.1], yawDeg: 0, pitchDeg: 3, fov: 66 },
    dollhouseCamera: { position: [11.2, 8.8, 10.8], target: [0, 1.3, -0.3], fov: 40 },
    bookmarks: [
      { id: 'vaults', label: 'Vault Axis', yawDeg: 0, pitchDeg: 4, fov: 66 },
      { id: 'banquette', label: 'Mohair Lounge', yawDeg: -26, pitchDeg: -8, fov: 52 },
      { id: 'reception', label: 'Basalt Desk', yawDeg: 28, pitchDeg: -6, fov: 54 },
    ],
    hotspots: [
      {
        id: 'plaster-vault',
        label: 'Plaster Vaults',
        material: 'Hand-Troweled Gotland Lime',
        note: 'Continuous vaulted arches concealing 2,400K linear cove uplights.',
        position: [0, 3.6, -2.0],
        lookTarget: [0, 3.6, -2.0],
      },
      {
        id: 'mohair-banquette',
        label: 'Emerald Banquette',
        material: 'Mineral Mohair · Kvadrat',
        note: 'Deep channel-stitched velvet island anchored into dark Telemark basalt.',
        position: [-2.1, 0.9, -1.0],
        lookTarget: [-2.1, 0.5, -1.0],
      },
      {
        id: 'brass-pendant',
        label: 'Reception Monolith',
        material: 'Unlacquered Brass & Basalt',
        note: 'Honed stone concierge plinth crowned by a linear brushed brass bar.',
        position: [2.4, 1.05, -1.6],
        lookTarget: [2.4, 0.85, -1.6],
      },
    ],
  },
  'milan-gallery': {
    id: 'milan-gallery',
    title: 'Fondazione Brera Pavilion',
    dimensions: { width: 8.8, height: 4.8, depth: 11.4 },
    palette: {
      wall: '#D3D3CE',
      ceiling: '#CACAC4',
      floor: '#ABA79E',
      primary: '#C9BEA9',
      secondary: '#BDA586',
      accent: '#232422',
      metal: '#2F2E2B',
    },
    floorStyle: 'terrazzo',
    ceilingStyle: 'gallery',
    initialCamera: { position: [-1.4, 1.66, 3.9], yawDeg: 18, pitchDeg: 0, fov: 62 },
    dollhouseCamera: { position: [10.6, 9.2, 11.8], target: [0, 1.4, -0.8], fov: 40 },
    bookmarks: [
      { id: 'nave', label: 'Gallery Nave', yawDeg: 18, pitchDeg: 0, fov: 62 },
      { id: 'plinths', label: 'Sculpture Plinths', yawDeg: -16, pitchDeg: -6, fov: 48 },
      { id: 'bench', label: 'Cantilever Bench', yawDeg: 40, pitchDeg: -8, fov: 54 },
    ],
    hotspots: [
      {
        id: 'travertine-plinth',
        label: 'Split-Face Plinths',
        material: 'Tivoli Travertine & Ceramic',
        note: 'Raw quarry-split monoliths elevating hand-thrown dark stoneware vessels.',
        position: [-1.7, 1.15, -1.2],
        lookTarget: [-1.7, 1.0, -1.2],
      },
      {
        id: 'oak-bench',
        label: 'Floating Bench',
        material: 'Cantilevered Jutland Oak',
        note: 'Four-meter solid timber seat cantilevered invisibly from limewash wall.',
        position: [2.8, 0.72, -1.4],
        lookTarget: [2.8, 0.5, -1.4],
      },
      {
        id: 'clerestory',
        label: 'Clerestory Shaft',
        material: 'Lombardy Mineral Limewash',
        note: 'High southern aperture painting shifting diagonal shadows across terrazzo.',
        position: [3.2, 3.9, -2.5],
        lookTarget: [3.2, 3.7, -2.5],
      },
    ],
  },
  'zurich-residence': {
    id: 'zurich-residence',
    title: 'Seefeld Courtyard Villa',
    dimensions: { width: 9.2, height: 3.3, depth: 7.8 },
    palette: {
      wall: '#C8C8C2',
      ceiling: '#BEBEB8',
      floor: '#7C8081',
      primary: '#868A8B',
      secondary: '#282927',
      accent: '#9A8458',
      metal: '#B59B69',
    },
    floorStyle: 'concrete',
    ceilingStyle: 'coffered',
    initialCamera: { position: [-2.8, 1.62, 2.4], yawDeg: 46, pitchDeg: -4, fov: 62 },
    dollhouseCamera: { position: [9.8, 7.2, 9.8], target: [0, 1.0, -0.3], fov: 40 },
    bookmarks: [
      { id: 'kitchen', label: 'Overview', yawDeg: 46, pitchDeg: -4, fov: 62 },
      { id: 'island', label: 'Vals Monolith', yawDeg: 52, pitchDeg: -10, fov: 48 },
      { id: 'courtyard', label: 'Inner Garden', yawDeg: 6, pitchDeg: 2, fov: 64 },
    ],
    hotspots: [
      {
        id: 'marble-island',
        label: 'Alpine Marble Island',
        material: 'Book-Matched Graubünden Stone',
        note: 'Single chamfered stone block integrating induction and concealed drainage.',
        position: [0.4, 1.0, -0.2],
        lookTarget: [0.4, 0.85, -0.2],
      },
      {
        id: 'brass-rail',
        label: 'Suspension Bar',
        material: 'Unlacquered Copenhagen Brass',
        note: 'Slender brushed linear luminaire suspended above the culinary monolith.',
        position: [0.4, 2.15, -0.2],
        lookTarget: [0.4, 2.1, -0.2],
      },
      {
        id: 'charcoal-oak',
        label: 'Charcoal Joinery',
        material: 'Stained Bavarian Oak',
        note: 'Floor-to-ceiling tall cabinetry with crisp recessed vertical shadow reveals.',
        position: [3.6, 1.65, -0.8],
        lookTarget: [3.6, 1.5, -0.8],
      },
    ],
  },
  'bredgade-house': {
    id: 'bredgade-house',
    title: 'Bredgade Archive Library',
    dimensions: { width: 9.0, height: 3.9, depth: 9.4 },
    palette: {
      wall: '#D1CCC2',
      ceiling: '#C9C4B8',
      floor: '#B49E82',
      primary: '#C2AD91',
      secondary: '#525550',
      accent: '#413930',
      metal: '#8A7349',
    },
    floorStyle: 'oak',
    ceilingStyle: 'coffered',
    initialCamera: { position: [-1.8, 1.65, 3.1], yawDeg: 24, pitchDeg: 2, fov: 64 },
    dollhouseCamera: { position: [10.4, 8.2, 10.6], target: [0, 1.2, -0.4], fov: 40 },
    bookmarks: [
      { id: 'archive', label: 'Reading Bay', yawDeg: 24, pitchDeg: 2, fov: 64 },
      { id: 'stacks', label: 'Douglas Stacks', yawDeg: -34, pitchDeg: 4, fov: 56 },
      { id: 'skylight', label: 'Skylight Well', yawDeg: 0, pitchDeg: 32, fov: 66 },
    ],
    hotspots: [
      {
        id: 'fir-shelving',
        label: 'Archive Shelving',
        material: 'Dinesen Douglas Fir',
        note: 'Structural full-height shelving housing 14,000 architectural monographs.',
        position: [-3.4, 1.85, -1.2],
        lookTarget: [-3.4, 1.7, -1.2],
      },
      {
        id: 'reading-table',
        label: 'Study Table',
        material: 'Oiled Oak & Smoked Bronze',
        note: 'Long communal reading surface illuminated by low-glare brass task lights.',
        position: [0.3, 0.92, -0.4],
        lookTarget: [0.3, 0.72, -0.4],
      },
    ],
  },
  'naoshima-retreat': {
    id: 'naoshima-retreat',
    title: 'Seto Inland Bath Pavilion',
    dimensions: { width: 9.8, height: 3.6, depth: 8.2 },
    palette: {
      wall: '#8E8D88',
      ceiling: '#7F7E79',
      floor: '#6F7270',
      primary: '#CFB996',
      secondary: '#454A4A',
      accent: '#283635',
      metal: '#504C45',
    },
    floorStyle: 'concrete',
    ceilingStyle: 'concrete',
    initialCamera: { position: [-2.4, 1.62, 2.5], yawDeg: 36, pitchDeg: -6, fov: 64 },
    dollhouseCamera: { position: [10.4, 7.6, 10.2], target: [0, 1.0, -0.3], fov: 40 },
    bookmarks: [
      { id: 'arrival', label: 'Deck Entry', yawDeg: 36, pitchDeg: -6, fov: 64 },
      { id: 'basin', label: 'Thermal Basin', yawDeg: 18, pitchDeg: -16, fov: 56 },
      { id: 'sea', label: 'Sea Aperture', yawDeg: 0, pitchDeg: 0, fov: 68 },
    ],
    hotspots: [
      {
        id: 'granite-pool',
        label: 'Soaking Basin',
        material: 'Carved Aji Granite',
        note: 'Still mineral water sunken flush inside a dark honed stone perimeter.',
        position: [0.8, 0.45, -1.2],
        lookTarget: [0.8, 0.2, -1.2],
      },
      {
        id: 'hinoki-deck',
        label: 'Cypress Walkway',
        material: 'Kiso Valley Hinoki',
        note: 'Aromatic slatted cypress decking leading directly toward the sea opening.',
        position: [-2.2, 0.35, -0.2],
        lookTarget: [-2.2, 0.15, -0.2],
      },
    ],
  },
};

export const MOOD_LIGHTING: Record<
  LightingMood,
  {
    label: string;
    skyTop: string;
    skyHorizon: string;
    fogColor: string;
    fogDensity: number;
    sunColor: string;
    sunIntensity: number;
    sunPosition: [number, number, number];
    hemiSky: string;
    hemiGround: string;
    hemiIntensity: number;
    coveColor: string;
    coveIntensity: number;
    envIntensity: number;
    exposure: number;
  }
> = {
  dawn: {
    label: 'Dawn',
    skyTop: '#1E2A38',
    skyHorizon: '#B8957C',
    fogColor: '#36363C',
    fogDensity: 0.025,
    sunColor: '#FFCA99',
    sunIntensity: 1.9,
    sunPosition: [-8, 3.2, -7],
    hemiSky: '#6C8094',
    hemiGround: '#2C2620',
    hemiIntensity: 0.42,
    coveColor: '#FFB067',
    coveIntensity: 3.4,
    envIntensity: 0.16,
    exposure: 0.96,
  },
  daylight: {
    label: 'Daylight',
    skyTop: '#6A869B',
    skyHorizon: '#C9C4BA',
    fogColor: '#989993',
    fogDensity: 0.017,
    sunColor: '#FFF1D9',
    sunIntensity: 2.8,
    sunPosition: [6.5, 8.8, -6.5],
    hemiSky: '#BAC7D0',
    hemiGround: '#4A433B',
    hemiIntensity: 0.56,
    coveColor: '#FFD6A3',
    coveIntensity: 0.9,
    envIntensity: 0.28,
    exposure: 0.98,
  },
  nocturne: {
    label: 'Nocturne',
    skyTop: '#05080D',
    skyHorizon: '#101822',
    fogColor: '#0A0D10',
    fogDensity: 0.036,
    sunColor: '#48607A',
    sunIntensity: 0.28,
    sunPosition: [-5, 7, -6],
    hemiSky: '#1A2430',
    hemiGround: '#14110E',
    hemiIntensity: 0.16,
    coveColor: '#FFA14A',
    coveIntensity: 6.5,
    envIntensity: 0.06,
    exposure: 0.9,
  },
};

export function getSpatialPreset(projectId: string): RoomSpatialPreset {
  if (projectId in SPATIAL_PRESETS) {
    return SPATIAL_PRESETS[projectId as RoomArchetype];
  }
  return SPATIAL_PRESETS['kyoto-penthouse'];
}

export function clampPitchDeg(pitchDeg: number): number {
  return Math.max(-56, Math.min(58, pitchDeg));
}

export function normalizeYawDeg(yawDeg: number): number {
  const mod = yawDeg % 360;
  return mod < 0 ? mod + 360 : mod;
}

export function clampFov(fov: number): number {
  return Math.max(38, Math.min(82, fov));
}

export function computeYawPitchToTarget(
  from: [number, number, number],
  to: [number, number, number]
): { yawDeg: number; pitchDeg: number } {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const dz = to[2] - from[2];
  const horiz = Math.sqrt(dx * dx + dz * dz) || 1e-5;
  const yawRad = Math.atan2(dx, -dz);
  const pitchRad = Math.atan2(dy, horiz);
  return {
    yawDeg: normalizeYawDeg((yawRad * 180) / Math.PI),
    pitchDeg: clampPitchDeg((pitchRad * 180) / Math.PI),
  };
}

export function shortestAngleDeltaDeg(fromDeg: number, toDeg: number): number {
  let delta = ((toDeg - fromDeg + 540) % 360) - 180;
  if (delta < -180) delta += 360;
  return delta;
}
