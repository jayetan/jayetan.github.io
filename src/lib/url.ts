/**
 * URL helper for GitHub Pages. Respects the configured `base` (empty at the site root).
 * External links (http, mailto, #anchors) pass through untouched.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  if (path.startsWith('#')) return path;
  return `${base}/${path.replace(/^\//, '')}`;
}
