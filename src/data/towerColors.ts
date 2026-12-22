import { TowerColorPreset, TowerTier } from '../types';

export const TOWER_COLORS: TowerColorPreset[] = [
  {
    id: 'evergreen',
    name: 'Evergreen',
    hex: '#2D5A3C',
    shadeHex: '#1F402A',
    highlightHex: '#437A55',
    textOnColor: 'light',
  },
  {
    id: 'stone',
    name: 'Stone',
    hex: '#D6D1C7',
    shadeHex: '#B6B0A4',
    highlightHex: '#EAE6DF',
    textOnColor: 'dark',
  },
  {
    id: 'terracotta',
    name: 'Terracotta',
    hex: '#C25E3E',
    shadeHex: '#9A4429',
    highlightHex: '#D97C5E',
    textOnColor: 'light',
  },
  {
    id: 'slate-blue',
    name: 'Slate Blue',
    hex: '#4F6D7A',
    shadeHex: '#39515C',
    highlightHex: '#6C8B99',
    textOnColor: 'light',
  },
  {
    id: 'teal',
    name: 'Teal',
    hex: '#2F7A78',
    shadeHex: '#205A58',
    highlightHex: '#4A9996',
    textOnColor: 'light',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    hex: '#9B8AA6',
    shadeHex: '#7A6A85',
    highlightHex: '#B5A6BF',
    textOnColor: 'light',
  },
  {
    id: 'olive',
    name: 'Olive',
    hex: '#6B7B47',
    shadeHex: '#4F5C33',
    highlightHex: '#86975E',
    textOnColor: 'light',
  },
  {
    id: 'sage',
    name: 'Sage',
    hex: '#8DA38E',
    shadeHex: '#6E836F',
    highlightHex: '#A9BDA9',
    textOnColor: 'dark',
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    hex: '#D9A438',
    shadeHex: '#B38221',
    highlightHex: '#E8BC5C',
    textOnColor: 'dark',
  },
  {
    id: 'coral',
    name: 'Coral',
    hex: '#D96B5A',
    shadeHex: '#B34D3E',
    highlightHex: '#EA8B7C',
    textOnColor: 'light',
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    hex: '#5C4033',
    shadeHex: '#412C22',
    highlightHex: '#7A5949',
    textOnColor: 'light',
  },
  {
    id: 'charcoal',
    name: 'Charcoal',
    hex: '#3E4246',
    shadeHex: '#292C2F',
    highlightHex: '#595E63',
    textOnColor: 'light',
  },
];

function adjustHex(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0xff) + amount));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

function isLightColor(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62;
}

export function resolveTowerColor(colorId: string, customColor?: string): TowerColorPreset {
  if (colorId === 'custom' && customColor) {
    return {
      id: 'custom',
      name: 'Custom',
      hex: customColor,
      shadeHex: adjustHex(customColor, -34),
      highlightHex: adjustHex(customColor, 28),
      textOnColor: isLightColor(customColor) ? 'dark' : 'light',
    };
  }
  return TOWER_COLORS.find((c) => c.id === colorId) ?? TOWER_COLORS[0];
}

export function resolveTierColor(
  tier: Pick<TowerTier, 'colorId' | 'customColor'>,
  towerColor: TowerColorPreset
): TowerColorPreset {
  if (!tier.colorId) return towerColor;
  return resolveTowerColor(tier.colorId, tier.customColor);
}
