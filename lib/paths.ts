/**
 * Prefix API paths with the Next.js / GitHub Pages base path when present.
 * Absolute `/api/...` fetches miss the project Pages prefix and 404.
 */
export function apiPath(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const fromEnv =
    process.env.NEXT_PUBLIC_BASE_PATH ||
    process.env.__NEXT_ROUTER_BASEPATH ||
    '';
  if (fromEnv) {
    return `${fromEnv}${normalized}`;
  }
  if (typeof window !== 'undefined') {
    const first = window.location.pathname.split('/').filter(Boolean)[0];
    if (first === 'RealEstateDashboard') {
      return `/RealEstateDashboard${normalized}`;
    }
  }
  return normalized;
}
