import { Tower, TowerModel, TowerTier } from '../types';

const STORAGE_KEY = 'greenstalk-planner-v1';

export const TOWER_MODELS: Record<
  TowerModel,
  { label: string; defaultTiers: number; description: string }
> = {
  'original-5': {
    label: 'Original 5-Tier',
    defaultTiers: 5,
    description: '30 deep pockets — great for veggies, herbs & strawberries',
  },
  'leaf-7': {
    label: 'Leaf 7-Tier',
    defaultTiers: 7,
    description: '42 compact pockets — ideal for greens, herbs & flowers',
  },
  'original-4': {
    label: 'Original 4-Tier',
    defaultTiers: 4,
    description: '24 deep pockets — balcony-friendly height',
  },
  'leaf-5': {
    label: 'Leaf 5-Tier',
    defaultTiers: 5,
    description: '30 compact pockets — lightweight & versatile',
  },
  custom: {
    label: 'Custom Stack',
    defaultTiers: 5,
    description: 'Choose 2 to 7 tiers (6 pockets per tier)',
  },
};

export function createEmptyTiers(count: number): TowerTier[] {
  return Array.from({ length: count }, (_, idx) => ({
    tierNumber: idx + 1,
    pockets: Array.from({ length: 6 }, (_, pIdx) => ({
      pocketIndex: pIdx,
      plantId: null,
    })),
  }));
}

export function createTower(params: {
  name: string;
  model: TowerModel;
  colorId: string;
  customColor?: string;
  tierCount?: number;
}): Tower {
  const count = params.tierCount ?? TOWER_MODELS[params.model].defaultTiers;
  return {
    id: `tower-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: params.name.trim() || 'My GreenStalk',
    model: params.model,
    colorId: params.colorId,
    customColor: params.customColor,
    tiers: createEmptyTiers(count),
    createdAt: new Date().toISOString(),
  };
}

function createStarterTowers(): Tower[] {
  const patio = createTower({
    name: 'Patio Kitchen Tower',
    model: 'original-5',
    colorId: 'evergreen',
  });
  // Pre-seed a few pockets so the user immediately sees how it works
  patio.tiers[0].pockets[0].plantId = 'strawberry';
  patio.tiers[0].pockets[1].plantId = 'basil';
  patio.tiers[0].pockets[2].plantId = 'cherry-tomato';
  patio.tiers[1].pockets[0].plantId = 'thyme';
  patio.tiers[1].pockets[3].plantId = 'bush-beans';
  patio.tiers[2].pockets[1].plantId = 'romaine';
  patio.tiers[3].pockets[2].plantId = 'kale';
  patio.tiers[4].pockets[0].plantId = 'lettuce';
  patio.tiers[4].pockets[4].plantId = 'spinach';

  return [patio];
}

export function loadTowers(): Tower[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createStarterTowers();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fallback to starter data if storage is unavailable or corrupted
  }
  return createStarterTowers();
}

export function saveTowers(towers: Tower[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(towers));
  } catch {
    // Ignore quota errors gracefully
  }
}
