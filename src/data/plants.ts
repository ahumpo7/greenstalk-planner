import { PlantCategory, PlantDefinition } from '../types';

export const CATEGORY_LABELS: Record<PlantCategory, string> = {
  greens: 'Leafy Greens',
  herbs: 'Herbs',
  fruiting: 'Fruiting & Veggies',
  roots: 'Roots & Bulbs',
  flowers: 'Flowers',
  custom: 'Custom',
};

export const PLANTS: PlantDefinition[] = [
  // Leafy Greens
  { id: 'lettuce', name: 'Butterhead Lettuce', emoji: '🥬', category: 'greens', sun: 'partial', recommendedTiers: 'bottom', daysToHarvest: '45–55d', tip: 'Thrives in cooler lower tiers.' },
  { id: 'romaine', name: 'Romaine Lettuce', emoji: '🥗', category: 'greens', sun: 'partial', recommendedTiers: 'middle', daysToHarvest: '55–65d', tip: 'Harvest outer leaves for continuous growth.' },
  { id: 'spinach', name: 'Spinach', emoji: '🌿', category: 'greens', sun: 'partial', recommendedTiers: 'bottom', daysToHarvest: '40–50d', tip: 'Prefers shade from upper tiers in warm weather.' },
  { id: 'kale', name: 'Dwarf Kale', emoji: '🥬', category: 'greens', sun: 'any', recommendedTiers: 'middle', daysToHarvest: '50–60d', tip: '1–2 plants per pocket.' },
  { id: 'arugula', name: 'Arugula', emoji: '🌱', category: 'greens', sun: 'partial', recommendedTiers: 'bottom', daysToHarvest: '30–40d', tip: 'Fast grower; great for cut-and-come-again.' },
  { id: 'chard', name: 'Swiss Chard', emoji: '🥬', category: 'greens', sun: 'any', recommendedTiers: 'middle', daysToHarvest: '50–60d', tip: 'Colorful stems look great in mid tiers.' },
  { id: 'bok-choy', name: 'Baby Bok Choy', emoji: '🥬', category: 'greens', sun: 'partial', recommendedTiers: 'bottom', daysToHarvest: '35–45d', tip: 'Keep evenly moist in lower tiers.' },

  // Herbs
  { id: 'basil', name: 'Sweet Basil', emoji: '🌿', category: 'herbs', sun: 'full', recommendedTiers: 'top', daysToHarvest: '50–60d', tip: 'Loves warmth and full sun on top tiers.' },
  { id: 'parsley', name: 'Italian Parsley', emoji: '🌿', category: 'herbs', sun: 'partial', recommendedTiers: 'middle', daysToHarvest: '60–75d', tip: 'Tolerates partial shade well.' },
  { id: 'cilantro', name: 'Cilantro', emoji: '🌿', category: 'herbs', sun: 'partial', recommendedTiers: 'bottom', daysToHarvest: '45–55d', tip: 'Lower tiers help prevent early bolting.' },
  { id: 'mint', name: 'Mint', emoji: '🍃', category: 'herbs', sun: 'partial', recommendedTiers: 'bottom', daysToHarvest: '60d', tip: 'Great in its own pocket so it stays contained.' },
  { id: 'thyme', name: 'Thyme', emoji: '🌱', category: 'herbs', sun: 'full', recommendedTiers: 'top', daysToHarvest: '60–75d', tip: 'Trails nicely over top tier edges.' },
  { id: 'rosemary', name: 'Rosemary', emoji: '🌲', category: 'herbs', sun: 'full', recommendedTiers: 'top', daysToHarvest: '80d', tip: 'Prefers drier, sunnier top pockets.' },
  { id: 'chives', name: 'Chives', emoji: '🌾', category: 'herbs', sun: 'any', recommendedTiers: 'middle', daysToHarvest: '60d', tip: 'Edible purple blossoms attract pollinators.' },
  { id: 'oregano', name: 'Oregano', emoji: '🌿', category: 'herbs', sun: 'full', recommendedTiers: 'top', daysToHarvest: '60–75d', tip: 'Cascades beautifully from upper tiers.' },

  // Fruiting & Veggies
  { id: 'strawberry', name: 'Strawberries', emoji: '🍓', category: 'fruiting', sun: 'full', recommendedTiers: 'top', daysToHarvest: '60–90d', tip: '1–2 crowns per pocket; top/upper tiers sweeten fruit.' },
  { id: 'cherry-tomato', name: 'Dwarf Tomato', emoji: '🍅', category: 'fruiting', sun: 'full', recommendedTiers: 'top', daysToHarvest: '55–70d', tip: 'Best in Original deep pockets on top tier.' },
  { id: 'bush-beans', name: 'Bush Beans', emoji: '🫛', category: 'fruiting', sun: 'full', recommendedTiers: 'middle', daysToHarvest: '50–60d', tip: '2–3 seeds per pocket; fixes nitrogen.' },
  { id: 'sugar-peas', name: 'Sugar Snap Peas', emoji: '🫛', category: 'fruiting', sun: 'any', recommendedTiers: 'top', daysToHarvest: '55–65d', tip: 'Use GreenStalk plant supports on top tier.' },
  { id: 'jalapeno', name: 'Jalapeño Pepper', emoji: '🌶️', category: 'fruiting', sun: 'full', recommendedTiers: 'top', daysToHarvest: '65–80d', tip: 'Needs full sun and Original tier depth.' },
  { id: 'bell-pepper', name: 'Mini Bell Pepper', emoji: '🫑', category: 'fruiting', sun: 'full', recommendedTiers: 'top', daysToHarvest: '70–85d', tip: 'Plant 1 per pocket in sunny upper tiers.' },
  { id: 'cucumber', name: 'Bush Cucumber', emoji: '🥒', category: 'fruiting', sun: 'full', recommendedTiers: 'bottom', daysToHarvest: '50–60d', tip: 'Bottom tier lets vines spill onto the ground.' },

  // Roots & Bulbs
  { id: 'radish', name: 'Cherry Radish', emoji: '🌺', category: 'roots', sun: 'any', recommendedTiers: 'middle', daysToHarvest: '22–30d', tip: '3–4 per pocket; super quick harvest.' },
  { id: 'green-onion', name: 'Green Onions', emoji: '🧅', category: 'roots', sun: 'any', recommendedTiers: 'middle', daysToHarvest: '45–60d', tip: '4–6 per pocket; regrows after cutting.' },
  { id: 'carrot', name: 'Thumbelina Carrot', emoji: '🥕', category: 'roots', sun: 'full', recommendedTiers: 'middle', daysToHarvest: '60–70d', tip: 'Choose short/round varieties for pockets.' },
  { id: 'beet', name: 'Baby Beets', emoji: '🟣', category: 'roots', sun: 'any', recommendedTiers: 'middle', daysToHarvest: '50–60d', tip: 'Harvest greens and roots together.' },

  // Flowers
  { id: 'marigold', name: 'French Marigold', emoji: '🌼', category: 'flowers', sun: 'full', recommendedTiers: 'any', daysToHarvest: '45–55d', tip: 'Great companion plant for pest deterrence.' },
  { id: 'nasturtium', name: 'Nasturtium', emoji: '🌺', category: 'flowers', sun: 'any', recommendedTiers: 'any', daysToHarvest: '50d', tip: 'Edible peppery blooms that trail gracefully.' },
  { id: 'petunia', name: 'Petunia', emoji: '🌸', category: 'flowers', sun: 'full', recommendedTiers: 'top', daysToHarvest: '60d', tip: 'Adds cascading color around the tower.' },
  { id: 'viola', name: 'Viola / Pansy', emoji: '🪻', category: 'flowers', sun: 'partial', recommendedTiers: 'bottom', daysToHarvest: '55d', tip: 'Cool-season edible flowers for lower tiers.' },
];

export function getPlantById(id: string | null): PlantDefinition | undefined {
  if (!id) return undefined;
  return PLANTS.find((p) => p.id === id);
}
