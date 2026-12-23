import { afterEach, describe, expect, it, vi } from 'vitest';
import { trackEvent } from './analytics';

describe('trackEvent', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('is a no-op when window or umami is unavailable', () => {
    expect(() => trackEvent('sheets_connect')).not.toThrow();

    vi.stubGlobal('window', {});
    expect(() => trackEvent('sheets_connect', { status: 'ok' })).not.toThrow();
  });

  it('forwards event name and optional data to window.umami.track', () => {
    const track = vi.fn();
    vi.stubGlobal('window', { umami: { track } });

    trackEvent('sheets_connect');
    expect(track).toHaveBeenCalledWith('sheets_connect');

    trackEvent('tower_create', { template: 'strawberry', tiers: 5 });
    expect(track).toHaveBeenCalledWith('tower_create', { template: 'strawberry', tiers: 5 });
  });

  it('swallows runtime errors thrown by umami.track', () => {
    const track = vi.fn(() => {
      throw new Error('blocked');
    });
    vi.stubGlobal('window', { umami: { track } });

    expect(() => trackEvent('print_map')).not.toThrow();
  });
});
