import * as THREE from 'three';
import { PlantCategory } from '../types';

const textureCache = new Map<string, THREE.CanvasTexture>();

const CATEGORY_FOLIAGE: Record<PlantCategory, { leafA: string; leafB: string; accent: string }> = {
  greens: { leafA: '#4E9A51', leafB: '#73BC6E', accent: '#A8DC8E' },
  herbs: { leafA: '#3D8B5E', leafB: '#5DAE7A', accent: '#9AD4A8' },
  fruiting: { leafA: '#3E8E41', leafB: '#66BB6A', accent: '#E5534B' },
  roots: { leafA: '#558B2F', leafB: '#7CB342', accent: '#E68A3E' },
  flowers: { leafA: '#438945', leafB: '#6BB06D', accent: '#F4B942' },
  custom: { leafA: '#4A8C56', leafB: '#72B57D', accent: '#B8DFB5' },
};

export function getPlantSpriteTexture(
  key: string,
  name: string,
  emoji: string,
  category: PlantCategory = 'custom'
): THREE.CanvasTexture {
  const cacheKey = `${key}|${name}|${emoji}|${category}`;
  const existing = textureCache.get(cacheKey);
  if (existing) return existing;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const palette = CATEGORY_FOLIAGE[category] ?? CATEGORY_FOLIAGE.custom;

  // Soft radial glow behind plant
  const bgGrad = ctx.createRadialGradient(128, 118, 16, 128, 118, 102);
  bgGrad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
  bgGrad.addColorStop(0.65, 'rgba(245, 244, 238, 0.72)');
  bgGrad.addColorStop(1, 'rgba(245, 244, 238, 0)');
  ctx.fillStyle = bgGrad;
  ctx.beginPath();
  ctx.arc(128, 118, 102, 0, Math.PI * 2);
  ctx.fill();

  // Botanical foliage cluster behind the plant icon
  const leaves = [
    { x: 92, y: 128, rx: 32, ry: 16, rot: -0.6, color: palette.leafA },
    { x: 164, y: 128, rx: 32, ry: 16, rot: 0.6, color: palette.leafA },
    { x: 108, y: 92, rx: 28, ry: 15, rot: -0.9, color: palette.leafB },
    { x: 148, y: 92, rx: 28, ry: 15, rot: 0.9, color: palette.leafB },
    { x: 128, y: 142, rx: 34, ry: 16, rot: 0, color: palette.leafA },
  ];

  for (const lf of leaves) {
    ctx.save();
    ctx.translate(lf.x, lf.y);
    ctx.rotate(lf.rot);
    ctx.fillStyle = lf.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, lf.rx, lf.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Crisp plant illustration/emoji
  ctx.font = '88px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji || '🌱', 128, 114);

  // Readable label pill at the bottom
  const shortName = name.length > 15 ? `${name.slice(0, 14)}…` : name;
  ctx.font = '700 24px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  const textWidth = ctx.measureText(shortName).width;
  const pillW = Math.min(236, Math.max(96, textWidth + 28));
  const pillH = 38;
  const pillX = (size - pillW) / 2;
  const pillY = 196;

  ctx.fillStyle = 'rgba(26, 38, 28, 0.88)';
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 19);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.fillText(shortName, 128, pillY + pillH / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}
