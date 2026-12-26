import { Tower } from '../types';
import { encodePlanToShareHash } from './storage';
import { trackEvent } from './analytics';

export type ShareScope = 'tower' | 'all';
export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'error';

export async function sharePlanLink(
  towers: Tower[],
  scope: ShareScope
): Promise<{ result: ShareResult; url: string }> {
  const hash = await encodePlanToShareHash(towers);
  const url = `${window.location.origin}${window.location.pathname}${hash}`;
  const title =
    scope === 'tower' && towers[0]
      ? `${towers[0].name} — TierGrow`
      : 'My TierGrow Garden Plan';
  const text =
    scope === 'tower' && towers[0]
      ? `Check out my "${towers[0].name}" vertical garden tower on TierGrow:`
      : `Check out my ${towers.length}-tower vertical garden plan on TierGrow:`;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      trackEvent('share_link_copy', { scope, method: 'native' });
      return { result: 'shared', url };
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return { result: 'cancelled', url };
      }
      // Fall through to clipboard copy if share API rejects unexpectedly
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    trackEvent('share_link_copy', { scope, method: 'clipboard' });
    return { result: 'copied', url };
  } catch {
    return { result: 'error', url };
  }
}
