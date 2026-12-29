export type ProjectCategory = 'all' | 'residential' | 'hospitality' | 'cultural';

export interface MaterialSwatch {
  name: string;
  hex: string;
  origin: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  year: number;
  category: Exclude<ProjectCategory, 'all'>;
  areaSqm: number;
  image?: string;
  alt: string;
  leadArchitect: string;
  summary: string;
  narrative: string;
  materials: MaterialSwatch[];
  durationMonths: number;
  blueprintVariant?: 'courtyard' | 'pavilion';
  featuredSpan?: 'wide' | 'standard';
}

export interface InquiryFormInput {
  fullName: string;
  email: string;
  projectType: Exclude<ProjectCategory, 'all'>;
  location: string;
  budgetRange: string;
  timeline: string;
  brief: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  email?: string;
  location?: string;
  brief?: string;
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getAdjacentProjectIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev'
): number {
  if (total <= 0) {
    return 0;
  }
  const normalized = ((currentIndex % total) + total) % total;
  if (direction === 'next') {
    return (normalized + 1) % total;
  }
  return (normalized - 1 + total) % total;
}

export function formatArea(areaSqm: number, unit: 'sqm' | 'sqft' = 'sqm'): string {
  const safeArea = Number.isFinite(areaSqm) ? Math.max(0, areaSqm) : 0;
  if (unit === 'sqft') {
    return `${Math.round(safeArea * 10.7639).toLocaleString('en-US')} sq ft`;
  }
  return `${Math.round(safeArea).toLocaleString('en-US')} m²`;
}

export function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  const trimmedName = input.fullName.trim();
  const trimmedEmail = input.email.trim();
  const trimmedLocation = input.location.trim();
  const trimmedBrief = input.brief.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (trimmedLocation.length < 2) {
    errors.location = 'Please specify the project city or region.';
  }

  if (trimmedBrief.length < 20) {
    errors.brief = 'Please share at least 20 characters describing your space and goals.';
  }

  return errors;
}

export function generateInquiryReference(seed: number): string {
  const safeSeed = Math.abs(Math.floor(seed));
  const code = (safeSeed % 8999) + 1000;
  return `SA-${code}`;
}

export function sanitizeText(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

export interface SolarAtmosphereState {
  hour: number;
  timeLabel: string;
  phaseLabel: string;
  altitudeDeg: number;
  azimuthDeg: number;
  kelvin: number;
  beamXPercent: number;
  beamAngleDeg: number;
  beamOpacity: number;
  warmOverlayOpacity: number;
  nightOverlayOpacity: number;
  cssFilter: string;
}

export function computeSolarState(rawHour: number): SolarAtmosphereState {
  const hour = clamp(Number.isFinite(rawHour) ? rawHour : 12, 5.5, 22);
  const wholeHours = Math.floor(hour);
  const minutes = Math.round((hour - wholeHours) * 60);
  const adjHour = minutes === 60 ? wholeHours + 1 : wholeHours;
  const adjMin = minutes === 60 ? 0 : minutes;
  const timeLabel = `${String(adjHour).padStart(2, '0')}:${String(adjMin).padStart(2, '0')}`;

  // Solar arc peaks at 12:30 (62 deg), drops below horizon after ~19:15
  const normalizedDay = clamp((hour - 6) / 13.5, 0, 1);
  const rawSin = Math.sin(normalizedDay * Math.PI);
  const altitudeDeg = hour < 19.75 ? Math.round(rawSin * 62) : Math.max(0, Math.round((20.5 - hour) * 4));
  const azimuthDeg = Math.round(78 + ((hour - 5.5) / 16.5) * 196);

  let phaseLabel = 'Nocturne Glow';
  let kelvin = 2400;
  let warmOverlayOpacity = 0.08;
  let nightOverlayOpacity = 0.62;
  let beamOpacity = 0.14;
  let brightness = 0.62;
  let contrast = 1.18;
  let saturate = 0.88;
  let sepia = 0.14;

  if (hour < 8.5) {
    phaseLabel = 'First Light · Dawn';
    const t = clamp((hour - 5.5) / 3, 0, 1);
    kelvin = Math.round(3300 + t * 900);
    warmOverlayOpacity = 0.14 + (1 - t) * 0.12;
    nightOverlayOpacity = 0.34 * (1 - t);
    beamOpacity = 0.32 + t * 0.14;
    brightness = 0.86 + t * 0.14;
    contrast = 1.06;
    saturate = 0.84 + t * 0.12;
    sepia = 0.06;
  } else if (hour < 15.2) {
    phaseLabel = 'Architectural Zenith';
    kelvin = Math.round(5100 + Math.sin(normalizedDay * Math.PI) * 500);
    warmOverlayOpacity = 0.03;
    nightOverlayOpacity = 0;
    beamOpacity = 0.42;
    brightness = 1.04;
    contrast = 1.03;
    saturate = 0.98;
    sepia = 0;
  } else if (hour < 19.2) {
    phaseLabel = 'Amber Golden Hour';
    const t = clamp((hour - 15.2) / 4, 0, 1);
    kelvin = Math.round(4700 - t * 1950);
    warmOverlayOpacity = 0.18 + t * 0.24;
    nightOverlayOpacity = t * 0.28;
    beamOpacity = 0.56 - t * 0.18;
    brightness = 0.98 - t * 0.22;
    contrast = 1.1 + t * 0.06;
    saturate = 1.08 + t * 0.1;
    sepia = 0.18 + t * 0.18;
  } else {
    const t = clamp((hour - 19.2) / 2.8, 0, 1);
    phaseLabel = 'Nocturne Cove Light';
    kelvin = Math.round(2700 - t * 400);
    warmOverlayOpacity = 0.12;
    nightOverlayOpacity = 0.34 + t * 0.34;
    beamOpacity = 0.16;
    brightness = 0.68 - t * 0.12;
    contrast = 1.18 + t * 0.06;
    saturate = 0.86;
    sepia = 0.16;
  }

  const beamXPercent = Math.round(14 + ((hour - 5.5) / 16.5) * 72);
  const beamAngleDeg = Math.round(-36 + ((hour - 5.5) / 16.5) * 68);

  return {
    hour,
    timeLabel,
    phaseLabel,
    altitudeDeg,
    azimuthDeg,
    kelvin,
    beamXPercent,
    beamAngleDeg,
    beamOpacity,
    warmOverlayOpacity,
    nightOverlayOpacity,
    cssFilter: `brightness(${brightness.toFixed(2)}) contrast(${contrast.toFixed(2)}) saturate(${saturate.toFixed(2)}) sepia(${sepia.toFixed(2)})`,
  };
}

export function computeTrackIndex(scrollProgress: number, itemCount: number): number {
  if (itemCount <= 0) return 0;
  const clamped = clamp(scrollProgress, 0, 1);
  return Math.min(itemCount - 1, Math.floor(clamped * itemCount));
}

export interface SolarArcPoint {
  x: number;
  y: number;
  progress: number;
  isDaylight: boolean;
}

export function computeSolarArcPoint(rawHour: number): SolarArcPoint {
  const hour = clamp(Number.isFinite(rawHour) ? rawHour : 12, 5.5, 22);
  const progress = clamp((hour - 5.5) / 16.5, 0, 1);
  // Smooth semicircular SVG trajectory in viewBox 0 0 360 72
  const x = 18 + progress * 324;
  const arcSin = Math.sin(progress * Math.PI);
  const y = 60 - arcSin * 46;
  return {
    x: Number(x.toFixed(2)),
    y: Number(y.toFixed(2)),
    progress: Number(progress.toFixed(4)),
    isDaylight: hour >= 6 && hour <= 19.3,
  };
}
