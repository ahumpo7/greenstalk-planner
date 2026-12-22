import { Tower } from '../types';
import { PLANTS, getPlantById, getPocketDisplayName, getVarietyById } from '../data/plants';
import { createEmptyTiers } from './storage';
import { getHarvestStatus } from './gardenHelpers';

const HEADERS = [
  'Tower',
  'Model',
  'Color',
  'Tier',
  'Pocket',
  'Plant Type',
  'Seed Variety',
  'Days to Harvest',
  'Planted Date',
  'Harvest Status',
  'Notes',
  'Last Watered',
  'Last Fertilized',
  'Last Rotated',
  'Tier Color',
  'Tier Label',
];

function escapeCsvCell(val: string): string {
  if (val.includes(',') || val.includes('"') || val.includes('\n')) {
    return `"${val.replace(/"/g, '""')}"`;
  }
  return val;
}

export function buildRows(towers: Tower[]): string[][] {
  const rows: string[][] = [HEADERS];
  for (const tower of towers) {
    for (const tier of tower.tiers) {
      const tierColorValue =
        tier.colorId === 'custom' && tier.customColor ? tier.customColor : tier.colorId || '';
      const tierLabelValue = tier.label || '';
      for (const pocket of tier.pockets) {
        const plant = getPlantById(pocket.plantId);
        const variety = getVarietyById(pocket.plantId, pocket.varietyId);
        const displayName = getPocketDisplayName(pocket) || '';
        const plantType = pocket.customName ? 'Custom' : plant?.name || '';
        const days = pocket.customDays || variety?.daysToHarvest || plant?.daysToHarvest || '';
        const harvest = getHarvestStatus(pocket);

        rows.push([
          tower.name,
          tower.model,
          tower.colorId,
          String(tier.tierNumber),
          String(pocket.pocketIndex + 1),
          plantType,
          displayName,
          days,
          pocket.plantedDate || '',
          harvest?.label || '',
          pocket.notes || '',
          tower.lastWatered ? tower.lastWatered.slice(0, 10) : '',
          tower.lastFertilized ? tower.lastFertilized.slice(0, 10) : '',
          tower.lastRotated ? tower.lastRotated.slice(0, 10) : '',
          tierColorValue,
          tierLabelValue,
        ]);
      }
    }
  }
  return rows;
}

export function towersToCsv(towers: Tower[]): string {
  return buildRows(towers)
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\r\n');
}

export function towersToTsv(towers: Tower[]): string {
  return buildRows(towers)
    .map((row) => row.map((c) => c.replace(/\t|\r|\n/g, ' ')).join('\t'))
    .join('\n');
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function towersToStyledHtml(towers: Tower[]): string {
  const rows = buildRows(towers);
  const [header, ...body] = rows;

  const ths = header
    .map(
      (h) =>
        `<th style="background-color:#2D5A3C;color:#FFFFFF;font-weight:bold;padding:8px 10px;border:1px solid #1F402A;text-align:left;">${escapeHtml(h)}</th>`
    )
    .join('');

  const trs = body
    .map((row, idx) => {
      const bg = idx % 2 === 0 ? '#FFFFFF' : '#F5F4EE';
      const tds = row
        .map((cell, cIdx) => {
          const isReady = cIdx === 9 && cell === 'Ready!';
          const style = isReady
            ? `background-color:#E7EFE9;color:#1F402A;font-weight:bold;padding:6px 10px;border:1px solid #DCD8CA;`
            : `background-color:${bg};color:#1E2920;padding:6px 10px;border:1px solid #DCD8CA;`;
          return `<td style="${style}">${escapeHtml(cell)}</td>`;
        })
        .join('');
      return `<tr>${tds}</tr>`;
    })
    .join('');

  return `<table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

function normalizeCareDate(raw?: string): string | undefined {
  const val = raw?.trim();
  if (!val) return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(val)) {
    return `${val}T12:00:00`;
  }
  return Number.isNaN(new Date(val).getTime()) ? undefined : val;
}

function defaultTierCountForModel(model: Tower['model'], maxTier: number): number {
  if (model === 'leaf-7') return Math.max(maxTier, 7);
  if (model === 'original-4') return Math.max(maxTier, 4);
  if (model === 'custom') return Math.max(2, maxTier);
  return Math.max(maxTier, 5);
}

function matchCatalogPlant(plantType: string, varietyOrName: string, days: string) {
  const normType = plantType.trim().toLowerCase();
  const normVar = varietyOrName.trim().toLowerCase();

  if (normType === 'custom') {
    return {
      plantId: null,
      customName: varietyOrName || 'Custom Plant',
      customEmoji: '🌱',
      customDays: days || undefined,
    };
  }

  let matchedPlant = normType
    ? PLANTS.find((p) => p.name.toLowerCase() === normType || p.id.toLowerCase() === normType)
    : undefined;

  if (!matchedPlant && normVar) {
    matchedPlant = PLANTS.find(
      (p) =>
        p.name.toLowerCase() === normVar ||
        p.id.toLowerCase() === normVar ||
        p.varieties.some((v) => v.name.toLowerCase() === normVar || v.id.toLowerCase() === normVar)
    );
  }

  if (!matchedPlant) {
    return {
      plantId: null,
      customName: varietyOrName || plantType,
      customEmoji: '🌱',
      customDays: days || undefined,
    };
  }

  const matchedVariety = normVar
    ? matchedPlant.varieties.find(
        (v) => v.name.toLowerCase() === normVar || v.id.toLowerCase() === normVar
      )
    : undefined;

  if (matchedVariety) {
    return {
      plantId: matchedPlant.id,
      varietyId: matchedVariety.id,
      varietyName: matchedVariety.name,
      customDays: days && days !== matchedVariety.daysToHarvest ? days : undefined,
    };
  }

  const hasCustomVariety = Boolean(normVar) && normVar !== matchedPlant.name.toLowerCase();
  return {
    plantId: matchedPlant.id,
    varietyName: hasCustomVariety ? varietyOrName : undefined,
    customDays: days && days !== matchedPlant.daysToHarvest ? days : undefined,
  };
}

export function parseRowsToTowers(rows: string[][]): Tower[] {
  if (rows.length < 2) return [];

  const header = rows[0].map((h) => h.trim().toLowerCase());
  const idxOf = (name: string) => header.findIndex((h) => h.includes(name));

  const iTower = idxOf('tower');
  const iModel = idxOf('model');
  const iColor = idxOf('color');
  const iTier = idxOf('tier');
  const iPocket = idxOf('pocket');
  const iType = idxOf('plant type');
  const iVariety = idxOf('variety');
  const iDays = idxOf('days');
  const iDate = idxOf('planted date');
  const iNotes = idxOf('notes');
  const iWatered = idxOf('last watered');
  const iFertilized = idxOf('last fertilized');
  const iRotated = idxOf('last rotated');
  const iTierColor = idxOf('tier color');
  const iTierLabel = idxOf('tier label');

  if (iTower === -1 || iTier === -1 || iPocket === -1) {
    throw new Error('Sheet must include Tower, Tier, and Pocket columns.');
  }

  const towerMap = new Map<
    string,
    {
      name: string;
      model: Tower['model'];
      colorId: string;
      maxTier: number;
      lastWatered?: string;
      lastFertilized?: string;
      lastRotated?: string;
      tierColors: Map<number, string>;
      tierLabels: Map<number, string>;
      slots: {
        tierNum: number;
        pocketNum: number;
        plantType: string;
        variety: string;
        days: string;
        date: string;
        notes: string;
      }[];
    }
  >();

  for (let r = 1; r < rows.length; r++) {
    const cols = rows[r];
    if (!cols || cols.every((c) => !c?.trim())) continue;

    const tName = (cols[iTower] || 'My GreenStalk').trim();
    const tierNum = Math.max(1, Math.min(7, parseInt(cols[iTier] || '1', 10) || 1));
    const pocketNum = Math.max(1, Math.min(6, parseInt(cols[iPocket] || '1', 10) || 1));

    let entry = towerMap.get(tName);
    if (!entry) {
      const rawModel = (iModel >= 0 ? cols[iModel]?.trim() : '') as Tower['model'];
      const validModel: Tower['model'] = ['original-5', 'leaf-7', 'original-4', 'leaf-5', 'custom'].includes(rawModel)
        ? rawModel
        : 'original-5';
      entry = {
        name: tName,
        model: validModel,
        colorId: (iColor >= 0 && cols[iColor]?.trim()) || 'evergreen',
        maxTier: tierNum,
        tierColors: new Map(),
        tierLabels: new Map(),
        slots: [],
      };
      towerMap.set(tName, entry);
    }

    if (!entry.lastWatered && iWatered >= 0) {
      entry.lastWatered = normalizeCareDate(cols[iWatered]);
    }
    if (!entry.lastFertilized && iFertilized >= 0) {
      entry.lastFertilized = normalizeCareDate(cols[iFertilized]);
    }
    if (!entry.lastRotated && iRotated >= 0) {
      entry.lastRotated = normalizeCareDate(cols[iRotated]);
    }
    if (!entry.tierColors.has(tierNum) && iTierColor >= 0) {
      const rawTierColor = (cols[iTierColor] || '').trim();
      if (rawTierColor) entry.tierColors.set(tierNum, rawTierColor);
    }
    if (!entry.tierLabels.has(tierNum) && iTierLabel >= 0) {
      const rawTierLabel = (cols[iTierLabel] || '').trim();
      if (rawTierLabel) entry.tierLabels.set(tierNum, rawTierLabel);
    }

    entry.maxTier = Math.max(entry.maxTier, tierNum);
    entry.slots.push({
      tierNum,
      pocketNum,
      plantType: iType >= 0 ? (cols[iType] || '').trim() : '',
      variety: iVariety >= 0 ? (cols[iVariety] || '').trim() : '',
      days: iDays >= 0 ? (cols[iDays] || '').trim() : '',
      date: iDate >= 0 ? (cols[iDate] || '').trim() : '',
      notes: iNotes >= 0 ? (cols[iNotes] || '').trim() : '',
    });
  }

  const towers: Tower[] = [];
  for (const entry of towerMap.values()) {
    const tierCount = defaultTierCountForModel(entry.model, entry.maxTier);
    const tiers = createEmptyTiers(tierCount);

    for (const [tierNum, rawColor] of entry.tierColors.entries()) {
      const tier = tiers[tierNum - 1];
      if (!tier) continue;
      if (/^#[0-9a-f]{6}$/i.test(rawColor)) {
        tier.colorId = 'custom';
        tier.customColor = rawColor;
      } else {
        tier.colorId = rawColor;
      }
    }

    for (const [tierNum, rawLabel] of entry.tierLabels.entries()) {
      const tier = tiers[tierNum - 1];
      if (tier) tier.label = rawLabel;
    }

    for (const s of entry.slots) {
      const tier = tiers[s.tierNum - 1];
      const pocket = tier?.pockets[s.pocketNum - 1];
      if (!pocket) continue;

      if (s.variety || s.plantType) {
        Object.assign(pocket, matchCatalogPlant(s.plantType, s.variety, s.days));
      }
      pocket.plantedDate = s.date || undefined;
      pocket.notes = s.notes || undefined;
    }

    towers.push({
      id: `tower-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: entry.name,
      model: entry.model,
      colorId: entry.colorId,
      tiers,
      createdAt: new Date().toISOString(),
      lastWatered: entry.lastWatered,
      lastFertilized: entry.lastFertilized,
      lastRotated: entry.lastRotated,
    });
  }

  return towers;
}

export function parseCsvToTowers(csvText: string): Tower[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];
  return parseRowsToTowers(lines.map(parseCsvLine));
}
