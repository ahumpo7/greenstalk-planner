import { GardenSettings, SeasonArchive, ThemePreference, Tower, TowerModel, TowerTier } from '../types';

const STORAGE_KEY = 'greenstalk-planner-v1';
const SEASONS_KEY = 'greenstalk-seasons-v1';
const CHECKLIST_KEY = 'greenstalk-seed-checks-v1';
const SETTINGS_KEY = 'greenstalk-settings-v1';
const THEME_KEY = 'greenstalk-theme-v1';

export const DEFAULT_GARDEN_SETTINGS: GardenSettings = {
  careIntervals: {
    waterDays: 2,
    fertilizeDays: 14,
    rotateDays: 7,
  },
};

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

export function saveTowers(towers: Tower[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(towers));
    return true;
  } catch {
    return false;
  }
}

export function loadSeasons(): SeasonArchive[] {
  try {
    const raw = localStorage.getItem(SEASONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSeasons(seasons: SeasonArchive[]): boolean {
  try {
    localStorage.setItem(SEASONS_KEY, JSON.stringify(seasons));
    return true;
  } catch {
    return false;
  }
}

export function loadSeedChecklist(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(CHECKLIST_KEY);
    if (!raw) return {};
    return JSON.parse(raw) ?? {};
  } catch {
    return {};
  }
}

export function saveSeedChecklist(checks: Record<string, boolean>): boolean {
  try {
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checks));
    return true;
  } catch {
    return false;
  }
}

export function encodePlanToHash(towers: Tower[]): string {
  // Strip large photoDataUrls so the shareable URL stays compact
  const compact = towers.map((t) => ({
    ...t,
    tiers: t.tiers.map((tier) => ({
      ...tier,
      pockets: tier.pockets.map(({ photoDataUrl: _omit, ...rest }) => rest),
    })),
  }));
  const json = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return `#plan=${btoa(binary)}`;
}

export function decodePlanFromHash(hash: string): Tower[] | null {
  try {
    if (!hash.startsWith('#plan=')) return null;
    const b64 = hash.slice('#plan='.length);
    const binary = atob(b64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

export function loadGardenSettings(): GardenSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_GARDEN_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<GardenSettings>;
    return {
      zone: parsed.zone || undefined,
      lastSpringFrost: parsed.lastSpringFrost || undefined,
      firstFallFrost: parsed.firstFallFrost || undefined,
      careIntervals: {
        waterDays: Math.max(1, Number(parsed.careIntervals?.waterDays) || DEFAULT_GARDEN_SETTINGS.careIntervals.waterDays),
        fertilizeDays: Math.max(1, Number(parsed.careIntervals?.fertilizeDays) || DEFAULT_GARDEN_SETTINGS.careIntervals.fertilizeDays),
        rotateDays: Math.max(1, Number(parsed.careIntervals?.rotateDays) || DEFAULT_GARDEN_SETTINGS.careIntervals.rotateDays),
      },
    };
  } catch {
    return DEFAULT_GARDEN_SETTINGS;
  }
}

export function saveGardenSettings(settings: GardenSettings): boolean {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

export function loadThemePreference(): ThemePreference {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (raw === 'dark' || raw === 'light') return raw;
  } catch {
    // Ignore storage errors
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function saveThemePreference(theme: ThemePreference): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}

export function duplicateTower(source: Tower): Tower {
  const cloned: Tower = JSON.parse(JSON.stringify(source));
  return {
    ...cloned,
    id: `tower-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: `${source.name} Copy`,
    createdAt: new Date().toISOString(),
  };
}
