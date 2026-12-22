import { Tower } from '../types';
import { getPlantById, getPocketDisplayName, getVarietyById } from '../data/plants';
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

export const GOOGLE_APPS_SCRIPT_TEMPLATE = `function doGet() {
  return ContentService.createTextOutput('GreenStalk Sync Web App is active!')
    .setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  if (!e || !e.postData || !e.postData.contents) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: 'Deploy as Web App and sync from GreenStalk Planner (do not Run doPost directly).' })
    ).setMimeType(ContentService.MimeType.JSON);
  }

  var data = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('GreenStalk Plan') || ss.insertSheet('GreenStalk Plan');
  sheet.clear();

  var rows = data.rows || [];
  if (rows.length > 0) {
    sheet.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
    sheet.setFrozenRows(1);

    var header = sheet.getRange(1, 1, 1, rows[0].length);
    header.setBackground('#2D5A3C').setFontColor('#FFFFFF').setFontWeight('bold');

    if (rows.length > 1) {
      var body = sheet.getRange(2, 1, rows.length - 1, rows[0].length);
      body.applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREEN, false, false);
    }
    sheet.autoResizeColumns(1, rows[0].length);
  }

  return ContentService.createTextOutput(JSON.stringify({ ok: true, count: rows.length }))
    .setMimeType(ContentService.MimeType.JSON);
}`;

export async function pushTowersToAppsScript(webhookUrl: string, towers: Tower[]): Promise<void> {
  const rows = buildRows(towers);
  await fetch(webhookUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ rows }),
  });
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

export function parseCsvToTowers(csvText: string): Tower[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const header = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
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

  if (iTower === -1 || iTier === -1 || iPocket === -1) {
    throw new Error('CSV must include Tower, Tier, and Pocket columns.');
  }

  const towerMap = new Map<
    string,
    {
      name: string;
      model: Tower['model'];
      colorId: string;
      maxTier: number;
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

  for (let r = 1; r < lines.length; r++) {
    const cols = parseCsvLine(lines[r]);
    const tName = cols[iTower] || 'My GreenStalk';
    const tierNum = Math.max(1, Math.min(7, parseInt(cols[iTier] || '1', 10) || 1));
    const pocketNum = Math.max(1, Math.min(6, parseInt(cols[iPocket] || '1', 10) || 1));

    let entry = towerMap.get(tName);
    if (!entry) {
      const rawModel = (iModel >= 0 ? cols[iModel] : '') as Tower['model'];
      const validModel: Tower['model'] = ['original-5', 'leaf-7', 'original-4', 'leaf-5', 'custom'].includes(rawModel)
        ? rawModel
        : 'original-5';
      entry = {
        name: tName,
        model: validModel,
        colorId: (iColor >= 0 && cols[iColor]) || 'evergreen',
        maxTier: tierNum,
        slots: [],
      };
      towerMap.set(tName, entry);
    }
    entry.maxTier = Math.max(entry.maxTier, tierNum);
    entry.slots.push({
      tierNum,
      pocketNum,
      plantType: iType >= 0 ? cols[iType] || '' : '',
      variety: iVariety >= 0 ? cols[iVariety] || '' : '',
      days: iDays >= 0 ? cols[iDays] || '' : '',
      date: iDate >= 0 ? cols[iDate] || '' : '',
      notes: iNotes >= 0 ? cols[iNotes] || '' : '',
    });
  }

  const towers: Tower[] = [];
  for (const entry of towerMap.values()) {
    const tierCount = Math.max(entry.maxTier, entry.model === 'leaf-7' ? 7 : 5);
    const tiers = createEmptyTiers(tierCount);

    for (const s of entry.slots) {
      const tier = tiers[s.tierNum - 1];
      const pocket = tier?.pockets[s.pocketNum - 1];
      if (!pocket) continue;

      if (s.variety || s.plantType) {
        pocket.plantId = null;
        pocket.customName = s.variety || s.plantType;
        pocket.customEmoji = '🌱';
        pocket.customDays = s.days || undefined;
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
    });
  }

  return towers;
}
