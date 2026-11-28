/**
 * Utility to resolve static asset URLs safely across any deployment:
 * local development, subpaths (e.g. GitHub Pages /repo-name/), or root domain.
 */
export function assetUrl(path: string | undefined | null): string {
  if (!path) return '';
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:') ||
    path.startsWith('blob:')
  ) {
    return path;
  }

  // Remove leading slash to make it relative
  const clean = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';

  if (base.endsWith('/')) {
    return `${base}${clean}`;
  }
  return `${base}/${clean}`;
}
