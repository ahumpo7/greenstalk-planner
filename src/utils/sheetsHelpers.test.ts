import { describe, expect, it } from 'vitest';
import { createTower } from './storage';
import {
  buildRows,
  parseCsvToTowers,
  parseRowsToTowers,
  towersToCsv,
  towersToStyledHtml,
} from './sheetsHelpers';

describe('sheetsHelpers', () => {
  it('exports Last Rotated and round-trips catalog plants and care dates via CSV', () => {
    const tower = createTower({
      name: 'Patio Tower',
      model: 'original-5',
      colorId: 'evergreen',
    });
    tower.lastWatered = '2026-12-20T10:00:00.000Z';
    tower.lastFertilized = '2026-12-18T10:00:00.000Z';
    tower.lastRotated = '2026-12-21T10:00:00.000Z';
    tower.tiers[0].colorId = 'terracotta';
    tower.tiers[0].label = 'Salad Bar';
    tower.tiers[1].colorId = 'custom';
    tower.tiers[1].customColor = '#123456';
    tower.tiers[0].pockets[0] = {
      pocketIndex: 0,
      plantId: 'lettuce',
      varietyId: 'buttercrunch',
      varietyName: 'Buttercrunch',
      plantedDate: '2026-11-01',
      notes: 'Front, sunny side',
    };
    tower.tiers[0].pockets[1] = {
      pocketIndex: 1,
      plantId: null,
      customName: 'Mystery Herb',
      customDays: '42d',
    };

    const rows = buildRows([tower]);
    expect(rows[0]).toContain('Last Rotated');
    expect(rows[0]).toContain('Tier Color');
    expect(rows[0]).toContain('Tier Label');
    expect(rows[1][11]).toBe('2026-12-20');
    expect(rows[1][12]).toBe('2026-12-18');
    expect(rows[1][13]).toBe('2026-12-21');
    expect(rows[1][14]).toBe('terracotta');
    expect(rows[1][15]).toBe('Salad Bar');

    const csv = towersToCsv([tower]);
    expect(csv).toContain('"Front, sunny side"');

    const restored = parseCsvToTowers(csv);
    expect(restored).toHaveLength(1);
    expect(restored[0].name).toBe('Patio Tower');
    expect(restored[0].tiers).toHaveLength(5);
    expect(restored[0].lastWatered).toBe('2026-12-20T12:00:00');
    expect(restored[0].lastFertilized).toBe('2026-12-18T12:00:00');
    expect(restored[0].lastRotated).toBe('2026-12-21T12:00:00');
    expect(restored[0].tiers[0].colorId).toBe('terracotta');
    expect(restored[0].tiers[0].label).toBe('Salad Bar');
    expect(restored[0].tiers[1].colorId).toBe('custom');
    expect(restored[0].tiers[1].customColor).toBe('#123456');
    expect(restored[0].tiers[2].colorId).toBeUndefined();

    const p0 = restored[0].tiers[0].pockets[0];
    expect(p0.plantId).toBe('lettuce');
    expect(p0.varietyId).toBe('buttercrunch');
    expect(p0.varietyName).toBe('Buttercrunch');
    expect(p0.notes).toBe('Front, sunny side');

    const p1 = restored[0].tiers[0].pockets[1];
    expect(p1.plantId).toBeNull();
    expect(p1.customName).toBe('Mystery Herb');
    expect(p1.customDays).toBe('42d');
  });

  it('throws when required Tower/Tier/Pocket columns are missing', () => {
    expect(() => parseRowsToTowers([['Name', 'Plant'], ['Deck', 'Basil']])).toThrow(
      /Tower, Tier, and Pocket/i
    );
  });

  it('handles older 13-column sheets without Last Rotated and preserves original-4 tier count', () => {
    const parsed = parseRowsToTowers([
      ['Tower', 'Model', 'Color', 'Tier', 'Pocket', 'Plant Type', 'Seed Variety'],
      ['Balcony', 'original-4', 'terracotta', '1', '2', 'Spinach', 'Space'],
    ]);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].tiers).toHaveLength(4);
    expect(parsed[0].tiers[0].pockets[1].plantId).toBe('spinach');
    expect(parsed[0].tiers[0].pockets[1].varietyId).toBe('space');
    expect(parsed[0].lastRotated).toBeUndefined();
  });

  it('escapes HTML characters in towersToStyledHtml', () => {
    const tower = createTower({ name: '<Garden & Co>', model: 'original-4', colorId: 'evergreen' });
    const html = towersToStyledHtml([tower]);
    expect(html).toContain('&lt;Garden &amp; Co&gt;');
    expect(html).not.toContain('<Garden & Co>');
  });
});
