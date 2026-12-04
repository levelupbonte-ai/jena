export type AppRoute =
  | { page: 'home' }
  | { page: 'work' }
  | { page: 'work-detail'; id: string }
  | { page: 'services'; highlight?: string }
  | { page: 'about' }
  | { page: 'contact'; topic?: string };

export function parsePathname(pathname: string, search = ''): AppRoute {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (cleanPath === '/') {
    return { page: 'home' };
  }
  if (cleanPath === '/gallery' || cleanPath === '/galerie' || cleanPath === '/work') {
    return { page: 'work' };
  }
  if (
    cleanPath.startsWith('/gallery/') ||
    cleanPath.startsWith('/galerie/') ||
    cleanPath.startsWith('/work/')
  ) {
    const prefix = cleanPath.startsWith('/gallery/')
      ? '/gallery/'
      : cleanPath.startsWith('/galerie/')
        ? '/galerie/'
        : '/work/';
    const id = cleanPath.slice(prefix.length).trim();
    if (id) {
      return { page: 'work-detail', id };
    }
    return { page: 'work' };
  }
  if (cleanPath === '/styles' || cleanPath === '/services') {
    const highlight = params.get('style') ?? params.get('service') ?? undefined;
    return { page: 'services', highlight };
  }
  if (cleanPath === '/studio' || cleanPath === '/atelier' || cleanPath === '/about') {
    return { page: 'about' };
  }
  if (cleanPath === '/book' || cleanPath === '/reserver' || cleanPath === '/contact') {
    const topic = params.get('project') ?? params.get('projet') ?? params.get('topic') ?? undefined;
    return { page: 'contact', topic };
  }

  return { page: 'home' };
}

export function isNavActive(route: AppRoute, target: 'work' | 'services' | 'about' | 'contact'): boolean {
  if (target === 'work') {
    return route.page === 'work' || route.page === 'work-detail';
  }
  return route.page === target;
}

export const NAV_EXPAND_SCROLL_Y = 48;

export function shouldExpandNavPill(scrollY: number): boolean {
  return scrollY > NAV_EXPAND_SCROLL_Y;
}
