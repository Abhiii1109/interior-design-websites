import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  computeSolarArcPoint,
  computeSolarState,
  computeTrackIndex,
  filterProjectsByCategory,
  formatArea,
  generateInquiryReference,
  getAdjacentProjectIndex,
  sanitizeText,
  validateInquiryForm,
  type ProjectItem,
} from './studioLogic';

const mockProjects: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Kyoto Penthouse',
    location: 'Kyoto, Japan',
    year: 2026,
    category: 'residential',
    areaSqm: 280,
    alt: 'Kyoto Penthouse living space',
    leadArchitect: 'Haruto Sato',
    summary: 'Minimalist penthouse',
    narrative: 'Quiet interior.',
    materials: [],
    durationMonths: 14,
  },
  {
    id: 'p2',
    title: 'Oslo Hotel',
    location: 'Oslo, Norway',
    year: 2025,
    category: 'hospitality',
    areaSqm: 1120,
    alt: 'Oslo hotel lobby',
    leadArchitect: 'Freja Lind',
    summary: 'Boutique lobby',
    narrative: 'Carved plaster.',
    materials: [],
    durationMonths: 22,
  },
  {
    id: 'p3',
    title: 'Milan Gallery',
    location: 'Milan, Italy',
    year: 2025,
    category: 'cultural',
    areaSqm: 540,
    alt: 'Milan gallery room',
    leadArchitect: 'Soren Holm',
    summary: 'Exhibition gallery',
    narrative: 'Natural light.',
    materials: [],
    durationMonths: 11,
  },
];

test('filterProjectsByCategory returns all items when category is all', () => {
  assert.equal(filterProjectsByCategory(mockProjects, 'all').length, 3);
});

test('filterProjectsByCategory filters accurately by specific discipline', () => {
  const hospitality = filterProjectsByCategory(mockProjects, 'hospitality');
  assert.equal(hospitality.length, 1);
  assert.equal(hospitality[0].id, 'p2');
});

test('getAdjacentProjectIndex wraps around in both directions', () => {
  assert.equal(getAdjacentProjectIndex(0, 3, 'prev'), 2);
  assert.equal(getAdjacentProjectIndex(2, 3, 'next'), 0);
  assert.equal(getAdjacentProjectIndex(1, 3, 'next'), 2);
  assert.equal(getAdjacentProjectIndex(0, 0, 'next'), 0);
});

test('formatArea converts square meters cleanly', () => {
  assert.equal(formatArea(280, 'sqm'), '280 m²');
  assert.equal(formatArea(100, 'sqft'), '1,076 sq ft');
  assert.equal(formatArea(-5, 'sqm'), '0 m²');
});

test('clamp constrains numeric values within bounds', () => {
  assert.equal(clamp(1.5, 0, 1), 1);
  assert.equal(clamp(-0.2, 0, 1), 0);
  assert.equal(clamp(0.45, 0, 1), 0.45);
});

test('validateInquiryForm flags missing and malformed inputs', () => {
  const invalid = validateInquiryForm({
    fullName: 'A',
    email: 'not-an-email',
    location: '',
    projectType: 'residential',
    budgetRange: '$250k – $500k',
    timeline: 'Q3 2027',
    brief: 'Too short',
  });

  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.location);
  assert.ok(invalid.brief);
});

test('validateInquiryForm passes for complete valid consultation request', () => {
  const valid = validateInquiryForm({
    fullName: 'Elena Vance',
    email: 'elena@example.com',
    location: 'Copenhagen, Denmark',
    projectType: 'residential',
    budgetRange: '$500k – $1.2M',
    timeline: 'Q2 2027',
    brief: 'Full interior architecture renovation for a 240 square meter waterfront townhouse.',
  });

  assert.deepEqual(valid, {});
});

test('generateInquiryReference produces formatted 4-digit code', () => {
  const ref = generateInquiryReference(123456);
  assert.match(ref, /^SA-\d{4}$/);
});

test('sanitizeText trims and collapses whitespace', () => {
  assert.equal(sanitizeText('  Copenhagen   Studio  '), 'Copenhagen Studio');
});

test('computeSolarState returns distinct phases across the full day arc', () => {
  const dawn = computeSolarState(6.5);
  const zenith = computeSolarState(12.5);
  const golden = computeSolarState(17.5);
  const night = computeSolarState(21.25);

  assert.equal(dawn.phaseLabel, 'First Light · Dawn');
  assert.equal(zenith.phaseLabel, 'Architectural Zenith');
  assert.equal(golden.phaseLabel, 'Amber Golden Hour');
  assert.equal(night.phaseLabel, 'Nocturne Cove Light');
  assert.ok(zenith.altitudeDeg > dawn.altitudeDeg);
  assert.ok(night.nightOverlayOpacity > zenith.nightOverlayOpacity);
  assert.equal(computeSolarState(99).hour, 22);
  assert.equal(computeSolarState(-4).hour, 5.5);
});

test('computeTrackIndex maps scroll progress safely within plate bounds', () => {
  assert.equal(computeTrackIndex(0, 6), 0);
  assert.equal(computeTrackIndex(0.5, 6), 3);
  assert.equal(computeTrackIndex(1, 6), 5);
  assert.equal(computeTrackIndex(-0.5, 6), 0);
  assert.equal(computeTrackIndex(0.5, 0), 0);
});

test('computeSolarArcPoint maps hours along semicircular trajectory', () => {
  const start = computeSolarArcPoint(5.5);
  const peak = computeSolarArcPoint(13.75);
  const night = computeSolarArcPoint(21.5);

  assert.equal(start.x, 18);
  assert.equal(start.y, 60);
  assert.equal(start.isDaylight, false);
  assert.ok(peak.y < 20);
  assert.equal(peak.isDaylight, true);
  assert.ok(night.x > peak.x);
  assert.equal(night.isDaylight, false);
});
