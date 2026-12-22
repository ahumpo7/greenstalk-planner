import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  createEmptyTiers,
  createTower,
  decodePlanFromHash,
  encodePlanToHash,
  saveTowers,
} from './storage';

describe('storage', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('creates empty tiers with 6 pockets per tier', () => {
    const tiers = createEmptyTiers(4);
    expect(tiers).toHaveLength(4);
    expect(tiers[0].tierNumber).toBe(1);
    expect(tiers[3].tierNumber).toBe(4);
    expect(tiers.every((t) => t.pockets.length === 6)).toBe(true);
  });

  it('encodes and decodes share hash while stripping photoDataUrl and preserving Unicode', () => {
    const tower = createTower({ name: 'Herb 🌿 Tower', model: 'original-5', colorId: 'evergreen' });
    tower.tiers[0].pockets[0] = {
      pocketIndex: 0,
      plantId: 'basil',
      notes: 'Sweet Genovese',
      photoDataUrl: 'data:image/jpeg;base64,ABC123',
    };

    const hash = encodePlanToHash([tower]);
    expect(hash.startsWith('#plan=')).toBe(true);

    const decoded = decodePlanFromHash(hash);
    expect(decoded).not.toBeNull();
    expect(decoded![0].name).toBe('Herb 🌿 Tower');
    expect(decoded![0].tiers[0].pockets[0].notes).toBe('Sweet Genovese');
    expect(decoded![0].tiers[0].pockets[0].photoDataUrl).toBeUndefined();
    expect(decodePlanFromHash('#invalid')).toBeNull();
  });

  it('returns false from saveTowers when localStorage throws QuotaExceededError', () => {
    vi.stubGlobal('localStorage', {
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    });
    const tower = createTower({ name: 'Full', model: 'original-5', colorId: 'evergreen' });
    expect(saveTowers([tower])).toBe(false);
  });
});
