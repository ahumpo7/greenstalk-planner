import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getPlantById } from '../data/plants';
import {
  buildSeedShoppingList,
  formatRelativeDay,
  getHarvestStatus,
  getPlacementWarning,
  getTierCompanionNotes,
  isTodayIso,
  parseDaysToHarvest,
} from './gardenHelpers';
import { createTower } from './storage';

describe('gardenHelpers', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 22, 12, 0, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('parses single and range days-to-harvest strings', () => {
    expect(parseDaysToHarvest('45d')).toBe(45);
    expect(parseDaysToHarvest('40–50d')).toBe(45);
    expect(parseDaysToHarvest(undefined)).toBeNull();
    expect(parseDaysToHarvest('unknown')).toBeNull();
  });

  it('computes harvest countdown and Ready state', () => {
    const pending = getHarvestStatus({
      pocketIndex: 0,
      plantId: 'lettuce',
      customDays: '30d',
      plantedDate: '2026-12-12',
    });
    expect(pending?.elapsedDays).toBe(10);
    expect(pending?.remainingDays).toBe(20);
    expect(pending?.isReady).toBe(false);
    expect(pending?.label).toBe('20d left');

    const ready = getHarvestStatus({
      pocketIndex: 0,
      plantId: 'lettuce',
      customDays: '10d',
      plantedDate: '2026-12-10',
    });
    expect(ready?.isReady).toBe(true);
    expect(ready?.label).toBe('Ready!');
    expect(ready?.progressPct).toBe(100);
  });

  it('detects today and formats relative days', () => {
    const nowIso = new Date(2026, 11, 22, 9, 30, 0).toISOString();
    const yesterdayIso = new Date(2026, 11, 21, 9, 30, 0).toISOString();
    const earlierIso = new Date(2026, 11, 18, 9, 30, 0).toISOString();

    expect(isTodayIso(nowIso)).toBe(true);
    expect(isTodayIso(yesterdayIso)).toBe(false);
    expect(formatRelativeDay(undefined)).toBe('Tap to log');
    expect(formatRelativeDay(nowIso)).toMatch(/^Today/);
    expect(formatRelativeDay(yesterdayIso)).toBe('Yesterday');
    expect(formatRelativeDay(earlierIso)).toBe('4d ago');
  });

  it('warns on suboptimal tier placement', () => {
    const lettuce = getPlantById('lettuce');
    expect(getPlacementWarning(lettuce, 0, 5)).toMatch(/lower tiers/i);
    expect(getPlacementWarning(lettuce, 4, 5)).toBeNull();
  });

  it('generates companion notes and aggregates seed shopping list', () => {
    const tower = createTower({ name: 'Deck', model: 'original-5', colorId: 'evergreen' });
    tower.tiers[0].pockets[0].plantId = 'cherry-tomato';
    tower.tiers[0].pockets[1].plantId = 'basil';
    tower.tiers[0].pockets[2].plantId = 'basil';

    const notes = getTierCompanionNotes(tower.tiers[0]);
    expect(notes.some((n) => n.includes('Great pairing'))).toBe(true);

    const list = buildSeedShoppingList([tower]);
    expect(list[0].count).toBe(2);
    expect(list[0].plantType).toMatch(/Basil/i);
    expect(list[1].count).toBe(1);
  });
});
