export type PageRoute =
  | { page: 'home' }
  | { page: 'spaces' }
  | { page: 'project'; projectId: string }
  | { page: 'materials' }
  | { page: 'studio' }
  | { page: 'journal' };

export function parseRouteHash(rawHash: string): PageRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!cleaned || cleaned === 'home' || cleaned === 'top') {
    return { page: 'home' };
  }
  if (cleaned === 'spaces') {
    return { page: 'spaces' };
  }
  if (cleaned.startsWith('spaces/')) {
    const projectId = cleaned.slice('spaces/'.length).trim();
    if (projectId.length > 0) {
      return { page: 'project', projectId };
    }
    return { page: 'spaces' };
  }
  if (cleaned === 'materials') {
    return { page: 'materials' };
  }
  if (cleaned === 'studio') {
    return { page: 'studio' };
  }
  if (cleaned === 'journal') {
    return { page: 'journal' };
  }
  return { page: 'home' };
}

export function routeToHash(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'spaces':
      return '#/spaces';
    case 'project':
      return `#/spaces/${route.projectId}`;
    case 'materials':
      return '#/materials';
    case 'studio':
      return '#/studio';
    case 'journal':
      return '#/journal';
  }
}

export function getRouteTitle(route: PageRoute, projectTitle?: string): string {
  switch (route.page) {
    case 'home':
      return 'SØLV';
    case 'spaces':
      return 'Spaces';
    case 'project':
      return projectTitle ?? 'Monograph';
    case 'materials':
      return 'Materials';
    case 'studio':
      return 'Studio';
    case 'journal':
      return 'Journal';
  }
}
