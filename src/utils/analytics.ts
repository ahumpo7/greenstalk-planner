export type AnalyticsEventData = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: {
      track: (eventName: string, eventData?: AnalyticsEventData) => void;
    };
  }
}

export const UMAMI_SCRIPT_SRC = 'https://cloud.umami.is/script.js';

export function initAnalytics(websiteId?: string): boolean {
  const id = websiteId?.trim();
  if (!id || typeof document === 'undefined') return false;
  if (document.querySelector('script[data-umami-analytics]')) return false;

  const script = document.createElement('script');
  script.defer = true;
  script.src = UMAMI_SCRIPT_SRC;
  script.setAttribute('data-website-id', id);
  script.setAttribute('data-umami-analytics', 'true');
  document.head.appendChild(script);
  return true;
}

export function trackEvent(eventName: string, data?: AnalyticsEventData): void {
  if (typeof window === 'undefined') return;
  try {
    if (data) {
      window.umami?.track(eventName, data);
    } else {
      window.umami?.track(eventName);
    }
  } catch {
    // No-op if analytics is blocked or throws at runtime
  }
}
