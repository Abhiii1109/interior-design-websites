import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clampFov,
  clampPitchDeg,
  computeYawPitchToTarget,
  getSpatialPreset,
  normalizeYawDeg,
  shortestAngleDeltaDeg,
  SPATIAL_PRESETS,
} from './spatialPresets.ts';

test('getSpatialPreset returns dedicated preset for every project and safely falls back', () => {
  const ids = Object.keys(SPATIAL_PRESETS);
  assert.equal(ids.length, 6);
  for (const id of ids) {
    const preset = getSpatialPreset(id);
    assert.equal(preset.id, id);
    assert.ok(preset.dimensions.width >= 8);
    assert.ok(preset.bookmarks.length >= 3);
    assert.ok(preset.hotspots.length >= 2);
  }
  assert.equal(getSpatialPreset('unknown-id').id, 'kyoto-penthouse');
});

test('camera clamping and angle normalization stay bounded', () => {
  assert.equal(clampPitchDeg(90), 58);
  assert.equal(clampPitchDeg(-90), -56);
  assert.equal(clampPitchDeg(12), 12);

  assert.equal(normalizeYawDeg(-30), 330);
  assert.equal(normalizeYawDeg(390), 30);
  assert.equal(normalizeYawDeg(0), 0);

  assert.equal(clampFov(10), 38);
  assert.equal(clampFov(120), 82);
  assert.equal(clampFov(62), 62);
});

test('shortestAngleDeltaDeg always picks minimal wrap-around turn', () => {
  assert.equal(shortestAngleDeltaDeg(350, 10), 20);
  assert.equal(shortestAngleDeltaDeg(10, 350), -20);
  assert.equal(shortestAngleDeltaDeg(90, 180), 90);
});

test('computeYawPitchToTarget points directly toward 3D hotspot coordinates', () => {
  const straightAhead = computeYawPitchToTarget([0, 1.6, 0], [0, 1.6, -5]);
  assert.ok(Math.abs(straightAhead.yawDeg) < 0.01);
  assert.ok(Math.abs(straightAhead.pitchDeg) < 0.01);

  const rightUp = computeYawPitchToTarget([0, 1.6, 0], [5, 3.6, 0]);
  assert.ok(Math.abs(rightUp.yawDeg - 90) < 0.1);
  assert.ok(rightUp.pitchDeg > 15 && rightUp.pitchDeg < 30);
});
