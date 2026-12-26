import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  cloneTowersWithFreshIds,
  createEmptyTiers,
  createTower,
  decodePlanFromHash,
  decodePlanFromHashAsync,
  encodePlanToHash,
  encodePlanToShareHash,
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

  it('encodes URL-safe share hash, strips photoDataUrl & photoId, and preserves Unicode', () => {
    const tower = createTower({ name: 'Herb 🌿 Tower', model: 'original-5', colorId: 'evergreen' });
    tower.tiers[0].pockets[0] = {
      pocketIndex: 0,
      plantId: 'basil',
      notes: 'Sweet Genovese',
      photoDataUrl: 'data:image/jpeg;base64,ABC123',
      photoId: 'photo-local-123',
    };

    const hash = encodePlanToHash([tower]);
    expect(hash.startsWith('#plan=')).toBe(true);
    expect(hash.slice('#plan='.length)).not.toMatch(/[+/=]/);

    const decoded = decodePlanFromHash(hash);
    expect(decoded).not.toBeNull();
    expect(decoded![0].name).toBe('Herb 🌿 Tower');
    expect(decoded![0].tiers[0].pockets[0].notes).toBe('Sweet Genovese');
    expect(decoded![0].tiers[0].pockets[0].photoDataUrl).toBeUndefined();
    expect(decoded![0].tiers[0].pockets[0].photoId).toBeUndefined();
    expect(decodePlanFromHash('#invalid')).toBeNull();
  });

  it('remains backwards compatible with legacy standard base64 #plan= hashes', () => {
    const tower = createTower({ name: 'Legacy+Tower/One', model: 'original-5', colorId: 'evergreen' });
    const bytes = new TextEncoder().encode(JSON.stringify([tower]));
    let binary = '';
    for (const b of bytes) binary += String.fromCharCode(b);
    const legacyHash = `#plan=${btoa(binary)}`;

    const decoded = decodePlanFromHash(legacyHash);
    expect(decoded).not.toBeNull();
    expect(decoded![0].name).toBe('Legacy+Tower/One');
  });

  it('compresses larger plans with #planz= and round-trips cleanly', async () => {
    const t1 = createTower({ name: 'Kitchen Tower', model: 'leaf-7', colorId: 'sage' });
    const t2 = createTower({ name: 'Deck Tower', model: 'original-5', colorId: 'terracotta' });
    const plain = encodePlanToHash([t1, t2]);
    const compact = await encodePlanToShareHash([t1, t2]);

    expect(compact.startsWith('#planz=')).toBe(true);
    expect(compact.length).toBeLessThan(plain.length);
    expect(compact.slice('#planz='.length)).not.toMatch(/[+/=]/);

    const decoded = await decodePlanFromHashAsync(compact);
    expect(decoded).not.toBeNull();
    expect(decoded).toHaveLength(2);
    expect(decoded![0].name).toBe('Kitchen Tower');
    expect(decoded![1].name).toBe('Deck Tower');
    expect(await decodePlanFromHashAsync('#planz=not-valid')).toBeNull();
  });

  it('clones towers with fresh unique IDs while preserving contents', () => {
    const original = createTower({ name: 'Patio', model: 'original-4', colorId: 'evergreen' });
    original.tiers[0].pockets[0] = { pocketIndex: 0, plantId: 'strawberries', photoId: 'local-1' };

    const cloned = cloneTowersWithFreshIds([original]);
    expect(cloned[0].id).not.toBe(original.id);
    expect(cloned[0].name).toBe('Patio');
    expect(cloned[0].tiers[0].pockets[0].plantId).toBe('strawberries');
    expect(cloned[0].tiers[0].pockets[0].photoId).toBeUndefined();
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
