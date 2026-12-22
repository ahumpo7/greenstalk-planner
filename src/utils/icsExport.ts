import { GardenSettings, Tower } from '../types';
import { getUpcomingHarvests } from './gardenHelpers';

function formatIcsDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

function addDays(date: Date, days: number): Date {
  const out = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  out.setDate(out.getDate() + days);
  return out;
}

function escapeIcsText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

export function buildGardenIcs(towers: Tower[], settings: GardenSettings): string {
  const now = new Date();
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//GreenStalk Tower Planner//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:GreenStalk Garden Schedule',
  ];

  // Upcoming harvest events
  const harvests = getUpcomingHarvests(towers);
  for (const h of harvests) {
    const start = formatIcsDate(h.expectedDate);
    const end = formatIcsDate(addDays(h.expectedDate, 1));
    const uid = `harvest-${h.towerId}-t${h.tierNumber}-p${h.pocketNumber}-${start}@greenstalk-planner`;
    lines.push(
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${escapeIcsText(`Harvest ${h.plantName} (${h.towerName})`)}`,
      `DESCRIPTION:${escapeIcsText(`Tier ${h.tierNumber}, Pocket #${h.pocketNumber} · ${h.status.label}`)}`,
      'END:VEVENT'
    );
  }

  // Next care reminder events per tower
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (const tower of towers) {
    const tasks: { key: string; label: string; iso?: string; everyDays: number }[] = [
      { key: 'water', label: 'Water', iso: tower.lastWatered, everyDays: settings.careIntervals.waterDays },
      { key: 'feed', label: 'Fertilize', iso: tower.lastFertilized, everyDays: settings.careIntervals.fertilizeDays },
      { key: 'rotate', label: 'Rotate 90°', iso: tower.lastRotated, everyDays: settings.careIntervals.rotateDays },
    ];
    for (const task of tasks) {
      if (task.everyDays <= 0) continue;
      let dueDate = today;
      if (task.iso) {
        const parsed = new Date(task.iso);
        if (!Number.isNaN(parsed.getTime())) {
          const next = addDays(parsed, task.everyDays);
          dueDate = next < today ? today : next;
        }
      }
      const start = formatIcsDate(dueDate);
      const end = formatIcsDate(addDays(dueDate, 1));
      lines.push(
        'BEGIN:VEVENT',
        `UID:care-${task.key}-${tower.id}-${start}@greenstalk-planner`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${start}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${escapeIcsText(`${task.label} ${tower.name}`)}`,
        `DESCRIPTION:${escapeIcsText(`GreenStalk care reminder (every ${task.everyDays}d)`)}`,
        'END:VEVENT'
      );
    }
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}
