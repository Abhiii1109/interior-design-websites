import assert from 'node:assert/strict';
import test from 'node:test';
import { getRouteTitle, parseRouteHash, routeToHash } from './router.ts';

test('parseRouteHash resolves all supported pages and fallbacks', () => {
  assert.deepEqual(parseRouteHash(''), { page: 'home' });
  assert.deepEqual(parseRouteHash('#/'), { page: 'home' });
  assert.deepEqual(parseRouteHash('#/top'), { page: 'home' });
  assert.deepEqual(parseRouteHash('#/spaces'), { page: 'spaces' });
  assert.deepEqual(parseRouteHash('#/spaces/'), { page: 'spaces' });
  assert.deepEqual(parseRouteHash('#/spaces/kyoto-penthouse'), {
    page: 'project',
    projectId: 'kyoto-penthouse',
  });
  assert.deepEqual(parseRouteHash('#/materials'), { page: 'materials' });
  assert.deepEqual(parseRouteHash('#/studio'), { page: 'studio' });
  assert.deepEqual(parseRouteHash('#/journal'), { page: 'journal' });
  assert.deepEqual(parseRouteHash('#/unknown-route'), { page: 'home' });
});

test('routeToHash round-trips every route accurately', () => {
  assert.equal(routeToHash({ page: 'home' }), '#/');
  assert.equal(routeToHash({ page: 'spaces' }), '#/spaces');
  assert.equal(
    routeToHash({ page: 'project', projectId: 'milan-gallery' }),
    '#/spaces/milan-gallery'
  );
  assert.equal(routeToHash({ page: 'materials' }), '#/materials');
  assert.equal(routeToHash({ page: 'studio' }), '#/studio');
  assert.equal(routeToHash({ page: 'journal' }), '#/journal');
});

test('getRouteTitle returns SØLV-branded labels', () => {
  assert.equal(getRouteTitle({ page: 'home' }), 'SØLV');
  assert.equal(getRouteTitle({ page: 'spaces' }), 'Spaces');
  assert.equal(
    getRouteTitle({ page: 'project', projectId: 'kyoto-penthouse' }, 'Higashiyama Sky Residence'),
    'Higashiyama Sky Residence'
  );
  assert.equal(getRouteTitle({ page: 'project', projectId: 'missing' }), 'Monograph');
  assert.equal(getRouteTitle({ page: 'materials' }), 'Materials');
  assert.equal(getRouteTitle({ page: 'studio' }), 'Studio');
  assert.equal(getRouteTitle({ page: 'journal' }), 'Journal');
});
