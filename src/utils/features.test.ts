import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getPlantById } from '../data/plants';
import { TOWER_TEMPLATES, buildTiersFromTemplate } from '../data/templates';
import {
  getCropRotationNotes,
  getFrostAdvice,
  getUpcomingHarvests,
  isCareOverdue,
} from './gardenHelpers';
import { buildGardenIcs } from './icsExport';
import { DEFAULT_GARDEN_SETTINGS, createTower, duplicateTower } from './storage';

describe('new garden features', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 3, 1, 12, 0, 0)); // Apr 1, 2026
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('validates every starter template uses real plant IDs from the catalog', () => {
    for (const tpl of TOWER_TEMPLATES) {
      const tiers = buildTiersFromTemplate(tpl, tpl.tierCount);
      expect(tiers).toHaveLength(tpl.tierCount);
      for (const tier of tiers) {
        for (const pocket of tier.pockets) {
          if (pocket.plantId) {
            expect(getPlantById(pocket.plantId), `Missing plantId "${pocket.plantId}" in ${tpl.id}`).toBeDefined();
          }
        }
      }
    }
  });

  it('detects overdue care tasks accurately', () => {
    expect(isCareOverdue(undefined, 2)).toBe(false);
    expect(isCareOverdue(new Date(2026, 2, 31, 9, 0, 0).toISOString(), 2)).toBe(false);
    expect(isCareOverdue(new Date(2026, 2, 30, 9, 0, 0).toISOString(), 2)).toBe(true);
  });

  it('computes frost advice for warm vs cool crops', () => {
    const settings = { ...DEFAULT_GARDEN_SETTINGS, lastSpringFrost: '2026-04-15' };
    expect(getFrostAdvice(getPlantById('cherry-tomato'), settings)).toMatch(/warm-season/i);
    expect(getFrostAdvice(getPlantById('lettuce'), settings)).toMatch(/cool-season/i);
  });

  it('flags crop rotation when the same plant was in the same tier last season', () => {
    const prev = createTower({ name: 'Deck', model: 'original-5', colorId: 'evergreen' });
    prev.tiers[0].pockets[0].plantId = 'cherry-tomato';
    const curr = createTower({ name: 'Deck', model: 'original-5', colorId: 'evergreen' });
    curr.tiers[0].pockets[2].plantId = 'cherry-tomato';

    const notes = getCropRotationNotes('Deck', curr.tiers[0], [
      { id: 's1', name: 'Spring 2025', savedAt: '2025-05-01T00:00:00Z', towers: [prev] },
    ]);
    expect(notes[0]).toMatch(/Rotation tip:.*Tomato/i);
  });

  it('sorts upcoming harvests and exports valid .ics events', () => {
    const tower = createTower({ name: 'Patio', model: 'original-5', colorId: 'evergreen' });
    tower.tiers[0].pockets[0] = {
      pocketIndex: 0,
      plantId: 'radish',
      customDays: '20d',
      plantedDate: '2026-03-20',
    };
    tower.tiers[0].pockets[1] = {
      pocketIndex: 1,
      plantId: 'lettuce',
      customDays: '50d',
      plantedDate: '2026-03-20',
    };
    tower.lastWatered = '2026-03-29T10:00:00.000Z';

    const upcoming = getUpcomingHarvests([tower]);
    expect(upcoming).toHaveLength(2);
    expect(upcoming[0].plantName).toMatch(/Radish/i);

    const ics = buildGardenIcs([tower], DEFAULT_GARDEN_SETTINGS);
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('BEGIN:VEVENT');
    expect(ics).toContain('Harvest');
    expect(ics).toContain('Water Patio');
    expect(ics).toContain('END:VCALENDAR');
  });

  it('duplicates a tower with a new id and copied tiers', () => {
    const original = createTower({ name: 'Deck', model: 'original-4', colorId: 'coral' });
    original.tiers[0].label = 'Berry Crown';
    const copy = duplicateTower(original);
    expect(copy.id).not.toBe(original.id);
    expect(copy.name).toBe('Deck Copy');
    expect(copy.tiers[0].label).toBe('Berry Crown');
  });
});
