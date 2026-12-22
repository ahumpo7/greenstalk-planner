import { PlantDefinition, PocketSlot, Tower, TowerTier } from '../types';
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
