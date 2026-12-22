export type PlantCategory = 'greens' | 'herbs' | 'fruiting' | 'roots' | 'flowers' | 'custom';

export interface PlantVariety {
  id: string;
  name: string;
  daysToHarvest?: string;
  notes?: string;
}

export interface PlantDefinition {
  id: string;
  name: string;
  emoji: string;
  category: PlantCategory;
  sun: 'full' | 'partial' | 'any';
  recommendedTiers: 'top' | 'middle' | 'bottom' | 'any';
  daysToHarvest?: string;
  tip?: string;
  varieties: PlantVariety[];
}

export interface PocketSlot {
  pocketIndex: number; // 0..5 (displayed as Pocket 1..6)
  plantId: string | null;
  varietyId?: string;
  varietyName?: string;
  customDays?: string;
  customName?: string;
  customEmoji?: string;
  plantedDate?: string;
  notes?: string;
  photoDataUrl?: string;
  photoId?: string;
}

export interface TowerTier {
  tierNumber: number; // 1 = Top, N = Bottom
  label?: string;
  colorId?: string;
  customColor?: string;
  pockets: PocketSlot[]; // always 6 pockets per GreenStalk tier
}

export type TowerModel = 'original-5' | 'leaf-7' | 'original-4' | 'leaf-5' | 'custom';

export interface Tower {
  id: string;
  name: string;
  model: TowerModel;
  colorId: string;
  customColor?: string;
  tiers: TowerTier[];
  createdAt: string;
  lastWatered?: string;
  lastFertilized?: string;
  lastRotated?: string;
  rotationDeg?: number;
}

export interface SeasonArchive {
  id: string;
  name: string;
  savedAt: string;
  towers: Tower[];
}

export interface TowerColorPreset {
  id: string;
  name: string;
  hex: string;
  shadeHex: string;
  highlightHex: string;
  textOnColor: 'light' | 'dark';
}

export interface CareIntervals {
  waterDays: number;
  fertilizeDays: number;
  rotateDays: number;
}

export type ThemePreference = 'light' | 'dark';

export interface GardenSettings {
  zone?: string;
  lastSpringFrost?: string; // YYYY-MM-DD
  firstFallFrost?: string; // YYYY-MM-DD
  careIntervals: CareIntervals;
}
