import { TowerModel, TowerTier } from '../types';
import { createEmptyTiers } from '../utils/storage';

export interface TowerTemplate {
  id: string;
  name: string;
  description: string;
  emoji: string;
  model: TowerModel;
  colorId: string;
  tierCount: number;
  tiers: {
    label: string;
    colorId?: string;
    plantIds: string[]; // up to 6
  }[];
}

export const TOWER_TEMPLATES: TowerTemplate[] = [
  {
    id: 'blank',
    name: 'Blank Tower',
    description: 'Start with empty pockets',
    emoji: '🪴',
    model: 'original-5',
    colorId: 'terracotta',
    tierCount: 5,
    tiers: [],
  },
  {
    id: 'salsa',
    name: 'Salsa Tower',
    description: 'Tomatoes, peppers, cilantro, chives & marigolds',
    emoji: '🌶️',
    model: 'original-5',
    colorId: 'terracotta',
    tierCount: 5,
    tiers: [
      { label: 'Sun Crown', plantIds: ['cherry-tomato', 'basil', 'cherry-tomato', 'marigold', 'cherry-tomato', 'basil'] },
      { label: 'Peppers', plantIds: ['jalapeno', 'oregano', 'bell-pepper', 'chives', 'jalapeno', 'bell-pepper'] },
      { label: 'Salsa Herbs', plantIds: ['cilantro', 'parsley', 'cilantro', 'green-onion', 'cilantro', 'green-onion'] },
      { label: 'Crunch', plantIds: ['radish', 'green-onion', 'bush-beans', 'radish', 'green-onion', 'bush-beans'] },
      { label: 'Cool Base', plantIds: ['lettuce', 'cilantro', 'spinach', 'chives', 'lettuce', 'viola'] },
    ],
  },
  {
    id: 'salad',
    name: 'Salad Greens',
    description: 'Cut-and-come-again greens, herbs & radishes',
    emoji: '🥗',
    model: 'leaf-5',
    colorId: 'evergreen',
    tierCount: 5,
    tiers: [
      { label: 'Top Garnish', plantIds: ['chives', 'nasturtium', 'thyme', 'parsley', 'marigold', 'basil'] },
      { label: 'Crisp Romaine', plantIds: ['romaine', 'radish', 'romaine', 'green-onion', 'romaine', 'radish'] },
      { label: 'Hearty Greens', plantIds: ['kale', 'chard', 'kale', 'chard', 'kale', 'parsley'] },
      { label: 'Peppery Mix', plantIds: ['arugula', 'bok-choy', 'arugula', 'beet', 'arugula', 'bok-choy'] },
      { label: 'Cool Shade', plantIds: ['lettuce', 'spinach', 'lettuce', 'spinach', 'lettuce', 'spinach'] },
    ],
  },
  {
    id: 'strawberry-herbs',
    name: 'Strawberry & Herbs',
    description: 'Sweet berries paired with thyme, basil & blooms',
    emoji: '🍓',
    model: 'original-5',
    colorId: 'coral',
    tierCount: 5,
    tiers: [
      { label: 'Berry Crown', colorId: 'coral', plantIds: ['strawberry', 'strawberry', 'marigold', 'strawberry', 'strawberry', 'thyme'] },
      { label: 'Sweet Berries', colorId: 'stone', plantIds: ['strawberry', 'chives', 'strawberry', 'basil', 'strawberry', 'chives'] },
      { label: 'Kitchen Herbs', colorId: 'sage', plantIds: ['basil', 'parsley', 'oregano', 'rosemary', 'thyme', 'cilantro'] },
      { label: 'More Berries', colorId: 'stone', plantIds: ['strawberry', 'spinach', 'strawberry', 'bush-beans', 'strawberry', 'spinach'] },
      { label: 'Tea & Borders', colorId: 'evergreen', plantIds: ['mint', 'viola', 'lettuce', 'chives', 'viola', 'spinach'] },
    ],
  },
  {
    id: 'pollinator',
    name: 'Pollinator Mix',
    description: 'Edible blooms & aromatic herbs for bees',
    emoji: '🌸',
    model: 'original-4',
    colorId: 'sunflower',
    tierCount: 4,
    tiers: [
      { label: 'Sunny Blooms', colorId: 'sunflower', plantIds: ['petunia', 'marigold', 'nasturtium', 'petunia', 'marigold', 'nasturtium'] },
      { label: 'Herb Bouquet', colorId: 'lavender', plantIds: ['basil', 'rosemary', 'thyme', 'oregano', 'basil', 'chives'] },
      { label: 'Trailing Color', colorId: 'coral', plantIds: ['nasturtium', 'strawberry', 'petunia', 'marigold', 'strawberry', 'thyme'] },
      { label: 'Cool Violas', colorId: 'slate-blue', plantIds: ['viola', 'parsley', 'viola', 'cilantro', 'viola', 'lettuce'] },
    ],
  },
];

export function buildTiersFromTemplate(template: TowerTemplate, tierCount: number): TowerTier[] {
  const tiers = createEmptyTiers(tierCount);
  if (template.id === 'blank' || template.tiers.length === 0) return tiers;

  for (let i = 0; i < tiers.length; i++) {
    const tpl = template.tiers[i % template.tiers.length];
    tiers[i].label = i < template.tiers.length ? tpl.label : `${tpl.label} ${i + 1}`;
    if (i < template.tiers.length && tpl.colorId) {
      tiers[i].colorId = tpl.colorId;
    }
    for (let p = 0; p < 6; p++) {
      const plantId = tpl.plantIds[p];
      if (plantId) {
        tiers[i].pockets[p].plantId = plantId;
      }
    }
  }
  return tiers;
}
