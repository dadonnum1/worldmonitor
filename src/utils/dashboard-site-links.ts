/**
 * Site-link markup for the dashboard Settings surface (#10461).
 *
 * After the compact footer dropped the full nav row, Settings is the desktop
 * one-tap host for the same crawlable destinations the mobile More menu already
 * lists. Lives in `utils/` so components can render it without importing `app/`.
 */
import { escapeHtml } from './sanitize';
import {
  DASHBOARD_REFERENCE_LINKS,
} from '../config/dashboard-reference-links';

export function dashboardSiteLinksHtml(origin: string): string {
  // ReconnaissanceAI demo build: no off-site link row in Settings > About.
  void origin;
  return '';
}

/** Shared anchor HTML for the mobile More menu and any other shell host. */
export function dashboardReferenceAnchorsHtml(originPrefix: string): string {
  return DASHBOARD_REFERENCE_LINKS.map(({ label, path }) => {
    const href = `${originPrefix}${path}`;
    return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`;
  }).join('');
}
