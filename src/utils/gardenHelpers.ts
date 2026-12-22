import { GardenSettings, PlantDefinition, PocketSlot, SeasonArchive, Tower, TowerTier } from '../types';
import { getPlantById, getPocketDisplayName, getVarietyById } from '../data/plants';

export interface HarvestStatus {
  targetDays: number;
  elapsedDays: number;
  remainingDays: number;
  progressPct: number;
  label: string;
  isReady: boolean;
}

export function parseDaysToHarvest(raw?: string): number | null {
  if (!raw) return null;
  const nums = raw.match(/\d+/g)?.map(Number).filter((n) => !Number.isNaN(n));
  if (!nums || nums.length === 0) return null;
  if (nums.length === 1) return nums[0];
  return Math.round((nums[0] + nums[1]) / 2);
}

export function getHarvestStatus(pocket: PocketSlot): HarvestStatus | null {
  if (!pocket.plantedDate) return null;
  const plant = getPlantById(pocket.plantId);
  const variety = getVarietyById(pocket.plantId, pocket.varietyId);
  const daysStr = pocket.customDays || variety?.daysToHarvest || plant?.daysToHarvest;
  const targetDays = parseDaysToHarvest(daysStr);
  if (!targetDays) return null;

  const planted = new Date(`${pocket.plantedDate}T00:00:00`);
  if (Number.isNaN(planted.getTime())) return null;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const elapsedDays = Math.max(0, Math.floor((today.getTime() - planted.getTime()) / 86400000));
  const remainingDays = Math.max(0, targetDays - elapsedDays);
  const progressPct = Math.min(100, Math.round((elapsedDays / targetDays) * 100));
  const isReady = remainingDays === 0;

  return {
    targetDays,
    elapsedDays,
    remainingDays,
    progressPct,
    label: isReady ? 'Ready!' : `${remainingDays}d left`,
    isReady,
  };
}

export function isTodayIso(iso?: string): boolean {
  if (!iso) return false;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return false;
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

export function formatRelativeDay(iso?: string): string {
  if (!iso) return 'Tap to log';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Tap to log';
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diff = Math.floor((today.getTime() - target.getTime()) / 86400000);
  if (diff <= 0) {
    const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    return `Today · ${time}`;
  }
  if (diff === 1) return 'Yesterday';
  return `${diff}d ago`;
}

export function getPlacementWarning(
  plant: PlantDefinition | undefined,
  tierIndex: number,
  totalTiers: number
): string | null {
  if (!plant) return null;
  if (tierIndex === totalTiers - 1 && plant.sun === 'full' && plant.recommendedTiers === 'top') {
    return `${plant.name} loves full sun — consider moving it to an upper tier if your bottom tier is shaded.`;
  }
  if (tierIndex === 0 && plant.recommendedTiers === 'bottom') {
    return `${plant.name} prefers cooler, moister lower tiers and may bolt faster on the top tier.`;
  }
  return null;
}

const COMPANION_PAIRS: Record<string, { good: string[]; caution?: string }> = {
  'cherry-tomato': {
    good: ['basil', 'marigold', 'parsley', 'chives', 'nasturtium'],
    caution: 'Keep away from dill or fennel; bush tomatoes need deep Original pockets.',
  },
  strawberry: {
    good: ['thyme', 'chives', 'marigold', 'bush-beans', 'spinach'],
  },
  'bell-pepper': {
    good: ['basil', 'marigold', 'oregano', 'chives'],
  },
  jalapeno: {
    good: ['basil', 'marigold', 'oregano', 'cilantro'],
  },
  lettuce: {
    good: ['radish', 'chives', 'strawberry', 'marigold'],
  },
  mint: {
    good: [],
    caution: 'Mint is vigorous — keep it in its own pocket and trim runners regularly.',
  },
};

export function getTierCompanionNotes(tier: TowerTier): string[] {
  const plantIds = new Set(tier.pockets.map((p) => p.plantId).filter(Boolean) as string[]);
  const notes: string[] = [];

  for (const id of plantIds) {
    const rule = COMPANION_PAIRS[id];
    if (!rule) continue;
    const plant = getPlantById(id);
    if (rule.caution) notes.push(rule.caution);
    const matchedGood = rule.good.filter((g) => plantIds.has(g));
    if (matchedGood.length > 0 && plant) {
      const names = matchedGood.map((g) => getPlantById(g)?.name).filter(Boolean).join(', ');
      notes.push(`Great pairing: ${plant.name} + ${names} on this tier!`);
    }
  }
  return notes;
}

export interface SeedListItem {
  key: string;
  name: string;
  plantType: string;
  emoji: string;
  count: number;
}

export function buildSeedShoppingList(towers: Tower[]): SeedListItem[] {
  const map = new Map<string, SeedListItem>();
  for (const tower of towers) {
    for (const tier of tower.tiers) {
      for (const pocket of tier.pockets) {
        const name = getPocketDisplayName(pocket);
        if (!name) continue;
        const plant = getPlantById(pocket.plantId);
        const emoji = pocket.customEmoji || plant?.emoji || '🌱';
        const plantType = pocket.customName ? 'Custom' : plant?.name || 'Plant';
        const key = `${name}|${plantType}`;
        const existing = map.get(key);
        if (existing) {
          existing.count += 1;
        } else {
          map.set(key, { key, name, plantType, emoji, count: 1 });
        }
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export async function compressImageFile(file: File, maxDim = 480): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function isCareOverdue(iso: string | undefined, intervalDays: number): boolean {
  if (intervalDays <= 0) return false;
  if (!iso) return false; // Never logged yet — keep button neutral until first log
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return false;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diffDays = Math.floor((today.getTime() - target.getTime()) / 86400000);
  return diffDays >= intervalDays;
}

export interface UpcomingHarvestItem {
  towerId: string;
  towerName: string;
  tierNumber: number;
  pocketNumber: number;
  plantName: string;
  emoji: string;
  expectedDate: Date;
  status: HarvestStatus;
}

export function getUpcomingHarvests(towers: Tower[]): UpcomingHarvestItem[] {
  const items: UpcomingHarvestItem[] = [];
  for (const tower of towers) {
    for (const tier of tower.tiers) {
      for (const pocket of tier.pockets) {
        const plantName = getPocketDisplayName(pocket);
        if (!plantName || !pocket.plantedDate) continue;
        const status = getHarvestStatus(pocket);
        if (!status) continue;
        const planted = new Date(`${pocket.plantedDate}T00:00:00`);
        const expectedDate = new Date(
          planted.getFullYear(),
          planted.getMonth(),
          planted.getDate() + status.targetDays
        );
        const plant = getPlantById(pocket.plantId);
        items.push({
          towerId: tower.id,
          towerName: tower.name,
          tierNumber: tier.tierNumber,
          pocketNumber: pocket.pocketIndex + 1,
          plantName,
          emoji: pocket.customEmoji || plant?.emoji || '🌱',
          expectedDate,
          status,
        });
      }
    }
  }
  return items.sort((a, b) => a.status.remainingDays - b.status.remainingDays || a.plantName.localeCompare(b.plantName));
}

const COOL_SEASON_IDS = new Set([
  'lettuce',
  'romaine',
  'spinach',
  'kale',
  'arugula',
  'chard',
  'bok-choy',
  'radish',
  'green-onion',
  'carrot',
  'beet',
  'sugar-peas',
  'cilantro',
  'parsley',
  'viola',
]);

const WARM_SEASON_IDS = new Set([
  'cherry-tomato',
  'jalapeno',
  'bell-pepper',
  'cucumber',
  'basil',
  'bush-beans',
  'marigold',
  'nasturtium',
  'petunia',
]);

export function getFrostAdvice(
  plant: PlantDefinition | undefined,
  settings: GardenSettings,
  referenceDate: Date = new Date()
): string | null {
  if (!plant) return null;
  const lastSpring = settings.lastSpringFrost ? new Date(`${settings.lastSpringFrost}T00:00:00`) : null;
  const firstFall = settings.firstFallFrost ? new Date(`${settings.firstFallFrost}T00:00:00`) : null;
  if ((!lastSpring || Number.isNaN(lastSpring.getTime())) && (!firstFall || Number.isNaN(firstFall.getTime()))) {
    return null;
  }

  const today = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
  const formatShort = (d: Date) => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

  if (WARM_SEASON_IDS.has(plant.id)) {
    if (lastSpring && !Number.isNaN(lastSpring.getTime())) {
      const daysUntilSpring = Math.ceil((lastSpring.getTime() - today.getTime()) / 86400000);
      if (daysUntilSpring > 0) {
        return `Warm-season crop — wait until after last frost (${formatShort(lastSpring)}, ${daysUntilSpring}d) or start indoors now.`;
      }
    }
    if (firstFall && !Number.isNaN(firstFall.getTime())) {
      const daysUntilFall = Math.ceil((firstFall.getTime() - today.getTime()) / 86400000);
      if (daysUntilFall > 0 && daysUntilFall <= 45) {
        return `First fall frost (${formatShort(firstFall)}) is ${daysUntilFall}d away — harvest warm crops before freezing temps.`;
      }
    }
  } else if (COOL_SEASON_IDS.has(plant.id)) {
    if (lastSpring && !Number.isNaN(lastSpring.getTime())) {
      const earliestOutdoor = new Date(lastSpring.getFullYear(), lastSpring.getMonth(), lastSpring.getDate() - 28);
      if (today >= earliestOutdoor && today <= lastSpring) {
        return `Cool-season crop — great time to plant outside ahead of last frost (${formatShort(lastSpring)})!`;
      }
    }
    if (firstFall && !Number.isNaN(firstFall.getTime())) {
      const daysUntilFall = Math.ceil((firstFall.getTime() - today.getTime()) / 86400000);
      if (daysUntilFall > 30 && daysUntilFall <= 90) {
        return `Great window for fall succession planting before frost (${formatShort(firstFall)}).`;
      }
    }
  }
  return null;
}

export function getCropRotationNotes(
  towerName: string,
  tier: TowerTier,
  seasons: SeasonArchive[]
): string[] {
  if (seasons.length === 0) return [];
  const latestSeason = seasons[0];
  const prevTower =
    latestSeason.towers.find((t) => t.name.toLowerCase() === towerName.toLowerCase()) ??
    latestSeason.towers[0];
  const prevTier = prevTower?.tiers.find((t) => t.tierNumber === tier.tierNumber);
  if (!prevTier) return [];

  const prevPlantIds = new Set(prevTier.pockets.map((p) => p.plantId).filter(Boolean) as string[]);
  const currentPlantIds = new Set(tier.pockets.map((p) => p.plantId).filter(Boolean) as string[]);
  const repeated = Array.from(currentPlantIds)
    .filter((id) => prevPlantIds.has(id))
    .map((id) => getPlantById(id)?.name)
    .filter(Boolean) as string[];

  if (repeated.length === 0) return [];
  return [
    `Rotation tip: ${repeated.join(', ')} grew in Tier ${tier.tierNumber} during "${latestSeason.name}" — consider rotating tiers.`,
  ];
}
